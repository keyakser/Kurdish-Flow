import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Copy, Check, Sparkles, AlertTriangle, Star, Upload, Download, FileText } from 'lucide-react';
import { TargetDialect, TranslationResult, GeminiResponse, HistoryItem } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useHistory } from '../context/HistoryContext';
import { GoogleGenAI, Type } from "@google/genai";
// @ts-ignore
import mammoth from 'mammoth';

interface TranslatorProps {
  initialData?: HistoryItem | null;
}

export const Translator: React.FC<TranslatorProps> = ({ initialData }) => {
  const { t } = useLanguage();
  const { addToHistory } = useHistory();
  const [input, setInput] = useState('');
  const [target, setTarget] = useState<TargetDialect>('kurmanji');
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialData) {
        setInput(initialData.sourceText);
        setTarget(initialData.dialect);
        setResult({
            text: initialData.translation,
            script: initialData.dialect === 'sorani' ? 'arabic' : 'latin',
            // Note: latinText for Sorani is not stored in history currently
        });
        setSaved(true); // Since it came from history, it is saved.
    }
  }, [initialData]);

  const handleTranslate = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);
    setSaved(false); // Reset saved state for new translation

    try {
      // Safe access to API Key to prevent ReferenceError in browser
      const apiKey = (window as any).process?.env?.API_KEY || '';
      
      if (!apiKey) {
        throw new Error("API Key is missing. Please check your configuration.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const systemPrompt = `
You are a high-precision Translation Engine. Translate the input text into three Kurdish dialects: Kurmanji, Zazaki, and Sorani.
Return ONLY raw JSON. No Markdown formatting.

Requirements:
1. Kurmanji: Standard Latin.
2. Zazaki: Standard Latin.
3. Sorani: Provide 'text' (Arabic script) and 'transliteration' (Latin script).
`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Translate this text: "${input}"`,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              source_language: { type: Type.STRING },
              translations: {
                type: Type.OBJECT,
                properties: {
                  kurmanji: { type: Type.STRING },
                  zazaki: { type: Type.STRING },
                  sorani: {
                    type: Type.OBJECT,
                    properties: {
                      text: { type: Type.STRING },
                      transliteration: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          }
        }
      });

      if (!response) {
          throw new Error("No response received from the model.");
      }

      const responseText = response.text;
      
      if (!responseText) {
        throw new Error("Empty text in response.");
      }

      // Safe Parsing Logic
      let data: GeminiResponse;
      try {
        let cleanJson = responseText.trim();
        if (cleanJson.startsWith('```json')) {
            cleanJson = cleanJson.replace(/^```json/, '').replace(/```$/, '');
        } else if (cleanJson.startsWith('```')) {
            cleanJson = cleanJson.replace(/^```/, '').replace(/```$/, '');
        }
        data = JSON.parse(cleanJson);
      } catch (parseError) {
        console.error("JSON Parse Error:", parseError, "Raw Text:", responseText);
        throw new Error("Received invalid data format from translation service.");
      }

      if (!data?.translations) {
          throw new Error("Invalid response structure: missing translations.");
      }

      // Map the full response to the current selected target dialect
      let mappedResult: TranslationResult;

      // Safe access using optional chaining to prevent crash if a dialect is missing
      switch (target) {
        case 'sorani':
          mappedResult = {
            text: data.translations.sorani?.text || "Translation unavailable",
            latinText: data.translations.sorani?.transliteration,
            script: 'arabic'
          };
          break;
        case 'zazaki':
          mappedResult = {
            text: data.translations.zazaki || "Translation unavailable",
            script: 'latin'
          };
          break;
        case 'kurmanji':
        default:
          mappedResult = {
            text: data.translations.kurmanji || "Translation unavailable",
            script: 'latin'
          };
          break;
      }

      setResult(mappedResult);

    } catch (err: any) {
      console.error("Translation Execution Failed:", err);
      if (err.message && (err.message.includes("API Key") || err.message.includes("403"))) {
          setError("API Key Error: Please ensure your API key is correctly configured.");
      } else {
          setError("Translation failed. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (result && input) {
        addToHistory({
            sourceText: input,
            translation: result.text,
            dialect: target
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsLoading(true);

    try {
        if (file.name.endsWith('.docx')) {
            const arrayBuffer = await file.arrayBuffer();
            const result = await mammoth.extractRawText({ arrayBuffer });
            setInput(result.value);
        } else if (file.type === 'text/plain') {
            const text = await file.text();
            setInput(text);
        } else {
            setError(t('error_file_type'));
        }
    } catch (e) {
        console.error("File upload error", e);
        setError("Error processing file.");
    } finally {
        setIsLoading(false);
        // Reset file input so same file can be selected again if needed
        if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleDownload = () => {
    if (!result) return;
    
    const textToDownload = (target === 'sorani' && result.latinText) 
        ? `${result.text}\n\n[Latin Script]\n${result.latinText}` 
        : result.text;
    
    const blob = new Blob([textToDownload], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `translation-${target}-${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10 space-y-2">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-apple-textLight dark:text-white">
                {t('hero_title')}
            </h1>
            <p className="text-xl text-apple-gray font-light">
                {t('hero_subtitle')}
            </p>
        </div>

      <div className="bg-white dark:bg-apple-cardDark rounded-[24px] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/5 flex flex-col md:flex-row min-h-[400px]">
        
        {/* Input Section */}
        <div className="flex-1 p-6 md:p-8 flex flex-col border-b md:border-b-0 md:border-r border-gray-100 dark:border-white/5 relative">
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-apple-gray uppercase tracking-wider">Input</span>
            </div>
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('input_placeholder')}
                className="w-full flex-1 bg-transparent resize-none outline-none text-2xl leading-relaxed text-apple-textLight dark:text-white placeholder-gray-300 dark:placeholder-gray-600"
                spellCheck={false}
            />
             <div className="mt-4 flex justify-between items-center">
                 {/* Upload Button */}
                 <div>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        accept=".txt,.docx" 
                        className="hidden" 
                    />
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-white/10 text-apple-gray hover:text-apple-textLight dark:hover:text-white transition-colors text-xs font-medium"
                        title={t('btn_upload')}
                    >
                        <Upload size={14} />
                        <span>{t('btn_upload')}</span>
                    </button>
                 </div>
                 <span className="text-xs text-gray-400">{input.length} chars</span>
             </div>
        </div>

        {/* Output Section */}
        <div className="flex-1 p-6 md:p-8 bg-gray-50 dark:bg-white/5 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                 <select 
                    value={target}
                    onChange={(e) => {
                        setTarget(e.target.value as TargetDialect);
                        setResult(null); 
                        setError(null);
                        setSaved(false);
                    }}
                    className="bg-transparent text-apple-blue font-semibold text-sm uppercase tracking-wider outline-none cursor-pointer hover:opacity-80 transition-opacity"
                 >
                     <option value="kurmanji">{t('dialect_kurmanji')}</option>
                     <option value="sorani">{t('dialect_sorani')}</option>
                     <option value="zazaki">{t('dialect_zazaki')}</option>
                 </select>

                 <div className="flex items-center gap-2">
                     {/* Download Button */}
                     {result && (
                        <button 
                            onClick={handleDownload}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 dark:bg-white/10 text-apple-gray hover:text-apple-textLight dark:hover:text-white transition-colors text-xs font-medium border border-transparent"
                            title={t('btn_download_txt')}
                        >
                            <Download size={14} />
                        </button>
                     )}

                     {/* Save Button */}
                     {result && (
                        <button 
                            onClick={handleSave}
                            disabled={saved}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all text-xs font-medium border border-transparent 
                                ${saved 
                                    ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' 
                                    : 'bg-gray-100 dark:bg-white/10 text-apple-gray hover:text-apple-textLight dark:hover:text-white'
                                }`}
                            title="Save translation"
                        >
                            {saved ? <Check size={14} /> : <Star size={14} />}
                            <span>{saved ? t('btn_saved') : t('btn_save')}</span>
                        </button>
                     )}

                     {/* Copy Button - Blue Style */}
                     {result && (
                        <button 
                            onClick={() => {
                                const textToCopy = (target === 'sorani' && result.latinText) 
                                    ? `${result.text}\n${result.latinText}` 
                                    : result.text;
                                copyToClipboard(textToCopy);
                            }}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-apple-blue/10 hover:bg-apple-blue/20 transition-all text-xs font-medium text-apple-blue border border-transparent"
                            title="Copy translation"
                        >
                            {copied ? <Check size={14} className="text-green-500"/> : <Copy size={14}/>}
                            <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                     )}
                 </div>
            </div>

            <div className="flex-1 relative">
                {isLoading ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-apple-blue"></div>
                    </div>
                ) : error ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-4">
                        <AlertTriangle className="w-10 h-10 text-orange-500 mb-3" />
                        <p className="text-apple-textLight dark:text-white font-medium mb-1">{error}</p>
                        <p className="text-sm text-apple-gray">Check console for details.</p>
                    </div>
                ) : result ? (
                    <div className="space-y-6 animate-fadeIn">
                        {/* Primary Output */}
                        <div className="group relative">
                            <p 
                                dir={result.script === 'arabic' ? 'rtl' : 'ltr'}
                                className={`text-2xl leading-relaxed text-apple-textLight dark:text-white ${result.script === 'arabic' ? 'font-serif' : 'font-sans'}`}
                            >
                                {result.text}
                            </p>
                        </div>

                        {/* Sorani Dual Output Special Case */}
                        {target === 'sorani' && result.latinText && (
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                                <span className="text-xs font-semibold text-apple-gray uppercase mb-2 block">Latin Script</span>
                                <p className="text-xl text-apple-textLight dark:text-gray-300 font-sans">
                                    {result.latinText}
                                </p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center text-apple-gray/50">
                        <Sparkles size={48} strokeWidth={1} />
                    </div>
                )}
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    onClick={handleTranslate}
                    disabled={isLoading || !input}
                    className="bg-apple-blue hover:scale-105 active:scale-95 transition-all text-white rounded-full px-8 py-3 font-semibold shadow-lg shadow-apple-blue/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center gap-2"
                >
                    {t('btn_translate')}
                    <ArrowRight size={18} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
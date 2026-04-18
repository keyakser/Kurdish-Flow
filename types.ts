export type SupportedLanguage = 
  | 'en' | 'ku-kmr' | 'ku-zza' | 'ku-sor' | 'tr' | 'ar' | 'fa' 
  | 'de' | 'fr' | 'es' | 'it' | 'pt' | 'ru' | 'zh' | 'ja' | 'ko';

export type TargetDialect = 'kurmanji' | 'zazaki' | 'sorani';

export interface TranslationResult {
  text: string;
  latinText?: string; // Optional, specifically for Sorani
  script: 'latin' | 'arabic';
}

// New Interface for the Gemini API Response Structure
export interface GeminiResponse {
  source_language: string;
  translations: {
    kurmanji: string;
    zazaki: string;
    sorani: {
      text: string;
      transliteration: string;
    };
  };
}

export interface NavItem {
  id: string;
  label: string;
  icon?: any;
}

export interface PricingTier {
  name: string;
  priceMonthly: string;
  priceYearly: string;
  features: string[];
  isPopular?: boolean;
}

export interface UserStats {
  translationsCount: number;
  savedphrases: number;
  plan: 'Free' | 'Pro' | 'Premium';
}

export interface HistoryItem {
  id: string;
  sourceText: string;
  translation: string;
  dialect: TargetDialect;
  timestamp: number;
}
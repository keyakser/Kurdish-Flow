import React, { useState } from 'react';
import { Activity, BookMarked, Zap, Search, Trash2, ArrowRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useHistory } from '../context/HistoryContext';
import { HistoryItem } from '../types';

interface ProfileProps {
  onOpen?: (item: HistoryItem) => void;
}

export const Profile: React.FC<ProfileProps> = ({ onOpen }) => {
    const { t } = useLanguage();
    const { history, deleteItem } = useHistory();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredHistory = history.filter(item => 
        item.sourceText.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.translation.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="flex items-center gap-4 mb-10">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                    KF
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-apple-textLight dark:text-white">{t('login_title')}, Guest</h2>
                    <p className="text-apple-gray">Free Plan Member</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white dark:bg-apple-cardDark p-6 rounded-[20px] shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="text-blue-500" size={20} />
                        <span className="text-sm font-semibold text-apple-gray uppercase">Usage</span>
                    </div>
                    <div className="text-3xl font-bold text-apple-textLight dark:text-white">{history.length * 24}</div>
                    <div className="text-sm text-apple-gray">{t('stats_trans')} (Est.)</div>
                </div>

                <div className="bg-white dark:bg-apple-cardDark p-6 rounded-[20px] shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <BookMarked className="text-purple-500" size={20} />
                        <span className="text-sm font-semibold text-apple-gray uppercase">Library</span>
                    </div>
                    <div className="text-3xl font-bold text-apple-textLight dark:text-white">{history.length}</div>
                    <div className="text-sm text-apple-gray">{t('stats_saved')}</div>
                </div>

                 <div className="bg-white dark:bg-apple-cardDark p-6 rounded-[20px] shadow-sm border border-gray-100 dark:border-white/5 relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-4 opacity-10">
                        <Zap size={64} />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                        <Zap className="text-yellow-500" size={20} />
                        <span className="text-sm font-semibold text-apple-gray uppercase">Status</span>
                    </div>
                    <div className="text-3xl font-bold text-apple-textLight dark:text-white">Active</div>
                    <div className="text-sm text-green-500">System Operational</div>
                </div>
            </div>

            <div className="bg-white dark:bg-apple-cardDark rounded-[24px] p-8 border border-gray-100 dark:border-white/5">
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h3 className="text-xl font-bold text-apple-textLight dark:text-white">{t('recent_trans')}</h3>
                    
                    {/* Search Bar */}
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-apple-gray" size={16} />
                        <input 
                            type="text" 
                            placeholder={t('search_history')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-white/5 rounded-full text-sm border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    {filteredHistory.length > 0 ? (
                        filteredHistory.map((item) => (
                            <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gray-50 dark:bg-white/5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-colors group">
                                <div className="flex-1 min-w-0 pr-4">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="font-medium text-apple-textLight dark:text-white truncate">{item.sourceText}</p>
                                        <ArrowRight size={14} className="text-apple-gray flex-shrink-0" />
                                        <p className="font-medium text-apple-blue truncate">{item.translation}</p>
                                    </div>
                                    <p className="text-sm text-apple-gray capitalize">{item.dialect} • {formatDate(item.timestamp)}</p>
                                </div>
                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {onOpen && (
                                        <button 
                                            onClick={() => onOpen(item)}
                                            className="p-2 text-apple-gray hover:text-apple-blue hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition-colors"
                                            title={t('btn_open')}
                                        >
                                            <ExternalLink size={16} />
                                        </button>
                                    )}
                                    <button 
                                        onClick={() => deleteItem(item.id)}
                                        className="p-2 text-apple-gray hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-apple-gray">
                            <BookMarked size={48} className="mx-auto mb-4 opacity-50" />
                            <p>{t('no_history')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
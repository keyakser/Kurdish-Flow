import React from 'react';
import { Globe, Moon, FileDown, History } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Features: React.FC = () => {
    const { t } = useLanguage();

    const features = [
        {
            icon: Globe,
            titleKey: 'f_multi_title',
            descKey: 'f_multi_desc',
            color: 'text-blue-500',
            bg: 'bg-blue-50 dark:bg-blue-900/20'
        },
        {
            icon: Moon,
            titleKey: 'f_dark_title',
            descKey: 'f_dark_desc',
            color: 'text-purple-500',
            bg: 'bg-purple-50 dark:bg-purple-900/20'
        },
        {
            icon: FileDown,
            titleKey: 'f_export_title',
            descKey: 'f_export_desc',
            color: 'text-green-500',
            bg: 'bg-green-50 dark:bg-green-900/20'
        },
        {
            icon: History,
            titleKey: 'f_history_title',
            descKey: 'f_history_desc',
            color: 'text-orange-500',
            bg: 'bg-orange-50 dark:bg-orange-900/20'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-24">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-apple-textLight dark:text-white mb-4 tracking-tight">
                    {t('features_title')}
                </h2>
                <p className="text-xl text-apple-gray max-w-2xl mx-auto">
                    {t('features_subtitle')}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, idx) => (
                    <div 
                        key={idx} 
                        className="bg-white dark:bg-apple-cardDark p-8 rounded-[24px] border border-gray-100 dark:border-white/5 shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                        <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-6`}>
                            <feature.icon className={`w-7 h-7 ${feature.color}`} />
                        </div>
                        <h3 className="text-xl font-bold text-apple-textLight dark:text-white mb-3">
                            {t(feature.titleKey)}
                        </h3>
                        <p className="text-apple-gray leading-relaxed">
                            {t(feature.descKey)}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
import React from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Testimonials: React.FC = () => {
    const { t } = useLanguage();

    const testimonials = [
        {
            nameKey: 't_1_name',
            roleKey: 't_1_role',
            textKey: 't_1_text',
            rating: 5,
            initials: 'DA',
            color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300'
        },
        {
            nameKey: 't_2_name',
            roleKey: 't_2_role',
            textKey: 't_2_text',
            rating: 5,
            initials: 'SM',
            color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300'
        },
        {
            nameKey: 't_3_name',
            roleKey: 't_3_role',
            textKey: 't_3_text',
            rating: 5,
            initials: 'RK',
            color: 'bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-300'
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-24">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-apple-textLight dark:text-white mb-4 tracking-tight">
                    {t('testim_title')}
                </h2>
                <p className="text-xl text-apple-gray max-w-2xl mx-auto">
                    {t('testim_subtitle')}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testim, idx) => (
                    <div 
                        key={idx} 
                        className="bg-white dark:bg-apple-cardDark p-8 rounded-[24px] border border-gray-100 dark:border-white/5 shadow-lg flex flex-col h-full"
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className={`w-12 h-12 rounded-full ${testim.color} flex items-center justify-center font-bold text-lg`}>
                                {testim.initials}
                            </div>
                            <div>
                                <h4 className="font-bold text-apple-textLight dark:text-white">{t(testim.nameKey)}</h4>
                                <p className="text-sm text-apple-gray">{t(testim.roleKey)}</p>
                            </div>
                        </div>

                        <div className="flex mb-4">
                            {[...Array(testim.rating)].map((_, i) => (
                                <Star key={i} size={16} className="text-yellow-400 fill-current" />
                            ))}
                        </div>

                        <p className="text-apple-textLight dark:text-gray-300 leading-relaxed italic">
                            "{t(testim.textKey)}"
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};
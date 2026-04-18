import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PRICING_PLANS } from '../constants';
import { useLanguage } from '../context/LanguageContext';

export const Pricing: React.FC = () => {
    const { t } = useLanguage();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

    return (
        <div className="py-20 px-4 max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-apple-textLight dark:text-white mb-4 tracking-tight">
                    {t('pricing_title')}
                </h2>
                <p className="text-xl text-apple-gray max-w-2xl mx-auto">
                    {t('pricing_subtitle')}
                </p>

                {/* Toggle */}
                <div className="mt-8 inline-flex bg-gray-200 dark:bg-white/10 p-1 rounded-full relative">
                    <div 
                        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-gray-600 rounded-full shadow-sm transition-all duration-300 ease-in-out ${billingCycle === 'monthly' ? 'left-1' : 'left-[calc(50%+4px)]'}`}
                    ></div>
                    <button 
                        onClick={() => setBillingCycle('monthly')}
                        className={`relative z-10 px-6 py-2 text-sm font-medium rounded-full transition-colors ${billingCycle === 'monthly' ? 'text-black dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
                    >
                        {t('monthly')}
                    </button>
                    <button 
                         onClick={() => setBillingCycle('yearly')}
                         className={`relative z-10 px-6 py-2 text-sm font-medium rounded-full transition-colors ${billingCycle === 'yearly' ? 'text-black dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
                    >
                        {t('yearly')}
                        <span className="ml-1 text-[10px] text-green-600 dark:text-green-400 font-bold">-15%</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PRICING_PLANS.map((plan, idx) => (
                    <div 
                        key={idx}
                        className={`
                            relative p-8 rounded-[24px] border transition-all duration-300 hover:scale-102
                            ${plan.isPopular 
                                ? 'bg-white dark:bg-[#1c1c1e] border-apple-blue shadow-xl ring-2 ring-apple-blue ring-opacity-50 z-10' 
                                : 'bg-white dark:bg-[#1c1c1e] border-gray-200 dark:border-white/10 shadow-lg'
                            }
                        `}
                    >
                        {plan.isPopular && (
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-apple-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                {t('lbl_popular')}
                            </div>
                        )}
                        <h3 className="text-2xl font-bold text-apple-textLight dark:text-white mb-2">{t(plan.name)}</h3>
                        <div className="flex items-baseline mb-6">
                            <span className="text-4xl font-bold text-apple-textLight dark:text-white">
                                {billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly}
                            </span>
                            <span className="text-apple-gray ml-2">
                                /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                            </span>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {plan.features.map((featKey, i) => (
                                <li key={i} className="flex items-center text-apple-textLight dark:text-gray-300">
                                    <CheckCircle2 className="w-5 h-5 text-apple-blue mr-3 flex-shrink-0" />
                                    <span className="text-sm">{t(featKey)}</span>
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full py-3 rounded-full font-semibold transition-colors ${plan.isPopular ? 'bg-apple-blue text-white hover:bg-blue-600' : 'bg-apple-blue/10 text-apple-blue hover:bg-apple-blue/20'}`}>
                            {t('btn_choose')} {t(plan.name)}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
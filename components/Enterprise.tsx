import React from 'react';
import { Building2, ShieldCheck, Globe2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Enterprise: React.FC = () => {
    const { t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="lg:w-1/2 space-y-8">
            <h2 className="text-5xl font-bold tracking-tight text-apple-textLight dark:text-white">
                {t('ent_title')} <br />
                <span className="text-apple-gray">{t('ent_title_sub')}</span>
            </h2>
            <p className="text-lg text-apple-gray leading-relaxed">
                {t('ent_desc')}
            </p>

            <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-white/5 rounded-xl text-apple-blue">
                        <ShieldCheck size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-apple-textLight dark:text-white">{t('ent_soc2')}</h4>
                        <p className="text-sm text-apple-gray mt-1">{t('ent_soc2_desc')}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-white/5 rounded-xl text-apple-blue">
                        <Globe2 size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-apple-textLight dark:text-white">{t('ent_api')}</h4>
                        <p className="text-sm text-apple-gray mt-1">{t('ent_api_desc')}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Form */}
        <div className="lg:w-1/2 w-full">
            <div className="bg-white dark:bg-apple-cardDark p-8 rounded-[24px] shadow-2xl border border-gray-100 dark:border-white/5">
                <h3 className="text-2xl font-bold mb-6 text-apple-textLight dark:text-white">{t('req_demo')}</h3>
                <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-apple-gray uppercase mb-1">{t('form_fname')}</label>
                            <input type="text" className="w-full p-3 bg-gray-50 dark:bg-white/5 rounded-lg border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white" />
                        </div>
                         <div>
                            <label className="block text-xs font-semibold text-apple-gray uppercase mb-1">{t('form_lname')}</label>
                            <input type="text" className="w-full p-3 bg-gray-50 dark:bg-white/5 rounded-lg border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-apple-gray uppercase mb-1">{t('form_email')}</label>
                        <input type="email" className="w-full p-3 bg-gray-50 dark:bg-white/5 rounded-lg border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white" />
                    </div>
                     <div>
                        <label className="block text-xs font-semibold text-apple-gray uppercase mb-1">{t('form_company')}</label>
                        <input type="text" className="w-full p-3 bg-gray-50 dark:bg-white/5 rounded-lg border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white" />
                    </div>
                    <button type="button" className="w-full py-4 bg-apple-blue hover:bg-blue-600 text-white font-bold rounded-xl transition-colors mt-4">
                        {t('btn_contact')}
                    </button>
                </form>
            </div>
        </div>

      </div>
    </div>
  );
};
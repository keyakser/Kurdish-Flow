import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Facebook } from 'lucide-react';

interface AuthProps {
    onLogin: () => void;
}

const GoogleSvg = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
);

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
    const { t } = useLanguage();
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="flex items-center justify-center min-h-[80vh] px-4 py-12">
            <div className="w-full max-w-md bg-white dark:bg-apple-cardDark p-8 rounded-[32px] shadow-2xl border border-gray-100 dark:border-white/5">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-apple-textLight dark:text-white mb-2">
                        {isLogin ? t('nav_login') : 'Create Account'}
                    </h2>
                    <p className="text-apple-gray text-sm">
                        Enter your credentials to continue to KurdishFlow.
                    </p>
                </div>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                    {!isLogin && (
                         <input 
                            type="text" 
                            placeholder="Full Name" 
                            className="w-full p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white transition-all"
                        />
                    )}
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white transition-all"
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        className="w-full p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-apple-blue text-apple-textLight dark:text-white transition-all"
                    />

                    <button className="w-full bg-apple-blue hover:scale-102 active:scale-95 transition-transform text-white font-bold py-4 rounded-full shadow-lg shadow-apple-blue/20">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200 dark:border-white/10"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-4 bg-white dark:bg-apple-cardDark text-apple-gray font-medium">
                            {t('login_or')}
                        </span>
                    </div>
                </div>

                <div className="space-y-3">
                    <button onClick={onLogin} className="w-full flex items-center justify-center gap-3 p-4 border border-gray-200 dark:border-white/10 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-apple-textLight dark:text-white font-medium">
                        <GoogleSvg /> {t('login_google')}
                    </button>
                    <button onClick={onLogin} className="w-full flex items-center justify-center gap-3 p-4 border border-gray-200 dark:border-white/10 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-apple-textLight dark:text-white font-medium">
                        <Facebook size={20} className="text-[#1877F2]" fill="#1877F2" /> {t('login_facebook')}
                    </button>
                </div>

                <div className="mt-8 text-center">
                    <p className="text-sm text-apple-gray">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button 
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-apple-blue font-medium hover:underline"
                        >
                            {isLogin ? 'Sign up' : 'Log in'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};
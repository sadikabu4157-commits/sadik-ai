
import React from 'react';
import { MagicWandIcon } from './Icon';

export const Header: React.FC = () => {
    return (
        <header className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <MagicWandIcon className="w-6 h-6 text-white"/>
                 </div>
                 <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                    Mai Samar da Hotunan Labari
                </h1>
            </div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
                Shigar da labarinka a kasa, kuma AI zai samar da hotuna 15 masu ban sha'awa da suka dace da shi.
            </p>
        </header>
    );
};

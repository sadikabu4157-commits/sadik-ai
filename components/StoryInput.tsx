
import React from 'react';
import { SparklesIcon } from './Icon';

interface StoryInputProps {
    story: string;
    setStory: (story: string) => void;
    onSubmit: () => void;
    isLoading: boolean;
}

export const StoryInput: React.FC<StoryInputProps> = ({ story, setStory, onSubmit, isLoading }) => {
    return (
        <div className="max-w-3xl mx-auto">
            <div className="bg-gray-800/50 rounded-xl shadow-lg border border-gray-700">
                <textarea
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    placeholder="Rubuta labarinka anan..."
                    className="w-full h-48 p-4 bg-transparent rounded-t-xl text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    disabled={isLoading}
                />
                <div className="p-4 border-t border-gray-700">
                    <button
                        onClick={onSubmit}
                        disabled={isLoading || !story.trim()}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300"
                    >
                        {isLoading ? (
                           'Aiki na gudana...'
                        ) : (
                           <>
                                <SparklesIcon className="w-5 h-5" />
                                Samar da Hotuna
                           </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

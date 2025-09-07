
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { StoryInput } from './components/StoryInput';
import { ImageGrid } from './components/ImageGrid';
import { Loader } from './components/Loader';
import { generateImagePrompts, generateImageFromPrompt } from './services/geminiService';
import type { GeneratedImage } from './types';

const App: React.FC = () => {
    const [story, setStory] = useState<string>('');
    const [images, setImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [loadingMessage, setLoadingMessage] = useState<string>('');

    const handleGenerate = useCallback(async () => {
        if (!story.trim()) {
            setError("Da fatan za a shigar da labari tukuna.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setImages([]);

        try {
            setLoadingMessage("Mataki na 1/2: Ana nazarin labari da samar da kwatancin hotuna...");
            const prompts = await generateImagePrompts(story);
            if (!prompts || prompts.length === 0) {
                throw new Error("Kwatancen hotunan da aka samar basu da komai.");
            }

            setLoadingMessage(`Mataki na 2/2: Ana samar da hotuna ${prompts.length}...`);
            const imagePromises = prompts.map(prompt => generateImageFromPrompt(prompt));
            const base64Images = await Promise.all(imagePromises);

            const generatedImages: GeneratedImage[] = base64Images.map((base64, index) => ({
                id: crypto.randomUUID(),
                src: `data:image/jpeg;base64,${base64}`,
                prompt: prompts[index],
            }));
            setImages(generatedImages);

        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : "An sami wata matsala da ba a sani ba.";
            setError(`An sami kuskure: ${errorMessage}. Da fatan za a sake gwadawa.`);
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, [story]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
            <main className="container mx-auto px-4 py-8">
                <Header />
                <StoryInput
                    story={story}
                    setStory={setStory}
                    onSubmit={handleGenerate}
                    isLoading={isLoading}
                />
                
                {error && (
                    <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                        {error}
                    </div>
                )}

                {isLoading && <Loader message={loadingMessage} />}

                {!isLoading && images.length > 0 && <ImageGrid images={images} />}
                
                {!isLoading && images.length === 0 && !error && (
                    <div className="mt-12 text-center text-gray-500">
                        <p>Hotunan da aka samar za su bayyana anan.</p>
                    </div>
                )}
            </main>
             <footer className="text-center py-4 text-gray-600 text-sm">
                <p>Gina da React & Gemini API</p>
            </footer>
        </div>
    );
};

export default App;

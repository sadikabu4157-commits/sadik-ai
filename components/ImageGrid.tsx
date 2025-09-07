import React from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon } from './Icon';

interface ImageGridProps {
    images: GeneratedImage[];
}

export const ImageGrid: React.FC<ImageGridProps> = ({ images }) => {

    const handleDownload = (src: string, prompt: string, index: number) => {
        const link = document.createElement('a');
        link.href = src;
        
        // Create a user-friendly filename from the prompt
        const sanitizedPrompt = prompt.slice(0, 30).replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-').toLowerCase();
        const fileName = `story-image-${index + 1}-${sanitizedPrompt}.jpeg`;
        
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="mt-10">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-300">Hotunan da Aka Samar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {images.map((image, index) => (
                    <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-lg aspect-[16/9] bg-gray-800 animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                        <img
                            src={image.src}
                            alt={image.prompt}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                            <p className="text-white text-sm text-center">{image.prompt}</p>
                            <button
                                onClick={() => handleDownload(image.src, image.prompt, index)}
                                className="absolute bottom-2 right-2 bg-gray-900/50 hover:bg-blue-600 text-white p-2 rounded-full transition-colors duration-200"
                                aria-label={`Download image for: ${image.prompt}`}
                                title="Download Image"
                            >
                                <DownloadIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
        </div>
    );
};
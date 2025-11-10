
import React from 'react';
import { PhotoIcon } from './IconComponents';

interface ResultDisplayProps {
  originalImage: string | null;
  editedImage: string | null;
  isLoading: boolean;
}

const ImageBox: React.FC<{ src: string | null; label: string }> = ({ src, label }) => (
    <div className="w-full h-full bg-gray-900/50 rounded-lg overflow-hidden flex flex-col">
        <div className="bg-gray-700 px-4 py-2">
            <h3 className="text-sm font-semibold text-gray-300">{label}</h3>
        </div>
        <div className="flex-grow flex items-center justify-center p-2">
            {src ? (
                <img src={src} alt={label} className="max-w-full max-h-full object-contain" />
            ) : (
                <div className="text-gray-500 text-center">
                    <PhotoIcon size={12} />
                    <p className="mt-2 text-sm">{label} image will appear here.</p>
                </div>
            )}
        </div>
    </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, editedImage, isLoading }) => {
    if (!originalImage && !isLoading) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 bg-gray-900/50 rounded-lg p-4">
                <PhotoIcon size={16} />
                <p className="mt-4 text-lg">Your generated image will appear here.</p>
                <p className="text-sm">Upload an image and enter a prompt to start.</p>
            </div>
        );
    }
  return (
    <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-4">
      <ImageBox src={originalImage} label="Original" />
      <div className="relative">
        <ImageBox src={editedImage} label="Edited" />
        {isLoading && (
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg">
                <div className="w-12 h-12 border-4 border-t-indigo-500 border-gray-600 rounded-full animate-spin"></div>
                <p className="mt-4 text-white">Gemini is working its magic...</p>
            </div>
        )}
      </div>
    </div>
  );
};

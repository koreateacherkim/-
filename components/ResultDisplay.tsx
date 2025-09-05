
import React from 'react';
import { LoadingSpinner } from './icons/LoadingSpinner';
import { ImageIcon } from './icons/ImageIcon';

interface ResultDisplayProps {
  isLoading: boolean;
  generatedImage: string | null;
  error: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, generatedImage, error }) => {
  return (
    <div className="w-full aspect-square rounded-lg bg-gray-900/50 flex items-center justify-center relative overflow-hidden border border-gray-700">
      {isLoading && (
        <div className="text-center text-gray-400 flex flex-col items-center">
          <LoadingSpinner />
          <p className="mt-4 font-semibold text-lg">Generating your 3D figure...</p>
          <p className="text-sm">This may take a moment.</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="text-center text-red-400 p-4">
          <h3 className="font-bold text-lg mb-2">Generation Failed</h3>
          <p className="text-sm">{error}</p>
        </div>
      )}
      {!isLoading && !error && generatedImage && (
        <img src={generatedImage} alt="Generated 3D figure" className="w-full h-full object-contain" />
      )}
      {!isLoading && !error && !generatedImage && (
        <div className="text-center text-gray-500 flex flex-col items-center">
          <ImageIcon />
          <p className="mt-4 font-semibold">Your generated image will appear here</p>
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;

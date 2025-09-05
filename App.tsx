
import React, { useState, useCallback, useMemo } from 'react';
import { FigureStyle } from './types';
import { generateFigure } from './services/geminiService';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import ResultDisplay from './components/ResultDisplay';
import { SparklesIcon } from './components/icons/SparklesIcon';

export default function App() {
  const [uploadedImageFile, setUploadedImageFile] = useState<File | null>(null);
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<FigureStyle | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    setUploadedImageFile(file);
    setUploadedImagePreview(URL.createObjectURL(file));
    setGeneratedImage(null);
    setError(null);
  };

  const handleStyleSelect = (style: FigureStyle) => {
    setSelectedStyle(style);
  };

  const handleGenerate = useCallback(async () => {
    if (!uploadedImageFile || !selectedStyle) {
      setError('Please upload an image and select a style.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultImage = await generateFigure(uploadedImageFile, selectedStyle);
      setGeneratedImage(`data:image/png;base64,${resultImage}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImageFile, selectedStyle]);

  const isGenerateButtonDisabled = useMemo(() => {
    return !uploadedImageFile || !selectedStyle || isLoading;
  }, [uploadedImageFile, selectedStyle, isLoading]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 mt-8">
        {/* Control Panel */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 p-6 bg-gray-800/50 rounded-2xl border border-gray-700 shadow-2xl">
          <div>
            <h2 className="text-xl font-bold text-cyan-400 mb-1">1. Upload Your Photo</h2>
            <p className="text-gray-400 text-sm mb-4">Upload a clear photo of a person or character.</p>
            <ImageUploader onImageUpload={handleImageUpload} preview={uploadedImagePreview} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-cyan-400 mb-1">2. Choose a Style</h2>
            <p className="text-gray-400 text-sm mb-4">Select the 3D style for your figure.</p>
            <StyleSelector selectedStyle={selectedStyle} onStyleSelect={handleStyleSelect} />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerateButtonDisabled}
            className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-4 bg-cyan-500 text-gray-900 font-bold rounded-lg shadow-lg hover:bg-cyan-400 transition-all duration-300 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
          >
            <SparklesIcon />
            {isLoading ? 'Generating...' : 'Generate 3D Figure'}
          </button>
        </div>

        {/* Result Display */}
        <div className="w-full lg:w-1/2 flex flex-col p-6 bg-gray-800/50 rounded-2xl border border-gray-700 shadow-2xl">
          <h2 className="text-xl font-bold text-cyan-400 mb-4">3. Your 3D Figure</h2>
          <ResultDisplay
            isLoading={isLoading}
            generatedImage={generatedImage}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}

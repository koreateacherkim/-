
import React, { useRef, useCallback } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  preview: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, preview }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  }, [onImageUpload]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div
      className="w-full aspect-square rounded-lg border-2 border-dashed border-gray-600 hover:border-cyan-400 transition-colors duration-300 flex items-center justify-center cursor-pointer bg-gray-900/50 relative overflow-hidden"
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      {preview ? (
        <img src={preview} alt="Uploaded preview" className="w-full h-full object-cover" />
      ) : (
        <div className="text-center text-gray-400 p-4">
          <UploadIcon />
          <p className="mt-2 font-semibold">Click to upload or drag & drop</p>
          <p className="text-xs">PNG, JPG or WEBP</p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;

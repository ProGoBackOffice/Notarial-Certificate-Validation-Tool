
import React, { useCallback } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { DocumentIcon } from './icons/DocumentIcon';

interface FileUploadProps {
  file: File | null;
  previewUrl: string | null;
  onFileChange: (file: File | null) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ file, previewUrl, onFileChange }) => {
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    onFileChange(selectedFile);
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const droppedFile = e.dataTransfer.files ? e.dataTransfer.files[0] : null;
    if (droppedFile && (droppedFile.type.startsWith('image/') || droppedFile.type === 'application/pdf')) {
      onFileChange(droppedFile);
    }
  }, [onFileChange]);

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-brand-gray-100">1. Upload Certificate</label>
      {previewUrl ? (
        <div className="relative group">
          <div className="rounded-lg overflow-hidden border-2 border-dashed border-brand-gray-700 p-2">
            <img src={previewUrl} alt="Certificate Preview" className="w-full h-auto max-h-64 object-contain rounded" />
          </div>
          <button
            onClick={() => onFileChange(null)}
            className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Remove file"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      ) : (
        <label
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="relative block w-full rounded-lg border-2 border-dashed border-brand-gray-700 p-12 text-center hover:border-brand-blue transition-colors cursor-pointer"
        >
          <div className="flex flex-col items-center">
            <UploadIcon className="mx-auto h-12 w-12 text-brand-gray-200" />
            <span className="mt-2 block text-sm font-semibold text-white">
              Click to upload or drag and drop
            </span>
            <span className="block text-xs text-brand-gray-200">PNG, JPG, or PDF</span>
          </div>
          <input
            id="file-upload"
            name="file-upload"
            type="file"
            className="sr-only"
            accept="image/*,application/pdf"
            onChange={handleFileSelect}
          />
        </label>
      )}
    </div>
  );
};

export default FileUpload;

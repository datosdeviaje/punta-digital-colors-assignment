"use client";

import { ClipboardDocumentCheckIcon } from '@heroicons/react/24/solid';

interface ColorCodeDisplayProps {
  label: string;
  value: string;
  copiedText: string;
  onCopy: (text: string) => void;
}

export const ColorCodeDisplay = ({ label, value, copiedText, onCopy }: ColorCodeDisplayProps) => {
  const isThisCopied = copiedText === value;

  return (
    <div className="relative">
      <button
        onClick={() => onCopy(value)}
        className="w-full p-3 bg-gray-100 hover:bg-gray-200 rounded transition-colors text-center text-sm flex flex-col justify-center h-full"
      >
        <div className="text-gray-600 mb-1">{label}</div>
        <div className="font-mono text-gray-800">{value}</div>
      </button>
      <div className={`absolute inset-0 bg-white bg-opacity-95 rounded flex flex-col items-center justify-center transition-all duration-300 ${
        isThisCopied 
          ? 'opacity-100 scale-100' 
          : 'opacity-0 scale-95 pointer-events-none'
      }`}>
        <ClipboardDocumentCheckIcon className="w-8 h-8 text-green-600 mb-2" />
        <span className="text-sm text-green-600">¡Copiado!</span>
      </div>
    </div>
  );
};

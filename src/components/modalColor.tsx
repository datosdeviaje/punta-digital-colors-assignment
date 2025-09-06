"use client";

import { useState, useEffect } from 'react';
import { XCircleIcon, StarIcon, Battery100Icon, DocumentIcon } from '@heroicons/react/24/solid';
import { ColorData } from '../types/color';
import { ColorCodeDisplay } from './colorCodeDisplay';

interface ModalColorProps {
  isOpen: boolean;
  onClose: () => void;
  color: ColorData | null;
}

export const ModalColor = ({ isOpen, onClose, color }: ModalColorProps) => {
  const [copiedText, setCopiedText] = useState<string>('');

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      setTimeout(() => setCopiedText(''), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen || !color) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">{color.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <XCircleIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-4">
          <div
            className="w-full h-32 rounded-lg shadow-inner border-2 shadow-md"
            style={{ 
              backgroundColor: color.hex,
              borderColor: `color-mix(in srgb, ${color.hex} 70%, white)`,
              borderWidth: '4px',
            }}
          ></div>
        </div>

        <p className='font-semibold'>Example:</p>
        <div className="grid grid-flow-col justify-items-center mb-4">
          <StarIcon 
            className="w-12 h-12 drop-shadow-md" 
            style={{ color: color.hex }}
          />
          <Battery100Icon 
            className="w-12 h-12 drop-shadow-md" 
            style={{ color: color.hex }}
          />
          <DocumentIcon 
            className="w-12 h-12 drop-shadow-md" 
            style={{ color: color.hex }}
          />
        </div>

        <p className='font-semibold mb-2'>Color Codes:</p>
        <div className="grid grid-cols-2 gap-4 items-stretch">
          <ColorCodeDisplay 
            label="HEX" 
            value={color.hex} 
            copiedText={copiedText} 
            onCopy={copyToClipboard} 
          />
          <ColorCodeDisplay 
            label="RGB" 
            value={color.rgb} 
            copiedText={copiedText} 
            onCopy={copyToClipboard} 
          />
        </div>
      </div>
    </div>
  );
};

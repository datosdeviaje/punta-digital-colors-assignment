"use client";

import { useState } from 'react';
import { XCircleIcon } from '@heroicons/react/24/solid';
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

  if (!isOpen || !color) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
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
            className="w-full h-32 rounded-lg shadow-inner border-2"
            style={{ 
              backgroundColor: color.hex,
              borderColor: `color-mix(in srgb, ${color.hex} 70%, white)`,
              borderWidth: '4px',
            }}
          ></div>
        </div>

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

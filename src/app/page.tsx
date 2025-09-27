'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Color, getColorData } from '@/lib/colors';

const colorData = getColorData();

function useDebounce(value: string, delay: number): string {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedHex, setCopiedHex] = useState(false);
  const [copiedRgb, setCopiedRgb] = useState(false);

  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredColors = useMemo(() => {
    if (!debouncedSearch) return colorData;
    return colorData.filter(color =>
      color.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch]);

  const handleColorClick = useCallback((color: Color) => {
    setSelectedColor(color);
    setIsModalOpen(true);
  }, []);

  const handleCopy = useCallback(async (text: string, type: 'hex' | 'rgb') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'hex') {
        setCopiedHex(true);
        setTimeout(() => setCopiedHex(false), 2000);
      } else {
        setCopiedRgb(true);
        setTimeout(() => setCopiedRgb(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Color Search</h1>

      <div className="max-w-md mx-auto mb-8">
        <Input
          type="text"
          placeholder="Search colors by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full"
          aria-label="Search colors by name"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4" aria-label="Color grid">
        {filteredColors.map((color, index) => (
          <ColorCard key={index} color={color} onClick={handleColorClick} />
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedColor?.name}</DialogTitle>
          </DialogHeader>
          {selectedColor && (
            <div className="space-y-4">
              <div
                className="w-full h-32 rounded-lg border"
                style={{ backgroundColor: selectedColor.hex }}
                aria-label={`Color preview for ${selectedColor.name}`}
              />
              <div className="flex items-center justify-between">
                <span>Hex: {selectedColor.hex}</span>
                <Button onClick={() => handleCopy(selectedColor.hex, 'hex')} aria-label="Copy hex value">
                  {copiedHex ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <div className="flex items-center justify-between">
                <span>RGB: {selectedColor.rgb}</span>
                <Button onClick={() => handleCopy(`rgb(${selectedColor.rgb})`, 'rgb')} aria-label="Copy RGB value">
                  {copiedRgb ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

const ColorCard = React.memo(({ color, onClick }: { color: Color; onClick: (color: Color) => void }) => (
  <Card
    className="cursor-pointer hover:shadow-lg transition-shadow p-4"
    onClick={() => onClick(color)}
  >
    <div
      className="w-full h-20 rounded mb-2"
      style={{ backgroundColor: color.hex }}
    />
    <p className="text-sm font-medium">{color.name}</p>
    <p className="text-xs text-gray-500">{color.hex}</p>
  </Card>
));

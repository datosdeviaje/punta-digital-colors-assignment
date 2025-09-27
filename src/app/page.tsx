'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Color, getColorData, hexToHsl } from '@/lib/colors';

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
    const trimmedSearch = debouncedSearch.trim();
    if (!trimmedSearch) return colorData;
    return colorData.filter(color =>
      color.name.toLowerCase().includes(trimmedSearch.toLowerCase())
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
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%)' }}>
      <div className="container mx-auto p-4 relative z-10">
        <motion.h1
          className="text-5xl font-bold text-center mb-8 text-slate-800 drop-shadow-sm"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Color Search
        </motion.h1>

      <motion.div
        className="max-w-md mx-auto mb-8 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="relative">
          <Input
            type="text"
            placeholder=" "
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-4 pr-10 bg-white/80 backdrop-blur-md border-gray-200 text-gray-900 placeholder-transparent focus:bg-white focus:border-indigo-300 transition-all duration-300 rounded-xl shadow-sm"
            aria-label="Search colors by name"
          />
          <label
            className={`absolute left-4 transition-all duration-300 pointer-events-none ${
              searchTerm
                ? 'text-xs -top-2 text-indigo-600 bg-white px-1'
                : 'text-base top-3 text-gray-500'
            }`}
          >
            Search colors by name...
          </label>
          <motion.div
            className="absolute right-3 top-3 w-5 h-5 text-gray-400"
            animate={{ scale: searchTerm ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
          >
            🔍
          </motion.div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" aria-label="Color grid">
        {filteredColors.map((color, index) => (
          <ColorCard key={index} color={color} onClick={handleColorClick} index={index} />
        ))}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md bg-white/95 backdrop-blur-xl border-white/20 shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">{selectedColor?.name}</DialogTitle>
          </DialogHeader>
          {selectedColor && (
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex justify-center">
                <motion.div
                  className="w-32 h-32 rounded-full border-4 border-white/30 shadow-lg"
                  style={{ backgroundColor: selectedColor.hex }}
                  aria-label={`Color preview for ${selectedColor.name}`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                />
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-600">HEX</p>
                    <p className="font-mono text-lg">{selectedColor.hex}</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={() => handleCopy(selectedColor.hex, 'hex')}
                      className="bg-blue-500 hover:bg-blue-600"
                      aria-label="Copy hex value"
                    >
                      <motion.span
                        key={copiedHex ? 'copied' : 'copy'}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {copiedHex ? '✓' : '📋'}
                      </motion.span>
                      <span className="ml-2">{copiedHex ? 'Copied!' : 'Copy'}</span>
                    </Button>
                  </motion.div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-gray-600">RGB</p>
                    <p className="font-mono text-lg">rgb({selectedColor.rgb})</p>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={() => handleCopy(`rgb(${selectedColor.rgb})`, 'rgb')}
                      className="bg-green-500 hover:bg-green-600"
                      aria-label="Copy RGB value"
                    >
                      <motion.span
                        key={copiedRgb ? 'copied' : 'copy'}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {copiedRgb ? '✓' : '📋'}
                      </motion.span>
                      <span className="ml-2">{copiedRgb ? 'Copied!' : 'Copy'}</span>
                    </Button>
                  </motion.div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-600">HSL</p>
                  <p className="font-mono text-lg">hsl({hexToHsl(selectedColor.hex)})</p>
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
      </div>
    </div>
  );
}

const ColorCard = React.memo(({ color, onClick, index }: { color: Color; onClick: (color: Color) => void; index: number }) => {
  const [isLoaded, setIsLoaded] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onAnimationComplete={() => setIsLoaded(true)}
      whileHover={{
        scale: 1.02,
        y: -5,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      animate={isLoaded ? {
        y: [0, -2, 0],
        transition: {
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }
      } : {}}
      className="cursor-pointer"
      onClick={() => onClick(color)}
    >
      <Card className="p-4 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border-0 bg-white/80 backdrop-blur-sm">
        {!isLoaded ? (
          // Skeleton loading state
          <>
            <div className="w-full h-20 rounded-lg mb-3 bg-gray-200 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded mb-2 animate-pulse" />
            <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4" />
          </>
        ) : (
          // Actual content
          <>
            <motion.div
              className="w-full h-20 rounded-lg mb-3 border border-white/20"
              style={{ backgroundColor: color.hex }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />
            <motion.p
              className="text-sm font-semibold text-gray-800 mb-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {color.name}
            </motion.p>
            <motion.p
              className="text-xs text-gray-600 font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {color.hex}
            </motion.p>
          </>
        )}
      </Card>
    </motion.div>
  );
});

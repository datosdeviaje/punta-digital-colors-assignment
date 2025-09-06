import { useState } from 'react';
import { ColorData } from '../types/color';

export const useColorModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState<ColorData | null>(null);

  const openModal = (color: ColorData) => {
    setSelectedColor(color);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedColor(null);
  };

  return {
    isModalOpen,
    selectedColor,
    openModal,
    closeModal,
  };
};

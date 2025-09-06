"use client";

import { InformationCircleIcon } from '@heroicons/react/24/solid';
import { ColorData } from '../types/color';

interface CardColorProps extends ColorData {
  onClick?: (color: ColorData) => void;
}

export const CardColor = ({ name, hex, rgb, onClick = () => {} }: CardColorProps) => {
  const handleClick = () => {
    onClick({ name, hex, rgb });
  };

  return (
    <div 
      className="w-32 h-32 rounded-xl cursor-pointer transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg flex flex-col justify-center items-center text-center p-2 relative group"
      style={{ backgroundColor: hex }}
      onClick={handleClick}
    >
      <InformationCircleIcon className="w-8 h-8 text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    </div>
  );
}
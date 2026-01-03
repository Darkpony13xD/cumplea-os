
import React from 'react';

interface MemoryCardProps {
  image: string;
  label: string;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ image, label }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl aspect-square shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <img 
        src={image} 
        alt={label} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-rose-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <span className="text-white font-semibold text-lg">{label}</span>
      </div>
    </div>
  );
};

export default MemoryCard;

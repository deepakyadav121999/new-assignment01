import React from 'react';

interface Props {
  selectedType: string;
  onTypeChange: (type: string) => void;
}


const TYPES = [
  "all", "normal", "fire", "water", "grass", "electric", 
  "ice", "fighting", "poison", "ground", "flying", 
  "psychic", "bug", "rock", "ghost", "dragon", "steel", "fairy"
];

const TypeFilter: React.FC<Props> = ({ selectedType, onTypeChange }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {TYPES.map((type) => (
        <button
          key={type}
          onClick={() => onTypeChange(type)}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold capitalize transition-all border
            ${selectedType === type 
              ? "bg-blue-600 text-white border-blue-600 shadow-md scale-105" 
              : "bg-white text-slate-600 border-slate-200 hover:border-blue-400 hover:text-blue-500"
            }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
};

export default TypeFilter;
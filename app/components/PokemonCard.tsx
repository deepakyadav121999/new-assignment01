import React from 'react';

interface Props {
  name: string;
  url: string;
  isFavorite: boolean;
  onToggleFavorite: (name: string) => void;
  onClick: (name: string) => void;
}

const PokemonCard: React.FC<Props> = ({ name, url, isFavorite, onToggleFavorite, onClick }) => {
  const id = url.split('/').filter(Boolean).pop();
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <div 
      onClick={() => onClick(name)}
      className="group relative bg-white p-5 rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer border border-slate-100 flex flex-col items-center"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(name);
        }}
        className={`absolute top-3 right-3 text-2xl transition-transform active:scale-125 ${
          isFavorite ? 'text-red-500' : 'text-slate-200 hover:text-slate-300'
        }`}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>
      
      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
        <img src={imageUrl} alt={name} className="w-20 h-20 object-contain" />
      </div>
      
      <h3 className="mt-4 capitalize font-bold text-slate-700 tracking-wide">{name}</h3>
      <span className="text-xs text-slate-400 font-mono">#{id?.padStart(3, '0')}</span>
    </div>
  );
};

export default PokemonCard;
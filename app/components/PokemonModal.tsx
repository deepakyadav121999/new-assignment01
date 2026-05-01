import React, { useEffect, useState } from 'react';
import { PokemonDetails } from '../types/pokemon';

interface Props {
  name: string;
  onClose: () => void;
}

const PokemonModal: React.FC<Props> = ({ name, onClose }) => {
  const [data, setData] = useState<PokemonDetails | null>(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then(res => res.json())
      .then(json => setData(json));
  }, [name]);

  if (!data) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-2xl">✕</button>
        
        <div className="bg-gradient-to-b from-blue-50 to-white p-8 flex flex-col items-center">
          <img 
            src={data.sprites.other['official-artwork'].front_default} 
            className="w-48 h-48 drop-shadow-xl" 
            alt={name} 
          />
          <h2 className="text-3xl font-black capitalize text-slate-800 mt-4">{data.name}</h2>
          
          <div className="flex gap-2 mt-2">
            {data.types.map(t => (
              <span key={t.type.name} className="px-4 py-1 bg-slate-800 text-white text-xs rounded-full uppercase font-bold tracking-widest">
                {t.type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="p-8 grid grid-cols-2 gap-4">
          {data.stats.map(s => (
            <div key={s.stat.name} className="bg-slate-50 p-3 rounded-xl">
              <p className="text-[10px] uppercase text-slate-400 font-bold">{s.stat.name}</p>
              <p className="text-lg font-bold text-slate-700">{s.base_stat}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;
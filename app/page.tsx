"use client";

import { useState, useEffect } from 'react';
import { PokemonListItem } from './types/pokemon';
import PokemonCard from './components/PokemonCard';
import PokemonModal from './components/PokemonModal';
import TypeFilter from './components/TypeFilter';

export default function Home() {
  const [list, setList] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeType, setActiveType] = useState("all");
  const [offset, setOffset] = useState(0);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  
  const limit = 20;


  useEffect(() => {
    const loadPokemon = async () => {
      setLoading(true);
      try {
        let results: PokemonListItem[] = [];

        if (activeType === "all") {
          
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
          const data = await res.json();
          results = data.results;
        } else {
        
          const res = await fetch(`https://pokeapi.co/api/v2/type/${activeType}`);
          const data = await res.json();
         
          results = data.pokemon.map((p: any) => p.pokemon);
        }
        setList(results);
      } catch (err) {
        console.error("Failed to load", err);
      } finally {
        setLoading(false);
      }
    };

    loadPokemon();
  }, [offset, activeType]);

 
  const toggleFav = (name: string) => {
    const next = favorites.includes(name) ? favorites.filter(f => f !== name) : [...favorites, name];
    setFavorites(next);
    localStorage.setItem('pokedex-favs', JSON.stringify(next));
  };

 
  const filteredList = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <div className="max-w-6xl mx-auto px-4 pt-12">
        
    
        <div className="text-center mb-8">
      
          <input 
            type="text" 
            placeholder="Search by name..." 
            className="w-full max-w-md p-4 rounded-2xl shadow-inner bg-white outline-none focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Type Filter Component */}
        <TypeFilter 
          selectedType={activeType} 
          onTypeChange={(type:any) => {
            setActiveType(type);
            setOffset(0); // Reset pagination when type changes
          }} 
        />

        {loading ? (
          <div className="flex justify-center items-center h-64 text-slate-400 font-medium">
            Catching them all...
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {filteredList.map(poke => (
              <PokemonCard 
                key={poke.name}
                name={poke.name}
                url={poke.url}
                isFavorite={favorites.includes(poke.name)}
                onToggleFavorite={toggleFav}
                onClick={setSelected}
              />
            ))}
          </div>
        )}

  
        {activeType === "all" && !search && (
          <div className="flex justify-center mt-12 gap-4">
             <button 
              disabled={offset === 0}
              onClick={() => setOffset(o => o - limit)}
              className="px-6 py-2 bg-white border rounded-xl hover:bg-slate-50 disabled:opacity-30 transition-all"
            >
              Previous
            </button>
            <button 
              onClick={() => setOffset(o => o + limit)}
              className="px-6 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {selected && <PokemonModal name={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}
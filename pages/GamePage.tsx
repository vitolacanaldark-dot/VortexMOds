import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { GAMES, ALL_MODS } from '../constants';
import { ModCard } from '../components/ModCard';
import { SortOption } from '../types';
import { ArrowLeft, Filter, SlidersHorizontal, Search } from 'lucide-react';

export const GamePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeFilter, setActiveFilter] = useState<SortOption>(SortOption.RECENT);
  const [searchQuery, setSearchQuery] = useState('');

  const game = GAMES.find((g) => g.slug === slug);

  // Filter mods for this game
  const gameMods = useMemo(() => {
    if (!game) return [];
    
    let mods = ALL_MODS.filter((m) => m.gameId === game.id);

    if (searchQuery) {
      mods = mods.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    // Sort based on selection
    return mods.sort((a, b) => {
      switch (activeFilter) {
        case SortOption.MOST_DOWNLOADED:
          return b.downloads - a.downloads;
        case SortOption.TOP_RATED:
          return b.rating - a.rating;
        case SortOption.RECENT:
        default:
          return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
      }
    });
  }, [game, activeFilter, searchQuery]);

  if (!game) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-gray-500 mb-4">Game Not Found</h1>
        <Link to="/" className="text-neon-blue hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Go Back Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      
      {/* Game Header Banner */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <img 
          src={game.coverImage} 
          alt={game.title} 
          className="w-full h-full object-cover blur-sm opacity-40 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neon-dark via-neon-dark/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 max-w-7xl mx-auto">
          <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white mb-4 text-sm transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Games
          </Link>
          <div className="flex flex-col md:flex-row md:items-end gap-6">
             <img 
              src={game.coverImage} 
              alt={game.title} 
              className="w-32 h-48 object-cover rounded-lg shadow-2xl border-2 border-white/10 hidden md:block"
            />
            <div className="mb-2">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{game.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-300">
                <span className="bg-white/10 px-3 py-1 rounded-full">{game.modCount.toLocaleString()} Mods Available</span>
                <span>Action / RPG</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Filter & Search Bar */}
        <div className="bg-neon-card border border-white/5 rounded-xl p-4 mb-8 sticky top-24 z-30 shadow-xl shadow-black/50 backdrop-blur-md">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              <button 
                onClick={() => setActiveFilter(SortOption.RECENT)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeFilter === SortOption.RECENT 
                    ? 'bg-neon-blue text-black' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Filter className="w-4 h-4" /> Most Recent
              </button>
              <button 
                onClick={() => setActiveFilter(SortOption.MOST_DOWNLOADED)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeFilter === SortOption.MOST_DOWNLOADED 
                    ? 'bg-neon-purple text-white' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" /> Most Downloaded
              </button>
              <button 
                onClick={() => setActiveFilter(SortOption.TOP_RATED)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  activeFilter === SortOption.TOP_RATED 
                    ? 'bg-fuchsia-500 text-white' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Filter className="w-4 h-4" /> Top Rated
              </button>
            </div>

            {/* Search within game */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder={`Search ${game.title} mods...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/30 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6 text-gray-400 text-sm">
          Showing {gameMods.length} results sorted by <span className="text-white font-medium capitalize">{activeFilter.replace('_', ' ').toLowerCase()}</span>
        </div>

        {/* Mod Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {gameMods.length > 0 ? (
            gameMods.map((mod) => (
              <ModCard key={mod.id} mod={mod} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center border border-dashed border-gray-800 rounded-xl">
              <p className="text-gray-500 text-lg">No mods found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
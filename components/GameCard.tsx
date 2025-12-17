import React from 'react';
import { Link } from 'react-router-dom';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <Link to={`/game/${game.slug}`} className="group relative block w-[200px] flex-shrink-0 rounded-xl overflow-hidden aspect-[3/4] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-neon-blue/20">
      <img
        src={game.coverImage}
        alt={game.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
      
      <div className="absolute bottom-0 p-4 w-full">
        <h3 className="text-white font-bold text-lg leading-tight line-clamp-2 mb-1 group-hover:text-neon-blue transition-colors">
          {game.title}
        </h3>
        <p className="text-gray-400 text-xs font-medium">
          {game.modCount.toLocaleString()} Mods
        </p>
      </div>
      
      <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-neon-purple text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg">
          VIEW
        </div>
      </div>
    </Link>
  );
};
import React from 'react';
import { Mod } from '../types';
import { Star, Download, Calendar } from 'lucide-react';

interface ModCardProps {
  mod: Mod;
}

export const ModCard: React.FC<ModCardProps> = ({ mod }) => {
  return (
    <div className="bg-neon-card border border-white/5 rounded-xl overflow-hidden hover:border-neon-blue/50 transition-all duration-300 group hover:shadow-lg hover:shadow-neon-blue/10 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img
          src={mod.thumbnail}
          alt={mod.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-bold text-white">{mod.rating}</span>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex-grow">
          <h3 className="text-lg font-bold text-white mb-1 line-clamp-1 group-hover:text-neon-blue transition-colors">
            {mod.title}
          </h3>
          <p className="text-gray-500 text-xs mb-3">by <span className="text-gray-300">{mod.author}</span></p>
          <p className="text-gray-400 text-sm line-clamp-2 mb-4">
            {mod.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1" title="Downloads">
              <Download className="w-3 h-3" />
              <span>{(mod.downloads / 1000).toFixed(1)}k</span>
            </div>
            <div className="flex items-center gap-1" title="Date">
              <Calendar className="w-3 h-3" />
              <span>{new Date(mod.uploadedAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <button className="bg-white/5 hover:bg-neon-blue hover:text-black text-neon-blue text-xs font-bold px-3 py-1.5 rounded transition-all duration-300">
            GET MOD
          </button>
        </div>
      </div>
    </div>
  );
};
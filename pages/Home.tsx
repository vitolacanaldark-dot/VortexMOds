import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { GAMES, ALL_MODS } from '../constants';
import { GameCard } from '../components/GameCard';
import { ModCard } from '../components/ModCard';

export const Home = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  // Get 10 most recent mods globally (simulated by sorting ALL_MODS by date)
  const recentMods = [...ALL_MODS]
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
    .slice(0, 10);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = 600;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* Hero Banner */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/vortex-hero/1920/1080" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neon-dark via-transparent to-neon-dark"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-neon-dark via-transparent to-neon-dark"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/10 backdrop-blur-md">
            <span className="text-neon-blue font-bold text-sm tracking-wider uppercase flex items-center gap-2">
              <Zap className="w-4 h-4" /> Next Gen Modding
            </span>
          </div>
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(188,19,254,0.5)]">
            VORTEX<span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">MODS</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Melhores Modificações para os seus jogos.
            <br />
            <span className="text-gray-500 text-lg">Curated. Verified. Fast.</span>
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3.5 bg-neon-purple hover:bg-fuchsia-600 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(188,19,254,0.3)] transition-all duration-300 transform hover:scale-105">
              Browse Mods
            </button>
            <button className="px-8 py-3.5 bg-transparent border border-gray-600 hover:border-white text-white font-bold rounded-lg transition-all duration-300">
              Join Community
            </button>
          </div>
        </div>
      </section>

      {/* Game Categories Carousel */}
      <section className="max-w-[95%] mx-auto relative group/carousel">
        <div className="flex items-center justify-between mb-6 px-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 bg-neon-blue rounded-full"></span>
            Popular Games
          </h2>
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scrollCarousel('left')}
              className="p-2 rounded-full border border-gray-700 bg-black/50 text-white hover:bg-neon-blue hover:text-black transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scrollCarousel('right')}
              className="p-2 rounded-full border border-gray-700 bg-black/50 text-white hover:bg-neon-blue hover:text-black transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={carouselRef}
          className="flex gap-4 overflow-x-auto pb-8 px-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {GAMES.map((game) => (
            <div key={game.id} className="snap-start">
              <GameCard game={game} />
            </div>
          ))}
        </div>
      </section>

      {/* Recent Mods Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 bg-neon-purple rounded-full"></span>
            Fresh from the Forge
          </h2>
          <a href="#" className="text-sm font-medium text-neon-blue hover:text-neon-purple transition-colors">
            View All Recent &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {recentMods.map((mod) => (
            <ModCard key={mod.id} mod={mod} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 mt-20">
        <div className="bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-white/10 rounded-2xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-purple via-white to-neon-blue"></div>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Are you a Modder?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of creators sharing their work on VortexMODS. Get analytics, donation support, and a community that loves your work.
          </p>
          <button className="px-8 py-3 bg-white text-black font-bold rounded hover:bg-gray-200 transition-colors">
            Upload Your Mod
          </button>
        </div>
      </section>

    </div>
  );
};
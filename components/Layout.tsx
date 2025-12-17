import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { Gamepad2, Search, User, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-neon-dark/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group cursor-pointer">
            <div className="relative">
              <Gamepad2 className="h-8 w-8 text-neon-blue group-hover:text-neon-purple transition-colors duration-300" />
              <div className="absolute inset-0 bg-neon-blue blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
            </div>
            <span className="font-display font-bold text-2xl tracking-wider text-white group-hover:text-neon-blue transition-colors">
              VORTEX<span className="text-neon-purple">MODS</span>
            </span>
          </Link>

          {/* Search Bar (Hidden on Mobile for simplicity in this demo) */}
          <div className="hidden md:flex flex-1 mx-8 max-w-lg">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400 group-focus-within:text-neon-blue transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-700 rounded-full leading-5 bg-gray-900/50 text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-gray-900 focus:border-neon-blue focus:ring-1 focus:ring-neon-blue sm:text-sm transition-all duration-300"
                placeholder="Search mods, games, or creators..."
              />
            </div>
          </div>

          {/* Right Menu */}
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 hover:border-neon-purple hover:bg-neon-purple/10 transition-all duration-300">
              <User className="h-4 w-4 text-gray-300" />
              <span className="text-sm font-medium text-gray-300">Login</span>
            </button>
            <button className="md:hidden text-gray-300 hover:text-white">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-neon-card border-t border-white/5 pt-12 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
             <span className="font-display font-bold text-xl tracking-wider text-white">
              VORTEX<span className="text-neon-purple">MODS</span>
            </span>
            <p className="mt-4 text-gray-400 text-sm">
              The ultimate destination for game modifications. Elevate your gaming experience today.
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Discover</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-neon-blue cursor-pointer">New Releases</li>
              <li className="hover:text-neon-blue cursor-pointer">Popular Mods</li>
              <li className="hover:text-neon-blue cursor-pointer">Developers</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-neon-blue cursor-pointer">Help Center</li>
              <li className="hover:text-neon-blue cursor-pointer">Terms of Service</li>
              <li className="hover:text-neon-blue cursor-pointer">Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4">Community</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-neon-blue cursor-pointer">Discord</li>
              <li className="hover:text-neon-blue cursor-pointer">Twitter</li>
              <li className="hover:text-neon-blue cursor-pointer">Reddit</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} VortexMODS. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-neon-dark text-white font-sans">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
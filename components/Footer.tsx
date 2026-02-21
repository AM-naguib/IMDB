import React from 'react';
import { Film, Github, Twitter, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="font-space text-xl font-bold tracking-tight">CineScope</span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed">
              The ultimate destination for movie lovers. Explore, rate, and discover the best in cinema and television.
            </p>
          </div>

          <div>
            <h4 className="font-space font-bold text-white mb-6 uppercase tracking-widest text-xs">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Popular Movies</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Top Rated</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Upcoming</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">TV Shows</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-space font-bold text-white mb-6 uppercase tracking-widest text-xs">Community</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Guidelines</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Discussions</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Leaderboard</a></li>
              <li><a href="#" className="text-neutral-500 hover:text-white text-sm transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-space font-bold text-white mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-neutral-500 text-sm mb-4">Get the latest updates and news.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-6">
          <p className="text-neutral-600 text-xs">
            © 2024 CineScope. All rights reserved. Built for cinema enthusiasts.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-600 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

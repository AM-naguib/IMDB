'use client';

import React from 'react';
import Link from 'next/link';
import { Search, Menu, Film, PlayCircle, User } from 'lucide-react';
import { motion } from 'motion/react';

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="font-space text-xl font-bold tracking-tight">CineScope</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">Movies</Link>
            <Link href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">TV Shows</Link>
            <Link href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">People</Link>
            <Link href="#" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">More</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-neutral-400 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium">
            <User className="w-4 h-4" />
            Sign In
          </button>
          <button className="md:hidden p-2 text-neutral-400 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

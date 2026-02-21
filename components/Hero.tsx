'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Play, Info } from 'lucide-react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative h-[85vh] w-full flex items-center overflow-hidden">
      {/* Background Image with Gradient Mask */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080?random=1"
          alt="Featured Movie Backdrop"
          fill
          className="object-cover opacity-60"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-1 bg-indigo-600 text-[10px] font-bold uppercase tracking-widest rounded">Trending Today</span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">8.9</span>
            </div>
          </div>

          <h1 className="font-space text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9]">
            DUNE: PART TWO
          </h1>

          <p className="text-lg md:text-xl text-neutral-300 mb-8 leading-relaxed line-clamp-3">
            Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 px-8 py-4 bg-white text-neutral-950 rounded-full font-bold hover:bg-neutral-200 transition-all shadow-lg shadow-white/10">
              <Play className="w-5 h-5 fill-current" />
              Watch Trailer
            </button>
            <button className="flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-full font-bold hover:bg-white/20 transition-all">
              <Info className="w-5 h-5" />
              View Details
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

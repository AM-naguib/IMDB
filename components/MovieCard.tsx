'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Plus } from 'lucide-react';
import { motion } from 'motion/react';

interface MovieCardProps {
  title: string;
  year: string;
  rating: string;
  genre: string;
  imageUrl: string;
  index: number;
}

export function MovieCard({ title, year, rating, genre, imageUrl, index }: MovieCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col gap-3 cursor-pointer"
    >
      <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-neutral-900 border border-white/5 shadow-lg group-hover:shadow-indigo-500/10 transition-all duration-500">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 px-2 py-1 bg-neutral-950/60 backdrop-blur-md border border-white/10 rounded-lg flex items-center gap-1">
          <Star className="w-3 h-3 text-amber-400 fill-current" />
          <span className="text-xs font-bold">{rating}</span>
        </div>

        {/* Quick Actions */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg">
            <Plus className="w-4 h-4" />
            Add to Watchlist
          </button>
        </div>
      </div>

      <div className="flex flex-col">
        <h3 className="font-space font-bold text-neutral-100 group-hover:text-indigo-400 transition-colors truncate">
          {title}
        </h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-neutral-500">{year}</span>
          <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold border border-neutral-800 px-1.5 rounded">
            {genre}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

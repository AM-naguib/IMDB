import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { MovieCard } from '@/components/MovieCard';
import { Footer } from '@/components/Footer';
import { ChevronRight } from 'lucide-react';

const TRENDING_MOVIES = [
  { title: 'The Fall Guy', year: '2024', rating: '7.3', genre: 'Action', imageUrl: 'https://picsum.photos/400/600?random=10' },
  { title: 'Challengers', year: '2024', rating: '7.8', genre: 'Drama', imageUrl: 'https://picsum.photos/400/600?random=11' },
  { title: 'Civil War', year: '2024', rating: '7.6', genre: 'Thriller', imageUrl: 'https://picsum.photos/400/600?random=12' },
  { title: 'Godzilla x Kong', year: '2024', rating: '6.8', genre: 'Sci-Fi', imageUrl: 'https://picsum.photos/400/600?random=13' },
  { title: 'Kingdom of the Planet of the Apes', year: '2024', rating: '7.2', genre: 'Sci-Fi', imageUrl: 'https://picsum.photos/400/600?random=14' },
  { title: 'Furiosa: A Mad Max Saga', year: '2024', rating: '8.1', genre: 'Action', imageUrl: 'https://picsum.photos/400/600?random=15' },
];

const TOP_RATED = [
  { title: 'The Godfather', year: '1972', rating: '9.2', genre: 'Crime', imageUrl: 'https://picsum.photos/400/600?random=20' },
  { title: 'The Shawshank Redemption', year: '1994', rating: '9.3', genre: 'Drama', imageUrl: 'https://picsum.photos/400/600?random=21' },
  { title: 'The Dark Knight', year: '2008', rating: '9.0', genre: 'Action', imageUrl: 'https://picsum.photos/400/600?random=22' },
  { title: 'Inception', year: '2010', rating: '8.8', genre: 'Sci-Fi', imageUrl: 'https://picsum.photos/400/600?random=23' },
  { title: 'Pulp Fiction', year: '1994', rating: '8.9', genre: 'Crime', imageUrl: 'https://picsum.photos/400/600?random=24' },
  { title: 'Schindler\'s List', year: '1993', rating: '9.0', genre: 'History', imageUrl: 'https://picsum.photos/400/600?random=25' },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <Hero />

      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-indigo-600 rounded-full" />
            <h2 className="font-space text-3xl font-bold tracking-tight">Trending Now</h2>
          </div>
          <button className="flex items-center gap-1 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {TRENDING_MOVIES.map((movie, index) => (
            <MovieCard key={movie.title} {...movie} index={index} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-white/5">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-indigo-600 rounded-full" />
            <h2 className="font-space text-3xl font-bold tracking-tight">Top Rated Classics</h2>
          </div>
          <button className="flex items-center gap-1 text-sm font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {TOP_RATED.map((movie, index) => (
            <MovieCard key={movie.title} {...movie} index={index} />
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-white/5">
        <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 rounded-[2rem] p-12 border border-white/5 flex flex-col items-center text-center">
          <h2 className="font-space text-4xl md:text-5xl font-black tracking-tighter mb-6">
            Ready to dive into the world of cinema?
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mb-10 leading-relaxed">
            Join thousands of movie enthusiasts and start building your own watchlist today. Get personalized recommendations and stay updated with the latest releases.
          </p>
          <button className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold transition-all shadow-xl shadow-indigo-600/20">
            Create Free Account
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}

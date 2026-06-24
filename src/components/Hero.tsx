import React from 'react';
import { Search, Sparkles, Filter, ShieldCheck, Smile, HelpCircle, Compass, Flame, Car, Map, Flower2, Zap, Waves, Moon } from 'lucide-react';
import { Currencies } from '../utils/currency';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  sortBy: 'popular' | 'price-low' | 'price-high' | 'rating';
  setSortBy: (sort: 'popular' | 'price-low' | 'price-high' | 'rating') => void;
}

export default function Hero({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy
}: HeroProps) {
  const categories = [
    { id: 'all', label: 'All Activities', icon: Compass },
    { id: 'water', label: 'Water & Islands', icon: Flame },
    { id: 'desert', label: 'Desert Safaris', icon: Sparkles },
    { id: 'diving', label: 'Scuba Diving', icon: ShieldCheck },
    { id: 'daytrips', label: 'Luxor & Pyramids', icon: Filter },
    { id: 'cruises', label: 'Dolphin Cruises', icon: Smile },
    { id: 'transport', label: 'Private Transfers', icon: Car },
    { id: 'sightseeing', label: 'Sightseeing Tours', icon: Map },
    { id: 'spa', label: 'Turkish Hammam & Spa', icon: Flower2 },
    { id: 'speedboat', label: 'Speedboat Trips', icon: Zap },
    { id: 'submarine', label: 'Semi-Submarines', icon: Waves },
    { id: 'stargazing', label: 'Sahara Stargazing', icon: Moon }
  ];

  return (
    <div className="bg-[#FDFCF8]">
      {/* Visual Splash Banner */}
      <div className="relative bg-[#1B4332] text-white overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        {/* Background background blurred color overlays to create a luxury depth */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=40')] bg-cover bg-center brightness-40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B4332]/95 to-[#6B705C]/80"></div>

        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E9EDC9]/20 border border-[#FEFAE0]/30 text-[#FAEDCD] text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-[#D4A373]" /> Direct operator prices • Save up to 25%
          </span>
          
          <h1 className="text-3xl sm:text-5xl font-serif font-semibold tracking-tight leading-tight md:leading-none text-[#FEFAE0]">
            Incredible Activities in <span className="text-[#D4A373]">Hurghada</span>
          </h1>
          <p className="text-sm sm:text-base text-[#E9EDC9] max-w-xl mx-auto leading-relaxed">
            Book handpicked desert quad runs, Red Sea snorkeling yacht trips, scuba diving guides, or full-day coach tours to Luxor on GetYourGuide budgets with best price guarantees.
          </p>

          {/* Interactive Unified Search Box */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-2 flex flex-col sm:flex-row gap-2 border border-[#E9EDC9]">
            <div className="flex-1 flex items-center px-3 gap-2">
              <Search className="w-5 h-5 text-[#A5A58D] shrink-0" />
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                placeholder="Search boat rides, camel safaris, pyramids, diving, orange bay..."
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 outline-hidden text-sm text-[#2D2926] placeholder-[#A5A58D] focus:ring-0"
              />
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#6B705C] hover:text-[#1B4332] px-2 cursor-pointer font-medium"
              >
                Clear
              </button>
            )}
            <button className="bg-[#D4A373] hover:bg-[#c29162] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors">
              Find Activities
            </button>
          </div>
        </div>
      </div>

      {/* Categories slider / Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 border-b border-[#E9EDC9]/60 pb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <h2 className="text-xs font-semibold text-[#6B705C] tracking-widest uppercase">
            Quick Activity Filters
          </h2>

          {/* Sorting controls */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-[#6B705C] font-semibold">Sort by:</span>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-[#E9EDC9] rounded-full px-3 py-1.5 font-semibold text-[#6B705C] outline-hidden cursor-pointer shadow-2xs focus:ring-1 focus:ring-[#1B4332]/20"
            >
              <option value="popular">Popularity (High Reviews)</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills view */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-filter-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-1.5 px-4.5 py-2.5 rounded-full text-xs font-bold cursor-pointer transition-all shrink-0 border ${
                  isActive 
                    ? 'bg-[#1B4332] border-[#1B4332] text-white shadow-sm' 
                    : 'bg-white border-[#E9EDC9] text-[#6B705C] hover:bg-[#FEFAE0]/40 hover:border-[#D4A373]/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FEFAE0]' : 'text-[#D4A373]'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

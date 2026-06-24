import React from 'react';
import { Compass, CalendarDays, ShoppingBag, Globe2, Moon, Sun, MapPin } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'detail' | 'checkout' | 'bookings' | 'how-it-works';
  onNavigate: (view: 'home' | 'detail' | 'checkout' | 'bookings' | 'how-it-works') => void;
  currency: 'EUR' | 'USD' | 'GBP' | 'EGP';
  setCurrency: (curr: 'EUR' | 'USD' | 'GBP' | 'EGP') => void;
  bookingCount: number;
}

export default function Navbar({
  currentView,
  onNavigate,
  currency,
  setCurrency,
  bookingCount
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#E9EDC9] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Destination */}
          <div className="flex items-center space-x-6">
            <button 
              id="nav-logo"
              onClick={() => onNavigate('home')} 
              className="flex items-center space-x-2 text-left cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-full bg-[#1B4332] flex items-center justify-center text-[#FEFAE0] font-black text-lg shadow-sm group-hover:scale-105 transition-transform">
                H
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-[#1B4332]">
                  Hurghada<span className="text-[#D4A373]">Guide</span>
                </span>
                <span className="block text-[9px] text-[#6B705C] font-mono tracking-widest uppercase -mt-1 font-semibold">
                  Red Sea Excursions
                </span>
              </div>
            </button>

            <div className="hidden md:flex items-center space-x-1.5 bg-white border border-[#E9EDC9] px-3 py-1.5 rounded-full text-xs text-[#6B705C] font-medium shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>Hurghada, Egypt</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center space-x-1 sm:space-x-3">
            <button
              id="nav-btn-explore"
              onClick={() => onNavigate('home')}
              className={`px-3 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                currentView === 'home' 
                  ? 'text-[#1B4332] bg-[#FEFAE0] border-[#E9EDC9] shadow-2xs' 
                  : 'text-[#6B705C] border-transparent hover:text-[#1B4332] hover:bg-white'
              }`}
            >
              Explore Products
            </button>
            
            <button
              id="nav-btn-how-it-works"
              onClick={() => onNavigate('how-it-works')}
              className={`px-3 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                currentView === 'how-it-works' 
                  ? 'text-[#1B4332] bg-[#FEFAE0] border-[#E9EDC9] shadow-2xs' 
                  : 'text-[#6B705C] border-transparent hover:text-[#1B4332] hover:bg-white'
              }`}
            >
              How It Works
            </button>

            {/* Currency Selector */}
            <div className="relative flex items-center bg-white border border-[#E9EDC9] rounded-full px-2.5 py-1 sm:py-1.5 shadow-2xs">
              <Globe2 className="w-3.5 h-3.5 text-[#A5A58D] mr-1 hidden sm:inline" />
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as any)}
                className="bg-transparent text-xs sm:text-sm font-semibold text-[#6B705C] outline-hidden pr-1 cursor-pointer focus:ring-0 focus:border-transparent"
              >
                <option value="EUR">€ EUR</option>
                <option value="USD">$ USD</option>
                <option value="GBP">£ GBP</option>
                <option value="EGP">LE EGP</option>
              </select>
            </div>

            {/* Bookings Tracker */}
            <button
              id="nav-btn-bookings"
              onClick={() => onNavigate('bookings')}
              className={`relative flex items-center px-3 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                currentView === 'bookings'
                  ? 'text-[#1B4332] bg-[#FEFAE0] border-[#E9EDC9] shadow-2xs'
                  : 'text-[#6B705C] border-transparent hover:text-[#1B4332] hover:bg-white'
              }`}
            >
              <CalendarDays className="w-4 h-4 mr-1.5 text-[#D4A373]" />
              <span className="hidden md:inline">My Bookings</span>
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#1B4332] text-[10px] font-bold text-white shadow-xs animate-pulse">
                  {bookingCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

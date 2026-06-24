/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ActivityCard from './components/ActivityCard';
import ActivityDetail from './components/ActivityDetail';
import CheckoutPage from './components/CheckoutPage';
import MyBookings from './components/MyBookings';
import HowItWorks from './components/HowItWorks';
import { ACTIVITIES } from './data/activities';
import { Booking, Activity } from './types';
import { ShieldCheck, Compass, HelpCircle, HeartHandshake, MapPin, ExternalLink, CalendarDays, Ticket } from 'lucide-react';
import { formatPrice } from './utils/currency';

export default function App() {
  // Navigation & selection
  const [currentView, setCurrentView] = useState<'home' | 'detail' | 'checkout' | 'bookings' | 'how-it-works'>('home');
  const [selectedActivityId, setSelectedActivityId] = useState<string | null>(null);

  // Search & Filter parameters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');

  // Checkout parameter transfers
  const [checkoutDate, setCheckoutDate] = useState('');
  const [checkoutTime, setCheckoutTime] = useState('');
  const [checkoutAdults, setCheckoutAdults] = useState<number>(2);
  const [checkoutChildren, setCheckoutChildren] = useState<number>(0);

  // App settings & state
  const [currency, setCurrency] = useState<'EUR' | 'USD' | 'GBP' | 'EGP'>(() => {
    return (localStorage.getItem('gyg_currency') as any) || 'EUR';
  });
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('gyg_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  // Track currency preference changes
  useEffect(() => {
    localStorage.setItem('gyg_currency', currency);
  }, [currency]);

  // Track bookings persistence
  useEffect(() => {
    localStorage.setItem('gyg_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const handleNavigate = (view: 'home' | 'detail' | 'checkout' | 'bookings' | 'how-it-works') => {
    setCurrentView(view);
    // Auto scroll to top on redirecting views
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectActivity = (id: string) => {
    setSelectedActivityId(id);
    handleNavigate('detail');
  };

  const selectedActivity = ACTIVITIES.find(a => a.id === selectedActivityId) || ACTIVITIES[0];

  const handleBookNow = (
    activityId: string, 
    date: string, 
    time: string, 
    adults: number, 
    children: number
  ) => {
    setSelectedActivityId(activityId);
    setCheckoutDate(date);
    setCheckoutTime(time);
    setCheckoutAdults(adults);
    setCheckoutChildren(children);
    handleNavigate('checkout');
  };

  // Process Booking checkout
  const handleCompleteBooking = (customerData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    hotelPickupName: string;
    hotelRoomNumber?: string;
    paymentMethod: 'reserve_now_pay_later' | 'pay_online_now';
  }) => {
    const adultsPartFactor = checkoutAdults * selectedActivity.pricePerPerson;
    const childPartFactor = checkoutChildren * selectedActivity.priceChild;
    const computedTotal = adultsPartFactor + childPartFactor;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      activityId: selectedActivity.id,
      activityTitle: selectedActivity.title,
      activityImage: selectedActivity.image,
      bookingDate: checkoutDate,
      selectedTime: checkoutTime,
      adultsCount: checkoutAdults,
      childrenCount: checkoutChildren,
      totalPrice: computedTotal,
      customerName: customerData.customerName,
      customerEmail: customerData.customerEmail,
      customerPhone: customerData.customerPhone,
      hotelPickupName: customerData.hotelPickupName,
      hotelRoomNumber: customerData.hotelRoomNumber,
      pickupTime: checkoutTime, // Default same as slot
      paymentMethod: customerData.paymentMethod,
      paymentStatus: customerData.paymentMethod === 'pay_online_now' ? 'paid_secured' : 'pending_on_arrival',
      status: 'confirmed',
      bookingReference: `GYG-HRG-${Math.floor(10000 + Math.random() * 90000)}`,
      bookedAt: new Date().toISOString()
    };

    setBookings([newBooking, ...bookings]);
    handleNavigate('bookings');
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' as const } : b));
  };

  // Filter & sort logic
  const filteredActivities = ACTIVITIES.filter(a => {
    const categoryMatches = selectedCategory === 'all' || a.category === selectedCategory;
    const queryMatches = !searchQuery || 
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.highlights.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return categoryMatches && queryMatches;
  }).sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.pricePerPerson - b.pricePerPerson;
    }
    if (sortBy === 'price-high') {
      return b.pricePerPerson - a.pricePerPerson;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    // Default 'popular' ranking (reviewCount desc)
    return b.reviewCount - a.reviewCount;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFCF8] text-[#2D2926] antialiased">
      
      {/* Top Header navbar */}
      <Navbar 
        currentView={currentView}
        onNavigate={handleNavigate}
        currency={currency}
        setCurrency={setCurrency}
        bookingCount={bookings.filter(b => b.status === 'confirmed').length}
      />

      {/* Main Container contents based on currentView */}
      <main className="flex-1">
        {currentView === 'home' && (
          <div className="space-y-12">
            
            {/* Exploration Banner and filters */}
            <Hero 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />

            {/* Activities Listings area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-baseline justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1B4332] tracking-tight">
                  {selectedCategory === 'all' 
                    ? 'Available Tourist Offers' 
                    : `Offers for ${ACTIVITIES.find(a => a.category === selectedCategory)?.categoryLabel}`}
                </h2>
                <span className="text-xs text-[#A5A58D] font-bold uppercase">
                  Showing {filteredActivities.length} items
                </span>
              </div>

              {filteredActivities.length === 0 ? (
                <div className="bg-[#FEFAE0]/40 rounded-3xl p-12 text-center border border-[#E9EDC9] py-16">
                  <Compass className="w-12 h-12 text-[#A5A58D] mx-auto mb-3" />
                  <p className="text-base font-serif font-bold text-[#1B4332]">No results found matching your search</p>
                  <p className="text-xs text-[#6B705C] mt-1 max-w-xs mx-auto">Try typing another keyword such as 'safari', 'diving', 'luxor', or 'orange bay'.</p>
                  <button 
                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                    className="mt-4 px-6 py-2 bg-[#D4A373] hover:bg-[#c29162] text-white font-bold text-xs rounded-full transition-all cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredActivities.map((act) => (
                    <ActivityCard 
                      key={act.id}
                      activity={act}
                      currency={currency}
                      onSelect={handleSelectActivity}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Quick Informational Cards highlighting GetYourGuide advantages */}
            <div className="bg-[#FEFAE0]/40 py-12 border-y border-[#E9EDC9]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <h3 className="text-xs font-bold text-[#D4A373] uppercase tracking-widest leading-none mb-2">Why book with us</h3>
                  <h2 className="text-2xl font-serif font-bold text-[#1B4332]">We take care of your holiday plans</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  
                  <div className="bg-white p-5 rounded-2xl border border-[#E9EDC9] shadow-xs">
                    <ShieldCheck className="w-8 h-8 text-[#1B4332] mb-3" />
                    <h4 className="font-serif font-bold text-[#1B4332] text-sm mb-1">100% Refund Guarantee</h4>
                    <p className="text-xs text-[#6B705C] leading-relaxed">Cancel any excursion up to 24 hours in advance of your selected starting slot and receive every cent back.</p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EDC9] shadow-xs">
                    <CalendarDays className="w-8 h-8 text-[#D4A373] mb-3" />
                    <h4 className="font-serif font-bold text-[#1B4332] text-sm mb-1">Zero Payment Required Today</h4>
                    <p className="text-xs text-[#6B705C] leading-relaxed">Settle your trip balance in cash (EUR, USD, GBP, or EGP) straight to your pickup driver, keeping payment flexible.</p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EDC9] shadow-xs">
                    <Ticket className="w-8 h-8 text-[#1B4332] mb-3" />
                    <h4 className="font-serif font-bold text-[#1B4332] text-sm mb-1">Direct-to-Phone Tickets</h4>
                    <p className="text-xs text-[#6B705C] leading-relaxed">Instantly access digital tickets containing barcodes and QR confirmations. Zero printing or paper slips needed!</p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[E9EDC9] shadow-xs">
                    <HelpCircle className="w-8 h-8 text-[#D4A373] mb-3" />
                    <h4 className="font-serif font-bold text-[#1B4332] text-sm mb-1">Local Guide Coordination</h4>
                    <p className="text-xs text-[#6B705C] leading-relaxed">Get exact pickup coordinations via personal WhatsApp messages 24h prior. Never wait stranded in lobbies.</p>
                  </div>

                </div>
              </div>
            </div>

            {/* Travel Guide overview of Hurghada */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-16 space-y-6">
              <div className="text-center max-w-lg mx-auto">
                <span className="inline-block bg-[#FEFAE0] text-[#1B4332] border border-[#E9EDC9] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2">Hurghada Travel Guide</span>
                <h2 className="text-2xl font-serif font-bold text-[#1B4332]">Exploring Hurghada Excursions & Snorkeling</h2>
                <p className="text-xs text-[#A5A58D] mt-1">Useful travel knowledge compiled directly from regional guides</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-[#E9EDC9] shadow-md space-y-4 text-xs sm:text-sm text-[#6B705C] leading-relaxed">
                <p>
                  Located on the pristine coastline of the Egyptian Red Sea, <strong>Hurghada City</strong> serves as a supreme launching pad for underwater coral marine safaris and Sahara sand expeditions. Whether you are staying in central Al Mamsha, the luxurious bay of <strong>Sahl Hasheesh</strong>, or the lagoons of <strong>El Gouna</strong>, there is an assortment of experiences waiting.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-3.5 bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl space-y-1">
                    <h4 className="font-serif font-bold text-[#1B4332] flex items-center">
                      <MapPin className="w-3.5 h-3.5 text-[#D4A373] mr-1 shrink-0" />
                      The Magical Orange Bay
                    </h4>
                    <p className="text-xs text-[#6B705C] leading-snug">
                      Orange Bay is located on Giftun Island. The shallow emerald waters are exceptionally safe for kids and families, offering photogenic swings planted in the sea bed.
                    </p>
                  </div>
                  <div className="p-3.5 bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl space-y-1">
                    <h4 className="font-serif font-bold text-[#1B4332] flex items-center">
                      <Compass className="w-3.5 h-3.5 text-[#D4A373] mr-1 shrink-0" />
                      Luxor & Cairo Connections
                    </h4>
                    <p className="text-xs text-[#6B705C] leading-snug">
                      Although located in Hurghada, you can hook onto early-morning bus convoys that travel straight across the desert canyons to see the Great Pyramids or Luxor Valley of the Kings.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {currentView === 'detail' && (
          <ActivityDetail 
            activity={selectedActivity}
            currency={currency}
            onBack={() => handleNavigate('home')}
            onBookNow={handleBookNow}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage 
            activity={selectedActivity}
            currency={currency}
            bookingDate={checkoutDate}
            bookingTime={checkoutTime}
            adultsCount={checkoutAdults}
            childrenCount={checkoutChildren}
            onBack={() => handleNavigate('detail')}
            onCompleteBooking={handleCompleteBooking}
          />
        )}

        {currentView === 'bookings' && (
          <MyBookings 
            bookings={bookings}
            currency={currency}
            onCancelBooking={handleCancelBooking}
            onBrowseTours={() => handleNavigate('home')}
          />
        )}

        {currentView === 'how-it-works' && (
          <HowItWorks />
        )}
      </main>

      {/* Styled Footer widget */}
      <footer className="bg-[#1B4332] text-[#E9EDC9] py-12 border-t border-[#122e22] mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Branding Column */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-full bg-[#D4A373] flex items-center justify-center text-white font-serif font-bold text-sm">G</div>
                <span className="font-serif font-bold text-lg tracking-tight text-[#FEFAE0]">Hurghada Guide</span>
              </div>
              <p className="text-xs text-[#FEFAE0]/80 leading-relaxed max-w-xs">
                A localized GetYourGuide excursions engine providing standard best-in-market rates, instant smartphone boarding passes, and free 24-hour cancellation rules.
              </p>
              <div className="text-[10px] text-[#D4A373] font-mono tracking-widest mt-2 uppercase">
                Licensed Hurghada Operator
              </div>
            </div>

            {/* Discover links */}
            <div>
              <h4 className="text-xs font-bold text-[#FEFAE0] uppercase tracking-wider mb-4 font-sans">Top Tour Spots</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => { setSelectedCategory('water'); handleNavigate('home'); }} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">Orange Bay Island Snorkeling</button></li>
                <li><button onClick={() => { setSelectedCategory('desert'); handleNavigate('home'); }} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">Sahara Quad Biking Safaris</button></li>
                <li><button onClick={() => { setSelectedCategory('diving'); handleNavigate('home'); }} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">Red Sea Scuba Diving Guides</button></li>
                <li><button onClick={() => { setSelectedCategory('daytrips'); handleNavigate('home'); }} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">Luxor Valley of Kings</button></li>
              </ul>
            </div>

            {/* Inclusions Policy information */}
            <div>
              <h4 className="text-xs font-bold text-[#FEFAE0] uppercase tracking-wider mb-4 font-sans">Reservation Policies</h4>
              <ul className="space-y-2 text-xs">
                <li><button onClick={() => handleNavigate('how-it-works')} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">How It Works Guide</button></li>
                <li><button onClick={() => handleNavigate('how-it-works')} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">24h Cancellation Rules</button></li>
                <li><button onClick={() => handleNavigate('how-it-works')} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">Reserve Now, Settle on Arrival</button></li>
                <li><button onClick={() => handleNavigate('bookings')} className="hover:text-[#D4A373] transition-colors cursor-pointer text-left">Access mobile Ticket Vouchers</button></li>
              </ul>
            </div>

            {/* Official terms */}
            <div className="space-y-3 text-xs leading-relaxed">
              <h4 className="text-xs font-bold text-[#FEFAE0] uppercase tracking-wider font-sans">Egypt Travel Operators</h4>
              <p className="text-[#FEFAE0]/75 text-xs">
                Excursions are dispatched with qualified local captains and desert guides holding active Egyptian Ministry of Tourism permits.
              </p>
              <div className="pt-2 border-t border-[#122e22] flex items-center justify-between text-[11px] text-[#A5A58D]">
                <span>© 2026 Egypt Journeys Inc.</span>
                <span className="text-[#D4A373] font-bold flex items-center">
                  GetYourGuide Match <ExternalLink className="w-3 h-3 ml-0.5" />
                </span>
              </div>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}

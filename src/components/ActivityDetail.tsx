import React, { useState } from 'react';
import { 
  ArrowLeft, Star, Clock, Check, X, Phone, CalendarDays, Users, ShieldAlert, BadgeCheck, 
  ChevronRight, ThumbsUp, Landmark, Activity as SportIcon, AlertCircle 
} from 'lucide-react';
import { Activity } from '../types';
import { formatPrice, convertPrice } from '../utils/currency';

interface ActivityDetailProps {
  activity: Activity;
  currency: 'EUR' | 'USD' | 'GBP' | 'EGP';
  onBack: () => void;
  onBookNow: (activityId: string, bookingDate: string, bookingTime: string, adults: number, children: number) => void;
}

export default function ActivityDetail({ 
  activity, 
  currency, 
  onBack, 
  onBookNow 
}: ActivityDetailProps) {
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    // Default tomorrow
    const tom = new Date();
    tom.setDate(tom.getDate() + 1);
    return tom.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>(activity.availableTimes[0]);
  const [reviewFilter, setReviewFilter] = useState<number | null>(null);

  const isSeaTrip = ['water', 'diving', 'cruises', 'speedboat', 'submarine'].includes(activity.category);

  // Math totals
  const adultSubtotal = adults * activity.pricePerPerson;
  const childSubtotal = children * activity.priceChild;
  const rawTotal = adultSubtotal + childSubtotal;
  
  // Display total
  const formattedTotal = formatPrice(rawTotal, currency);

  // Review statistics math
  const fiveStarsCount = activity.reviews.filter(r => r.rating === 5).length;
  const fourStarsCount = activity.reviews.filter(r => r.rating === 4).length;
  const threeStarsCount = activity.reviews.filter(r => r.rating === 3).length;
  const totalReviewsInMock = activity.reviews.length;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adults < 1) {
      alert("Please select at least 1 adult participant.");
      return;
    }
    onBookNow(activity.id, selectedDate, selectedTime, adults, children);
  };

  const filteredReviews = reviewFilter 
    ? activity.reviews.filter(r => r.rating === reviewFilter)
    : activity.reviews;

  return (
    <div className="bg-[#FDFCF8] min-h-screen pb-20">
      
      {/* Banner Area */}
      <div className="relative h-[280px] sm:h-[420px] w-full bg-gray-900">
        <img 
          src={activity.image} 
          alt={activity.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        
        {/* Back navigation */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-8">
          <button 
            id="back-to-activities"
            onClick={onBack}
            className="flex items-center space-x-2 bg-white hover:bg-[#FEFAE0]/80 text-[#2D2926] border border-[#E9EDC9] rounded-full px-4 py-2 text-sm font-bold shadow-md cursor-pointer transition-transform hover:-translate-x-1"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4A373] stroke-[3px]" />
            <span>Go Back to Activities</span>
          </button>
        </div>

        {/* Floating details banner */}
        <div className="absolute bottom-6 left-4 sm:left-8 right-4 sm:right-8 max-w-4xl">
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="bg-[#D4A373] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md uppercase">
              {activity.categoryLabel}
            </span>
            {activity.freeCancellation && (
              <span className="bg-[#1B4332]/90 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                ✓ Free Cancellation up to 24h
              </span>
            )}
          </div>
          <h1 className="text-xl sm:text-3xl font-serif font-bold text-white leading-tight drop-shadow-md">
            {activity.title}
          </h1>
        </div>
      </div>

      {/* Main Grid: Details (60%) & Booking widget (40%) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Area: Description, inclusions, highlight */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Quick Context Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white p-4 rounded-xl border border-[#E9EDC9] text-xs sm:text-sm shadow-xs">
              <div className="flex items-start space-x-2.5">
                <Clock className="w-5 h-5 text-[#D4A373] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#2D2926]">Duration</h4>
                  <p className="text-[#6B705C]">{activity.duration}</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <BadgeCheck className="w-5 h-5 text-[#1B4332] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#2D2926]">Ticket Type</h4>
                  <p className="text-[#6B705C]">{activity.mobileTicket ? 'Mobile Ticket' : 'Printed Voucher'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Landmark className="w-5 h-5 text-[#D4A373] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#2D2926]">Languages</h4>
                  <p className="text-[#6B705C]">{activity.languages.slice(0, 2).join(', ')} (+{activity.languages.length - 2})</p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Users className="w-5 h-5 text-[#1B4332] shrink-0" />
                <div>
                  <h4 className="font-bold text-[#2D2926]">Suitable For</h4>
                  <p className="text-[#6B705C]">{activity.suitableFor[0]}, {activity.suitableFor[1]}</p>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="border-b border-[#E9EDC9]/60 pb-6">
              <h2 className="text-lg font-serif font-bold text-[#1B4332] uppercase tracking-tight mb-4">
                Experience Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activity.highlights.map((hlt, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-[#6B705C]">
                    <Check className="w-4 h-4 text-[#1B4332] stroke-[3px] shrink-0 mt-0.5 bg-[#FEFAE0] border border-[#E9EDC9] rounded-full p-0.5" />
                    <span>{hlt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Comprehensive narrative */}
            <div className="border-b border-[#E9EDC9]/60 pb-6">
              <h2 className="text-lg font-serif font-bold text-[#1B4332] uppercase tracking-tight mb-4">
                Full Description
              </h2>
              <p className="text-sm text-[#6B705C] leading-relaxed whitespace-pre-line">
                {activity.longDescription}
              </p>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="bg-white rounded-2xl p-6 border border-[#E9EDC9] shadow-xs">
              <h2 className="text-lg font-serif font-bold text-[#1B4332] uppercase tracking-tight mb-4 flex items-center">
                <SportIcon className="w-5 h-5 mr-2 text-[#D4A373]" />
                What's Included & Policy Lists
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                
                {/* Included */}
                <div>
                  <h4 className="font-bold text-[#1B4332] mb-3 flex items-center">
                    <Check className="w-4 h-4 mr-1 text-[#1B4332]" />
                    Included Services
                  </h4>
                  <ul className="space-y-2">
                    {activity.whatsIncluded.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-[#6B705C] text-xs sm:text-sm">
                        <Check className="w-3.5 h-3.5 text-[#1B4332] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Not Included */}
                <div>
                  <h4 className="font-bold text-[#D4A373] mb-3 flex items-center">
                    <X className="w-4 h-4 mr-1 text-[#D4A373]" />
                    Excluded Costs
                  </h4>
                  <ul className="space-y-2">
                    {activity.whatsNotIncluded.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-[#6B705C] text-xs sm:text-sm">
                        <X className="w-3.5 h-3.5 text-[#D4A373] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>

            {/* Reservation policy details (pickup instruction / GYG logic) */}
            <div className="bg-[#FEFAE0] rounded-2xl p-6 border border-[#E9EDC9] shadow-2xs">
              <h2 className="text-base font-serif font-bold text-[#1B4332] mb-3 flex items-center">
                <ShieldAlert className="w-5 h-5 mr-2 text-[#D4A373] shrink-0" />
                Hotel Pickup & Cash Guarantee Policy
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#6B705C]">
                <p>
                  <strong>Hotel Lobby Waiting:</strong> {activity.pickupInfo}
                </p>
                <p>
                  <strong>WhatsApp updates:</strong> Our ground controllers will drop you a ping on your registered <strong>WhatsApp line</strong> 24 hours prior to departure to finalize your pickup window and dispatcher driver list.
                </p>
                <p>
                  <strong>Secure Currency payment:</strong> Opt for "Reserve Now & Pay Later" to book without entering bank info today. You can pay cash in EUR, USD, GBP, or EGP straight to your operator representative at boarding!
                </p>
              </div>
            </div>

            {/* Reviews Section */}
            <div>
              <h2 className="text-xl font-serif font-bold text-[#1B4332] mb-4 uppercase tracking-tight">
                Guest Reviews ({activity.reviewCount.toLocaleString()})
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-white rounded-2xl p-6 border border-[#E9EDC9] shadow-xs">
                
                {/* Distribution Chart */}
                <div className="sm:col-span-5 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-[#E9EDC9]/60 pb-4 sm:pb-0 sm:pr-6">
                  <div className="text-center sm:text-left">
                    <div className="text-4xl font-serif font-bold text-[#1B4332]">{activity.rating} / 5</div>
                    <div className="flex items-center justify-center sm:justify-start text-orange-400 my-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current shrink-0" />
                      ))}
                    </div>
                    <p className="text-xs text-[#6B705C] font-semibold">{activity.reviewCount} total rankings on GetYourGuide</p>
                  </div>
                </div>

                {/* Filter list */}
                <div className="sm:col-span-7 flex flex-col justify-center space-y-2">
                  <h4 className="text-xs font-bold text-[#A5A58D] uppercase tracking-wider mb-1">Filter by star level</h4>
                  
                  {/* 5 star */}
                  <button 
                    onClick={() => setReviewFilter(reviewFilter === 5 ? null : 5)}
                    className={`flex items-center text-xs text-[#2D2926] w-full hover:bg-[#FEFAE0]/40 px-2 py-1 rounded-md transition-all cursor-pointer ${reviewFilter === 5 ? 'bg-[#FEFAE0] font-bold border border-[#E9EDC9]' : ''}`}
                  >
                    <span className="w-12 text-left">5 Stars</span>
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden mx-3">
                      <div className="bg-[#D4A373] h-full w-[85%]"></div>
                    </div>
                    <span className="text-[#6B705C] font-mono">85%</span>
                  </button>

                  {/* 4 star */}
                  <button 
                    onClick={() => setReviewFilter(reviewFilter === 4 ? null : 4)}
                    className={`flex items-center text-xs text-[#2D2926] w-full hover:bg-[#FEFAE0]/40 px-2 py-1 rounded-md transition-all cursor-pointer ${reviewFilter === 4 ? 'bg-[#FEFAE0] font-bold border border-[#E9EDC9]' : ''}`}
                  >
                    <span className="w-12 text-left">4 Stars</span>
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden mx-3">
                      <div className="bg-[#D4A373] h-full w-[12%]"></div>
                    </div>
                    <span className="text-[#6B705C] font-mono">12%</span>
                  </button>

                  {/* 3 star */}
                  <button 
                    onClick={() => setReviewFilter(reviewFilter === 3 ? null : 3)}
                    className={`flex items-center text-xs text-[#2D2926] w-full hover:bg-[#FEFAE0]/40 px-2 py-1 rounded-md transition-all cursor-pointer ${reviewFilter === 3 ? 'bg-[#FEFAE0] font-bold border border-[#E9EDC9]' : ''}`}
                  >
                    <span className="w-12 text-left">3 Stars</span>
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden mx-3">
                      <div className="bg-[#D4A373] h-full w-[3%]"></div>
                    </div>
                    <span className="text-[#6B705C] font-mono">3%</span>
                  </button>

                  {reviewFilter !== null && (
                    <button 
                      onClick={() => setReviewFilter(null)}
                      className="text-[#D4A373] font-bold text-xs text-left hover:underline pt-1 cursor-pointer"
                    >
                      Show all {totalReviewsInMock} helper reviews
                    </button>
                  )}
                </div>

              </div>

              {/* Feed items */}
              <div className="divide-y divide-[#E9EDC9]/60 mt-6 space-y-4">
                {filteredReviews.length === 0 ? (
                  <p className="text-sm text-[#6B705C] text-center py-6">No reviews matched this score filter.</p>
                ) : (
                  filteredReviews.map((rev) => (
                    <div key={rev.id} className="pt-5 first:pt-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="font-bold text-sm text-[#2D2926]">{rev.userName}</span>
                          <span className="text-xs text-[#A5A58D] block sm:inline sm:ml-2">({rev.userCountry})</span>
                        </div>
                        <span className="text-xs text-[#A5A58D]">{rev.date}</span>
                      </div>
                      
                      <div className="flex items-center text-orange-400 my-1 text-xs">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 fill-current ${i >= rev.rating ? 'text-[#E9EDC9] fill-none' : ''}`} />
                        ))}
                      </div>

                      <p className="text-xs sm:text-sm text-[#6B705C] mt-1 leading-relaxed">
                        "{rev.comment}"
                      </p>

                      <div className="flex items-center text-xs text-[#A5A58D] mt-2 space-x-2">
                        <ThumbsUp className="w-3.5 h-3.5 text-[#A5A58D]" />
                        <span>Helpful ({rev.helpfulCount})</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>

          </div>

          {/* Right Area: Interactive Booking Panel / Widget */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <div className="bg-white rounded-3xl border border-[#E9EDC9] shadow-xl overflow-hidden p-6">
              
              <div className="border-b border-[#E9EDC9]/60 pb-4 mb-4">
                <span className="text-xs text-[#A5A58D] block font-bold uppercase tracking-wider">Secure Excursion Pricing</span>
                <div className="flex items-baseline mt-1 space-x-2">
                  <span className="text-xl sm:text-2xl font-bold text-[#1B4332]">{formatPrice(activity.pricePerPerson, currency)}</span>
                  <span className="text-xs text-[#6B705C] font-semibold">per Adult</span>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-sm font-semibold text-[#6B705C]">{formatPrice(activity.priceChild, currency)}</span>
                  <span className="text-xs text-[#A5A58D] font-medium">per Kid (under 12)</span>
                </div>
              </div>

              {/* Form elements */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                
                {/* Date Picker */}
                <div>
                  <label className="block text-xs font-bold text-[#2D2926] uppercase tracking-wider mb-1.5 flex items-center">
                    <CalendarDays className="w-3.5 h-3.5 mr-1 text-[#D4A373]" />
                    1. Select Date
                  </label>
                  <input 
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full bg-[#FDFCF8] rounded-xl border border-[#E9EDC9] px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                  />
                </div>

                {/* Time select */}
                <div>
                  <label className="block text-xs font-bold text-[#2D2926] uppercase tracking-wider mb-1.5 flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1 text-[#D4A373]" />
                    2. Preferred Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {activity.availableTimes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`text-xs font-bold py-2 rounded-xl transition-all border cursor-pointer ${
                          selectedTime === t 
                            ? 'bg-[#1B4332] border-[#1B4332] text-white shadow-2xs' 
                            : 'bg-white border-[#E9EDC9] text-[#6B705C] hover:bg-[#FEFAE0]/40'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Guest counter */}
                <div>
                  <label className="block text-xs font-bold text-[#2D2926] uppercase tracking-wider mb-1.5 flex items-center">
                    <Users className="w-3.5 h-3.5 mr-1 text-[#D4A373]" />
                    3. Participants Count
                  </label>
                  
                  <div className="space-y-2.5 bg-[#FEFAE0]/40 p-3 rounded-xl border border-[#E9EDC9]">
                    
                    {/* Adults row */}
                    <div className="flex justify-between items-center text-sm">
                      <div>
                        <span className="font-bold text-[#2D2926] block leading-tight">Adults</span>
                        <span className="text-[10px] text-[#A5A58D] block leading-none">Age 12+ years</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          className="w-7 h-7 bg-white rounded-full border border-[#E9EDC9] font-bold text-[#6B705C] hover:bg-[#FEFAE0] flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-bold text-sm text-[#2D2926]">{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults(adults + 1)}
                          className="w-7 h-7 bg-white rounded-full border border-[#E9EDC9] font-bold text-[#6B705C] hover:bg-[#FEFAE0] flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Kids row */}
                    <div className="flex justify-between items-center text-sm border-t border-[#E9EDC9]/60 pt-2.5">
                      <div>
                        <span className="font-bold text-[#2D2926] block leading-tight font-sans">Children</span>
                        <span className="text-[10px] text-[#A5A58D] block leading-none font-sans">Age 2-11 years</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          type="button"
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-7 h-7 bg-white rounded-full border border-[#E9EDC9] font-bold text-[#6B705C] hover:bg-[#FEFAE0] flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-bold text-sm text-[#2D2926]">{children}</span>
                        <button
                          type="button"
                          onClick={() => setChildren(children + 1)}
                          className="w-7 h-7 bg-white rounded-full border border-[#E9EDC9] font-bold text-[#6B705C] hover:bg-[#FEFAE0] flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Subtotal calculation break */}
                <div className="bg-[#FEFAE0] p-3.5 rounded-xl border border-[#E9EDC9] text-xs text-[#2D2926] space-y-1 shadow-2xs">
                  <div className="flex justify-between text-[#6B705C]">
                    <span>Adults ({adults} × {formatPrice(activity.pricePerPerson, currency)})</span>
                    <span className="font-semibold">{formatPrice(adultSubtotal, currency)}</span>
                  </div>
                  {children > 0 && (
                    <div className="flex justify-between text-[#6B705C]">
                      <span>Children ({children} × {formatPrice(activity.priceChild, currency)})</span>
                      <span className="font-semibold">{formatPrice(childSubtotal, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm pt-1.5 border-t border-[#E9EDC9] text-[#1B4332]">
                    <span>Total Cost:</span>
                    <span>{formattedTotal}</span>
                  </div>
                  {isSeaTrip && (
                    <div className="text-[11px] text-[#855B32] border-t border-[#E9EDC9] pt-2 mt-2 flex items-start gap-1 pb-1">
                      <AlertCircle className="w-3.5 h-3.5 text-[#D4A373] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">National Park Tax:</span> There is an additional €5 tax per person payable in cash on the day of the sea trip.
                      </div>
                    </div>
                  )}
                </div>

                {/* Reservation action triggers */}
                <button
                  type="submit"
                  id="checkout-book-btn"
                  className="w-full bg-[#D4A373] hover:bg-[#c29162] text-white font-bold text-sm px-6 py-3.5 rounded-full transition-all shadow-md active:scale-98 tracking-wide cursor-pointer text-center"
                >
                  Reserve Now & Pay Later
                </button>
                
                <p className="text-[10px] text-center text-[#A5A58D] font-semibold leading-tight">
                  ✓ Settle on arrival or online later • ✓ Cancel fee-free anytime up to 24 hours prior
                </p>

              </form>
              
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

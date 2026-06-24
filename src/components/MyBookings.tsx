import React, { useState, useEffect } from 'react';
import { 
  Compass, Ticket, MapPin, Calendar, Clock, Users, ShieldAlert, BadgeX, 
  MessageSquareShare, Ban, Coins, Download, Receipt, Sparkles, CheckCircle2 
} from 'lucide-react';
import { Booking } from '../types';
import { formatPrice } from '../utils/currency';

interface MyBookingsProps {
  bookings: Booking[];
  currency: 'EUR' | 'USD' | 'GBP' | 'EGP';
  onCancelBooking: (bookingId: string) => void;
  onBrowseTours: () => void;
}

export default function MyBookings({
  bookings,
  currency,
  onCancelBooking,
  onBrowseTours
}: MyBookingsProps) {
  const [activeTicketToken, setActiveTicketToken] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  // Re-render periodically to run live countdowns
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Helper to calculate exact time remaining
  const calculateTimeRemaining = (tourDateStr: string, tourTimeStr: string) => {
    try {
      // Parse "2026-06-25" and "08:00 AM" or similar
      const dateParts = tourDateStr.split('-'); // [2026, 06, 25]
      let hour = 8;
      let min = 0;
      
      const timeMatch = tourTimeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
      if (timeMatch) {
        hour = parseInt(timeMatch[1]);
        min = parseInt(timeMatch[2]);
        const ampm = timeMatch[3].toUpperCase();
        if (ampm === 'PM' && hour < 12) hour += 12;
        if (ampm === 'AM' && hour === 12) hour = 0;
      }

      const tourDate = new Date(
        parseInt(dateParts[0]),
        parseInt(dateParts[1]) - 1,
        parseInt(dateParts[2]),
        hour,
        min
      );

      const diffMs = tourDate.getTime() - new Date().getTime();
      if (diffMs <= 0) return 'Excursion in progress / completed';

      const totalSecs = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSecs / 86400);
      const hours = Math.floor((totalSecs % 86400) / 3600);
      const minutes = Math.floor((totalSecs % 3600) / 60);
      const seconds = totalSecs % 60;

      let countdown = '';
      if (days > 0) countdown += `${days}d `;
      countdown += `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
      return countdown;
    } catch {
      return '';
    }
  };

  // Check if booking is more than 24 hours away
  const canCancelFree = (tourDateStr: string) => {
    try {
      const tourDate = new Date(tourDateStr);
      const diffMs = tourDate.getTime() - new Date().getTime();
      return diffMs > 86400000; // 24 hours in milliseconds
    } catch {
      return false;
    }
  };

  const handleCancelClick = (b: Booking) => {
    const cancellable = canCancelFree(b.bookingDate);
    if (cancellable) {
      if (confirm(`Are you sure you want to cancel your reservation for "${b.activityTitle}"?\nYou will receive a full immediate refund to your original payment method, and your spot will be released.`)) {
        onCancelBooking(b.id);
      }
    } else {
      alert(`Warning: This tour starts in less than 24 hours!\n\nStandard free cancellation is closed. Please coordinate directly with our Hurghada local ground team on WhatsApp (+20 120 000 000) for emergency assistance regarding hotel pickups.`);
    }
  };

  const handlePrint = (b: Booking) => {
    window.print();
  };

  return (
    <div className="bg-[#FDFCF8] min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#1B4332] flex items-center">
              <Ticket className="w-8 h-8 text-[#D4A373] mr-2.5" />
              My Tourist Booking Vouchers
            </h1>
            <p className="text-sm text-[#6B705C] mt-1">
              Verify your Hurghada departures, view electronic boarding passes, and coordinate hotel pickups.
            </p>
          </div>

          <button
            onClick={onBrowseTours}
            className="mt-4 sm:mt-0 px-5 py-2.5 bg-[#D4A373] hover:bg-[#c29162] text-white text-xs font-bold rounded-full shadow-xs transition-colors cursor-pointer"
          >
            Browse New Excursions
          </button>
        </div>

        {bookings.length === 0 ? (
          
          /* Empty State */
          <div className="bg-white rounded-3xl p-10 text-center border border-[#E9EDC9] shadow-xs flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-[#FEFAE0] text-[#1B4332] flex items-center justify-center mb-4 border border-[#E9EDC9]">
              <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '20s' }} />
            </div>
            <h3 className="text-lg font-serif font-bold text-[#1B4332]">No active bookings yet</h3>
            <p className="text-sm text-[#6B705C] max-w-sm mt-2 leading-relaxed">
              Plan your holiday in Egypt! Add desert sand buggy operations, Red Sea snorkeling, or day-coaches to the Great Giza Pyramids and Valley of Kings.
            </p>
            <button
              id="browse-tours-empty"
              onClick={onBrowseTours}
              className="mt-6 px-6 py-2.5 bg-[#1B4332] hover:bg-[#153427] text-white font-bold text-sm rounded-full cursor-pointer transition-colors"
            >
              Explore Hurghada Products
            </button>
          </div>

        ) : (
          
          /* Active tickets mapping */
          <div className="space-y-8">
            {bookings.map((b) => {
              const cancellable = canCancelFree(b.bookingDate);
              const countdownText = b.status === 'confirmed' ? calculateTimeRemaining(b.bookingDate, b.selectedTime) : '';

              return (
                <div 
                  key={b.id}
                  className={`bg-white rounded-3xl border shadow-md overflow-hidden transition-all duration-300 relative ${
                    b.status === 'cancelled' 
                      ? 'border-[#E9EDC9] opacity-75' 
                      : 'border-[#1B4332]'
                  }`}
                >
                  
                  {/* Cancelled Diagonal overlay stripe */}
                  {b.status === 'cancelled' && (
                    <div className="absolute top-6 right-6 rotate-6 bg-red-50 border border-red-200 text-red-700 text-xs font-black tracking-widest px-3 py-1.5 rounded-md uppercase z-10">
                      Cancelled & Refunded
                    </div>
                  )}

                  {/* Booking Header bar */}
                  <div className={`p-4 sm:px-6 flex flex-wrap items-center justify-between border-b text-xs font-bold leading-none ${
                    b.status === 'cancelled' ? 'bg-[#FDFCF8] border-[#E9EDC9] text-[#A5A58D]' : 'bg-[#FEFAE0]/70 border-[#E9EDC9]/70 text-[#1B4332]'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-[#6B705C]">Reference:</span>
                      <span className="font-bold px-2 py-1 bg-[#1B4332] text-white rounded-md tracking-wider text-[10px]">
                        {b.bookingReference}
                      </span>
                    </div>

                    <div className="mt-2 sm:mt-0 flex items-center space-x-1.5 font-sans">
                      <span className="w-2 h-2 rounded-full inline-block animate-pulse bg-emerald-600"></span>
                      <span className="text-[#2D2926] uppercase tracking-wide text-[10px]">
                        {b.status === 'confirmed' ? 'Active Voucher Secured' : 'Cancelled Excursion'}
                      </span>
                    </div>
                  </div>

                  {/* Ticket Content Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6">
                    
                    {/* Activity photo and general details */}
                    <div className="md:col-span-8 space-y-4">
                      
                      <div className="flex space-x-4">
                        <img 
                          src={b.activityImage} 
                          alt={b.activityTitle}
                          referrerPolicy="no-referrer"
                          className="w-20 h-20 object-cover rounded-2xl shrink-0 border border-[#E9EDC9]"
                        />
                        <div>
                          <span className="text-[10px] text-[#D4A373] font-bold uppercase tracking-wide font-sans">Hurghada Tour Voucher</span>
                          <h3 className="font-serif font-bold text-base text-[#1B4332] leading-snug mt-0.5">
                            {b.activityTitle}
                          </h3>
                        </div>
                      </div>

                      {/* Excursion parameters */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#FDFCF8] p-3.5 rounded-2xl border border-[#E9EDC9] text-xs">
                        
                        <div>
                          <span className="text-[#A5A58D] block font-medium">Excursion Date</span>
                          <span className="font-bold text-[#2D2926] flex items-center mt-1">
                            <Calendar className="w-3.5 h-3.5 mr-1 text-[#1B4332]" />
                            {b.bookingDate}
                          </span>
                        </div>

                        <div>
                          <span className="text-[#A5A58D] block font-medium">Pickup Time</span>
                          <span className="font-bold text-[#2D2926] flex items-center mt-1">
                            <Clock className="w-3.5 h-3.5 mr-1 text-[#1B4332]" />
                            {b.selectedTime}
                          </span>
                        </div>

                        <div>
                          <span className="text-[#A5A58D] block font-medium">Travelers</span>
                          <span className="font-bold text-[#2D2926] flex items-center mt-1">
                            <Users className="w-3.5 h-3.5 mr-1 text-[#1B4332]" />
                            {b.adultsCount}A {b.childrenCount > 0 ? `+ ${b.childrenCount}K` : ''}
                          </span>
                        </div>

                        <div>
                          <span className="text-[#A5A58D] block font-medium">Payment status</span>
                          <span className={`font-bold block mt-1 ${
                            b.paymentStatus === 'paid_secured' ? 'text-emerald-700' : 'text-[#6B705C]'
                          }`}>
                            {b.paymentStatus === 'paid_secured' ? 'Paid Securely' : 'Pay Cash on Arrival'}
                          </span>
                        </div>

                      </div>

                      {/* Pickup coordination message */}
                      {b.status === 'confirmed' && (
                        <div className="bg-[#FEFAE0]/80 rounded-2xl p-4 border border-[#E9EDC9] flex items-start space-x-3 text-xs text-[#1B4332] leading-relaxed">
                          <CheckCircle2 className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-bold text-[#1B4332] mb-0.5 text-xs">Hotel Pickup Under Dispatch</h4>
                            <span className="text-[#6B705C]">
                              Your transfer vehicle has been mapped to: <strong>{b.hotelPickupName}</strong> {b.hotelRoomNumber ? `(Room: ${b.hotelRoomNumber})` : ''}.
                              A local tour operator will message your mobile number <strong>{b.customerPhone}</strong> on WhatsApp exactly 24 hours prior to department to finalize the shuttle dispatch line.
                            </span>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* QR Code / Barcode visualization column (4 cols) */}
                    <div className="md:col-span-4 bg-[#FDFCF8] rounded-2xl border border-[#E9EDC9] p-4 shrink-0 flex flex-col items-center justify-center text-center">
                      
                      {b.status === 'confirmed' ? (
                        <>
                          {/* Live countdown */}
                          <div className="mb-3 text-[10px] text-[#A5A58D] font-bold uppercase tracking-widest leading-none">
                            Pickup Countdown
                          </div>
                          <div className="font-mono text-xs sm:text-sm font-bold text-[#1B4332] bg-[#E9EDC9] border border-[#1B4332]/20 px-2.5 py-1 rounded-md mb-4 text-center">
                            {countdownText || 'Departing shortly'}
                          </div>

                          {/* Dynamic Barcode Illustration */}
                          <div className="bg-white p-2 rounded-xl border border-[#E9EDC9] shadow-xs flex flex-col items-center">
                            {/* Barcode lines */}
                            <div className="flex space-x-[2px] h-12 w-32 justify-center items-stretch overflow-hidden mb-1">
                              {Array.from({ length: 28 }).map((_, i) => (
                                <div 
                                  key={i} 
                                  className="bg-gray-950" 
                                  style={{ 
                                    width: i % 4 === 0 ? '4px' : i % 3 === 0 ? '1px' : i % 2 === 0 ? '2px' : '3px' 
                                  }}
                                ></div>
                              ))}
                            </div>
                            <span className="text-[9px] font-mono font-bold tracking-widest text-[#6B705C] mt-1 uppercase">
                              {b.bookingReference}
                            </span>
                          </div>

                          <span className="text-[10px] text-[#A5A58D] mt-2 font-medium">Show barcode on phone to your driver</span>
                        </>
                      ) : (
                        <div className="py-8 flex flex-col items-center justify-center text-[#A5A58D]">
                          <Ban className="w-10 h-10 text-[#E9EDC9] mb-2" />
                          <span className="text-xs font-bold font-sans uppercase text-[#A5A58D]">Booking Cancelled</span>
                        </div>
                      )}

                    </div>

                  </div>

                  {/* Settle cash / Refund recap info row */}
                  {b.status === 'confirmed' && b.paymentMethod === 'reserve_now_pay_later' && (
                    <div className="px-6 py-3.5 bg-[#FEFAE0]/40 border-t border-[#E9EDC9] flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-[#1B4332] border-dashed">
                      <span className="flex items-center font-bold mb-1.5 sm:mb-0">
                        <Coins className="w-4 h-4 mr-1.5 text-[#D4A373] shrink-0" />
                        Option Pay Later: Cash Payment on Arrival
                      </span>
                      <span className="font-bold text-[#1B4332]">
                        Please prepare the absolute sum of {formatPrice(b.totalPrice, currency)} to pay the guide
                      </span>
                    </div>
                  )}

                  {/* Settle paid online recap info row */}
                  {b.status === 'confirmed' && b.paymentMethod === 'pay_online_now' && (
                    <div className="px-6 py-3.5 bg-emerald-50/20 border-t border-[#E9EDC9] flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-emerald-900 border-dashed">
                      <span className="flex items-center font-bold mb-1.5 sm:mb-0">
                        <Receipt className="w-4 h-4 mr-1.5 text-emerald-600 shrink-0" />
                        Option Pay Online: Settle Secured
                      </span>
                      <span className="font-bold text-[#1B4332]">
                        Total {formatPrice(b.totalPrice, currency)} fully paid. No other fees are due!
                      </span>
                    </div>
                  )}

                  {/* Actions buttons footer */}
                  <div className="p-4 sm:px-6 bg-[#FDFCF8] border-t border-[#E9EDC9] flex flex-wrap gap-2.5 justify-end">
                    
                    {b.status === 'confirmed' && (
                      <>
                        <button
                          onClick={() => handlePrint(b)}
                          className="px-4 py-2 bg-white hover:bg-[#FEFAE0]/35 text-[#1B4332] border border-[#E9EDC9] rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Print PDF Ticket</span>
                        </button>

                        <button
                          onClick={() => handleCancelClick(b)}
                          className={`px-4 py-2 border rounded-full text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                            cancellable 
                              ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200' 
                              : 'bg-gray-150 text-gray-400 border-gray-200 cursor-not-allowed'
                          }`}
                        >
                          <BadgeX className="w-3.5 h-3.5" />
                          <span>
                            {cancellable ? 'Cancel Tour (Free)' : 'Late Cancellation (Emergency)'}
                          </span>
                        </button>
                      </>
                    )}

                    {b.status === 'cancelled' && (
                      <span className="text-[11px] text-[#A5A58D] font-bold bg-[#FEFAE0]/50 border border-[#E9EDC9] px-3 py-1.5 rounded-full select-none">
                        Excursion closed. No fees incurred.
                      </span>
                    )}

                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Local guide helper contact banner */}
        <div className="mt-12 bg-white rounded-3xl p-6 border border-[#E9EDC9] shadow-md flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <MessageSquareShare className="w-6 h-6 text-[#1B4332] shrink-0" />
            <div>
              <h4 className="font-serif font-bold text-[#1B4332] text-sm">Need help with your pickup?</h4>
              <p className="text-xs text-[#6B705C]">Contact our 24/7 ground coordination team on WhatsApp.</p>
            </div>
          </div>
          <a
            href="https://wa.me/201200000000"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 bg-[#1B4332] hover:bg-[#153427] text-white font-bold rounded-full text-xs flex items-center space-x-1.5 shrink-0"
          >
            <span>Message Local Hurghada Operator</span>
          </a>
        </div>

      </div>
    </div>
  );
}

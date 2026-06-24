import React from 'react';
import { Star, Clock, CheckCircle2, Ticket } from 'lucide-react';
import { Activity } from '../types';
import { formatPrice } from '../utils/currency';

interface ActivityCardProps {
  key?: string;
  activity: Activity;
  currency: 'EUR' | 'USD' | 'GBP' | 'EGP';
  onSelect: (activityId: string) => void;
}

export default function ActivityCard({ activity, currency, onSelect }: ActivityCardProps) {
  const ratingStars = Array.from({ length: 5 }, (_, i) => {
    const full = Math.floor(activity.rating);
    const half = activity.rating % 1 >= 0.5;
    if (i < full) return 'full';
    if (i === full && half) return 'half';
    return 'empty';
  });

  const displayPrice = formatPrice(activity.pricePerPerson, currency);
  const originalDisplayPrice = activity.originalPrice 
    ? formatPrice(activity.originalPrice, currency) 
    : null;

  return (
    <div 
      className="bg-white rounded-2xl border border-[#E9EDC9] hover:border-[#D4A373]/60 hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden h-full cursor-pointer group"
      onClick={() => onSelect(activity.id)}
    >
      {/* Target image with ratio */}
      <div className="relative aspect-video overflow-hidden bg-[#CCD5AE]">
        <img 
          src={activity.image} 
          alt={activity.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Promo badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1">
          {activity.originalPrice && (
            <span className="bg-[#1B4332]/90 backdrop-blur-xs text-white text-[9px] font-bold px-2 py-1 rounded-md shadow-xs tracking-wider uppercase">
              Special Deal
            </span>
          )}
          {activity.rating >= 4.8 && (
            <span className="bg-white/90 backdrop-blur-xs text-[#1B4332] text-[9px] font-bold px-2 py-1 rounded-md shadow-xs tracking-wider uppercase">
              Likely to sell out
            </span>
          )}
        </div>

        {/* Category label */}
        <span className="absolute bottom-3 left-3 bg-[#1B4332]/90 backdrop-blur-xs text-[#FEFAE0] text-[10px] font-bold px-2.5 py-0.5 rounded-md">
          {activity.categoryLabel}
        </span>
      </div>

      {/* Card Content details */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <span className="text-[10px] uppercase font-bold text-[#A5A58D] mb-1">
          Excursion • Hurghada
        </span>

        <h3 className="mt-1 text-sm sm:text-base font-bold text-[#2D2926] leading-tight line-clamp-2 h-12 group-hover:text-[#1B4332] transition-colors">
          {activity.title}
        </h3>

        {/* Rating Breakdown */}
        <div className="flex items-center space-x-1 mt-2 mb-3">
          <div className="flex items-center text-orange-400">
            {ratingStars.map((star, index) => (
              <Star 
                key={index}
                className={`w-3 h-3 fill-current ${
                  star === 'empty' ? 'text-[#E9EDC9] fill-none' : ''
                }`} 
              />
            ))}
          </div>
          <span className="text-xs font-bold text-[#2D2926]">{activity.rating}</span>
          <span className="text-xs text-[#A5A58D]">({activity.reviewCount.toLocaleString()})</span>
        </div>

        {/* Key Features Quicklist */}
        <div className="mt-auto space-y-2 text-xs text-[#6B705C] border-t border-[#E9EDC9]/60 pt-3 flex-1">
          <div className="flex items-center">
            <Clock className="w-3.5 h-3.5 mr-2 text-[#A5A58D] shrink-0" />
            <span>Duration: {activity.duration}</span>
          </div>

          {activity.pickupIncluded && (
            <div className="flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-[#1B4332] shrink-0" />
              <span className="text-[#1B4332] font-semibold">Hotel Pickup Included</span>
            </div>
          )}

          {activity.freeCancellation && (
            <div className="flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-[#1B4332] shrink-0" />
              <span className="text-[#1B4332] font-semibold">Free cancellation</span>
            </div>
          )}

          {activity.reserveNowPayLater && (
            <div className="flex items-center">
              <Ticket className="w-3.5 h-3.5 mr-2 text-[#D4A373] shrink-0" />
              <span className="text-[#1B4332] bg-[#FEFAE0] border border-[#E9EDC9] px-2 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider">
                Book Spot Slot
              </span>
            </div>
          )}
        </div>

        {/* Price alignment */}
        <div className="mt-4 border-t border-[#E9EDC9]/60 pt-3 flex items-end justify-between">
          <div className="text-[10px] text-[#A5A58D] uppercase font-bold">
            From
          </div>
          <div className="text-right">
            {originalDisplayPrice && (
              <span className="text-xs text-[#A5A58D] line-through mr-1.5 font-medium">
                {originalDisplayPrice}
              </span>
            )}
            <span className="text-lg font-bold text-[#1B4332]">
              {displayPrice}
            </span>
            <span className="text-[10px] text-[#6B705C] block -mt-0.5 font-medium">per person</span>
          </div>
        </div>
      </div>
    </div>
  );
}

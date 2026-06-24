export interface Review {
  id: string;
  userName: string;
  userCountry: string;
  rating: number; // 1-5
  date: string;
  comment: string;
  helpfulCount: number;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  category: 'water' | 'desert' | 'diving' | 'daytrips' | 'cruises' | 'transport' | 'sightseeing' | 'spa' | 'speedboat' | 'submarine' | 'stargazing';
  categoryLabel: string;
  duration: string;
  rating: number;
  reviewCount: number;
  pricePerPerson: number;
  priceChild: number;
  originalPrice?: number; // to show discount like "GYG Special Deal"
  highlights: string[];
  whatsIncluded: string[];
  whatsNotIncluded: string[];
  pickupIncluded: boolean;
  pickupInfo: string;
  mobileTicket: boolean;
  freeCancellation: boolean;
  reserveNowPayLater: boolean;
  languages: string[];
  suitableFor: string[];
  hasSubmarineOption?: boolean;
  availableTimes: string[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  activityId: string;
  activityTitle: string;
  activityImage: string;
  bookingDate: string;
  selectedTime: string;
  adultsCount: number;
  childrenCount: number;
  totalPrice: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  hotelPickupName: string;
  hotelRoomNumber?: string;
  pickupTime: string;
  paymentMethod: 'reserve_now_pay_later' | 'pay_online_now';
  paymentStatus: 'pending_on_arrival' | 'paid_secured';
  status: 'confirmed' | 'cancelled';
  bookingReference: string;
  bookedAt: string;
}

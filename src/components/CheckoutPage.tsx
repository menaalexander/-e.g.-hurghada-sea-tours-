import React, { useState } from 'react';
import { 
  ArrowLeft, CreditCard, ShieldCheck, Ticket, Sparkles, Building2, Phone, 
  HelpCircle, MessageSquareShare, DollarSign, Wallet, AlertCircle 
} from 'lucide-react';
import { Activity } from '../types';
import { formatPrice } from '../utils/currency';

interface CheckoutPageProps {
  activity: Activity;
  currency: 'EUR' | 'USD' | 'GBP' | 'EGP';
  bookingDate: string;
  bookingTime: string;
  adultsCount: number;
  childrenCount: number;
  onBack: () => void;
  onCompleteBooking: (bookingData: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    hotelPickupName: string;
    hotelRoomNumber?: string;
    paymentMethod: 'reserve_now_pay_later' | 'pay_online_now';
  }) => void;
}

export default function CheckoutPage({
  activity,
  currency,
  bookingDate,
  bookingTime,
  adultsCount,
  childrenCount,
  onBack,
  onCompleteBooking
}: CheckoutPageProps) {
  // Input states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsAppConsent, setWhatsAppConsent] = useState(true);
  const [hotelName, setHotelName] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'reserve_now_pay_later' | 'pay_online_now'>('reserve_now_pay_later');

  // Credit Card Mocks
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  // Surcharges math
  const isSeaTrip = ['water', 'diving', 'cruises', 'speedboat', 'submarine'].includes(activity.category);
  const adultTotal = adultsCount * activity.pricePerPerson;
  const childTotal = childrenCount * activity.priceChild;
  const totalCost = adultTotal + childTotal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !phone || !hotelName) {
      alert("Please complete all required fields.");
      return;
    }

    if (paymentMethod === 'pay_online_now') {
      if (!cardNumber || cardNumber.length < 16) {
        alert("Please enter a valid credit card number.");
        return;
      }
    }

    onCompleteBooking({
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      customerPhone: phone,
      hotelPickupName: hotelName,
      hotelRoomNumber: roomNumber || undefined,
      paymentMethod
    });
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    // Format card number with spaces (4-4-4-4)
    const formatted = value.match(/.{1,4}/g)?.join(' ') || '';
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      setCardExpiry(`${value.slice(0, 2)}/${value.slice(2)}`);
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 3) setCardCvc(value);
  };

  const formattedTotalCost = formatPrice(totalCost, currency);

  return (
    <div className="bg-[#FDFCF8] min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation title */}
        <div className="mb-6 flex items-center justify-between">
          <button 
            id="checkout-back-to-detail"
            onClick={onBack}
            className="flex items-center space-x-2 text-sm text-[#6B705C] hover:text-[#2D2926] font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4A373]" />
            <span>Return to Excursion Detail</span>
          </button>
          <span className="text-xs text-[#A5A58D] font-mono">Secure API Checkout Panel</span>
        </div>

        {/* main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Input Form (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E9EDC9] p-6 sm:p-8 shadow-sm">
              
              <h2 className="text-xl font-serif font-bold text-[#1B4332] mb-6 flex items-center border-b border-[#E9EDC9]/60 pb-4">
                <Ticket className="w-5 h-5 mr-2 text-[#D4A373]" />
                Provide Traveler Information
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2D2926] uppercase mb-1.5">
                      First Name (Same as passport / voucher) *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2D2926] uppercase mb-1.5">
                      Last / Family Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Smith"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                    />
                  </div>
                </div>

                {/* Email address */}
                <div>
                  <label className="block text-xs font-bold text-[#2D2926] uppercase mb-1.5">
                    Email Address (For mobile confirmation & billing) *
                  </label>
                  <input 
                    type="email" 
                    required
                    placeholder="john.smith@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                  />
                  <span className="text-[10px] text-[#A5A58D] block mt-1">We never share your email address. Spam-free privacy guaranteed.</span>
                </div>

                {/* Phone & Pickup notes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2D2926] uppercase mb-1.5 flex items-center">
                      <Phone className="w-3.5 h-3.5 text-[#A5A58D] mr-1" />
                      Mobile Number (With Country Prefix) *
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +44 7911 123456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2D2926] uppercase mb-1.5 flex items-center">
                      <Building2 className="w-3.5 h-3.5 text-[#A5A58D] mr-1" />
                      Hurghada Resort / Hotel Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Sunrise Royal Makadi Resort"
                      value={hotelName}
                      onChange={(e) => setHotelName(e.target.value)}
                      className="w-full bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                    />
                  </div>
                </div>

                {/* Optional parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#E9EDC9]/60 pb-6">
                  <div className="sm:col-span-2">
                    <label className="flex items-center space-x-2 text-xs text-[#6B705C] bg-[#FEFAE0]/40 px-3 py-2 rounded-xl border border-[#E9EDC9] cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={whatsAppConsent}
                        onChange={(e) => setWhatsAppConsent(e.target.checked)}
                        className="rounded-xs border-[#E9EDC9] text-[#1B4332] focus:ring-[#1B4332]/20 w-4 h-4 cursor-pointer"
                      />
                      <MessageSquareShare className="w-4 h-4 text-[#1B4332] shrink-0" />
                      <span>Yes, register this number for instant hotel pick-up status updates on <strong>WhatsApp</strong> 24 hours before tour. (Highly recommended!)</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#2D2926] uppercase mb-1.5">
                      Hotel Room Number (Optional)
                    </label>
                    <input 
                      type="text" 
                      placeholder="Leave blank if unknown"
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      className="w-full bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl px-3 py-2 text-sm text-[#2D2926] outline-hidden focus:border-[#1B4332] focus:bg-white focus:ring-1 focus:ring-[#1B4332]/10"
                    />
                  </div>
                  <div className="flex items-center">
                    <span className="text-[10px] text-[#A5A58D] leading-tight block">
                      You can message us your room number once you check in. We require it so we can easily request hotel reception paging if needed.
                    </span>
                  </div>
                </div>

                {/* GetYourGuide Styled Payment selector */}
                <div>
                  <h3 className="text-sm font-serif font-bold text-[#1B4332] uppercase tracking-tight mb-3 flex items-center">
                    <Wallet className="w-4 h-4 mr-1.5 text-[#D4A373]" />
                    How would you like to secure your reservation?
                  </h3>

                  <div className="space-y-3">
                    
                    {/* Plan A: Reserve now, pay later */}
                    <label className={`border rounded-2xl p-4 flex items-start space-x-3 cursor-pointer transition-all ${
                      paymentMethod === 'reserve_now_pay_later' 
                        ? 'border-[#1B4332] bg-[#FEFAE0]/50 shadow-sm' 
                        : 'border-[#E9EDC9] bg-white hover:bg-[#FEFAE0]/20'
                    }`}>
                      <input 
                        type="radio" 
                        name="payment_strategy"
                        value="reserve_now_pay_later"
                        checked={paymentMethod === 'reserve_now_pay_later'}
                        onChange={() => setPaymentMethod('reserve_now_pay_later')}
                        className="mt-1 border-[#E9EDC9] text-[#1B4332] focus:ring-[#1B4332]"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-0.5">
                          <span className="text-sm font-bold text-[#2D2926] leading-none">Reserve Spot Today • Pay in Cash/Online Later</span>
                          <span className="bg-[#1B4332] text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-md">
                            Best Deal
                          </span>
                        </div>
                        <p className="text-xs text-[#6B705C] leading-relaxed">
                          Locks in your slot with <strong className="text-[#2D2926]">€0.00</strong> charged today. Enjoy total flexibility. Pay the local coordinator in Cash (EUR, USD, GBP, or EGP) at your hotel pickup lobby, or complete online payment 72h before excursion.
                        </p>
                        
                        {paymentMethod === 'reserve_now_pay_later' && (
                          <div className="mt-3 bg-white text-[#1B4332] text-xs py-2 px-3 border border-[#E9EDC9] rounded-lg flex items-center shadow-2xs">
                            <ShieldCheck className="w-4 h-4 mr-1.5 text-[#1B4332] shrink-0" />
                            <span>Confirming now secures your slot instantly. Cancellation is free up to 24 hours prior.</span>
                          </div>
                        )}
                      </div>
                    </label>

                    {/* Plan B: Pay online prepaid */}
                    <label className={`border rounded-2xl p-4 flex items-start space-x-3 cursor-pointer transition-all ${
                      paymentMethod === 'pay_online_now' 
                        ? 'border-[#1B4332] bg-[#FEFAE0]/50 shadow-sm' 
                        : 'border-[#E9EDC9] bg-white hover:bg-[#FEFAE0]/20'
                    }`}>
                      <input 
                        type="radio" 
                        name="payment_strategy"
                        value="pay_online_now"
                        checked={paymentMethod === 'pay_online_now'}
                        onChange={() => setPaymentMethod('pay_online_now')}
                        className="mt-1 border-[#E9EDC9] text-[#1B4332] focus:ring-[#1B4332]"
                      />
                      <div className="flex-1">
                        <span className="text-sm font-bold text-[#2D2926] block leading-none mb-1">Prepay Online Securely Now</span>
                        <p className="text-xs text-[#6B705C] leading-relaxed">
                          Settle your balance now using an encrypted, secure gateway. Full refunds are still credited instantly if you cancel up to 24 hours prior to departure.
                        </p>

                        {/* Expandable card mockup form */}
                        {paymentMethod === 'pay_online_now' && (
                          <div className="mt-4 bg-[#FDFCF8] border border-[#E9EDC9] rounded-xl p-4 space-y-3.5 antialiased">
                            <div className="flex items-center justify-between text-xs text-[#6B705C] border-b border-[#E9EDC9]/60 pb-2 mb-2">
                              <span className="flex items-center">
                                <CreditCard className="w-3.5 h-3.5 text-[#A5A58D] mr-1" />
                                Interactive Credit Card Vault
                              </span>
                              <div className="flex gap-1.5">
                                <span className="bg-white px-1.5 py-0.5 border border-[#E9EDC9] rounded-xs text-[8px] tracking-wide font-black uppercase text-[#6B705C]">Visa</span>
                                <span className="bg-white px-1.5 py-0.5 border border-[#E9EDC9] rounded-xs text-[8px] tracking-wide font-black uppercase text-[#6B705C]">MC</span>
                                <span className="bg-white px-1.5 py-0.5 border border-[#E9EDC9] rounded-xs text-[8px] tracking-wide font-black uppercase text-[#6B705C]">AMEX</span>
                              </div>
                            </div>

                            {/* Card numbers */}
                            <div>
                              <label className="block text-[10px] font-bold text-[#A5A58D] uppercase mb-1">Card Number *</label>
                              <input 
                                type="text"
                                required={paymentMethod === 'pay_online_now'}
                                placeholder="4111 2222 3333 4444"
                                value={cardNumber}
                                onChange={handleCardNumberChange}
                                className="w-full bg-white border border-[#E9EDC9] rounded-xl px-2.5 py-1.5 text-xs text-[#2D2926] outline-hidden focus:border-[#1B4332] font-mono"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[10px] font-bold text-[#A5A58D] uppercase mb-1">Expiry Date *</label>
                                <input 
                                  type="text"
                                  required={paymentMethod === 'pay_online_now'}
                                  placeholder="MM/YY"
                                  value={cardExpiry}
                                  onChange={handleExpiryChange}
                                  className="w-full bg-white border border-[#E9EDC9] rounded-xl px-2.5 py-1.5 text-xs text-[#2D2926] outline-hidden focus:border-[#1B4332] font-mono text-center"
                                />
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-[#A5A58D] uppercase mb-1">CVC / CVV *</label>
                                <input 
                                  type="password"
                                  required={paymentMethod === 'pay_online_now'}
                                  placeholder="•••"
                                  value={cardCvc}
                                  onChange={handleCvcChange}
                                  className="w-full bg-white border border-[#E9EDC9] rounded-xl px-2.5 py-1.5 text-xs text-[#2D2926] outline-hidden focus:border-[#1B4332] font-mono text-center"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </label>

                  </div>
                </div>

                {/* Sizing confirmation */}
                <button
                  type="submit"
                  id="submit-payment-checkout"
                  className="w-full bg-[#D4A373] hover:bg-[#c29162] text-white font-bold text-sm px-6 py-4 rounded-full shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-98"
                >
                  <ShieldCheck className="w-4.5 h-4.5 stroke-[2.5px]" />
                  <span>
                    {paymentMethod === 'reserve_now_pay_later' 
                      ? `Complete Reservation (€0.00 due today)` 
                      : `Prepay ${formattedTotalCost} & Finalize`}
                  </span>
                </button>

                <p className="text-[10px] text-[#A5A58D] font-medium text-center leading-normal">
                  By completing booking, you agree to our terms. Excursions operate directly with standard certified local Hurghada captains and safari masters. GetYourGuide formatting policies apply.
                </p>

              </form>

            </div>
          </div>

          {/* Right: Summary panel (5 cols) */}
          <div className="lg:col-span-5 h-fit lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-[#E9EDC9] shadow-lg overflow-hidden p-6 space-y-5">
              
              <h3 className="text-sm font-serif font-bold text-[#1B4332] uppercase tracking-wider border-b border-[#E9EDC9]/60 pb-3">
                Excursion Basket Summary
              </h3>

              {/* Basket line item */}
              <div className="flex space-x-3.5 pb-4 border-b border-[#E9EDC9]/40">
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 object-cover rounded-xl shrink-0"
                />
                <div>
                  <span className="text-[10px] tracking-wide text-[#A5A58D] font-bold uppercase block">{activity.categoryLabel}</span>
                  <h4 className="text-xs font-bold text-[#2D2926] leading-tight line-clamp-2 mt-0.5">
                    {activity.title}
                  </h4>
                </div>
              </div>

              {/* Schedule detail recap */}
              <div className="space-y-2.5 text-xs text-[#6B705C] border-b border-[#E9EDC9]/45 pb-4">
                <div className="flex justify-between">
                  <span className="text-[#A5A58D]">Date:</span>
                  <span className="font-bold text-[#2D2926]">{bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A5A58D]">Departure time:</span>
                  <span className="font-bold text-[#2D2926]">{bookingTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A5A58D]">Tour duration:</span>
                  <span className="font-bold text-[#2D2926]">{activity.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A5A58D]">Total travelers:</span>
                  <span className="font-bold text-[#2D2926]">
                    {adultsCount} Adult{adultsCount > 1 ? 's' : ''} 
                    {childrenCount > 0 ? ` + ${childrenCount} Child${childrenCount > 1 ? 'ren' : ''}` : ''}
                  </span>
                </div>
              </div>

              {/* Secure guarantee text */}
              <div className="bg-[#FEFAE0]/85 rounded-xl p-3 flex items-start space-x-2 text-xs text-[#1B4332] leading-tight border border-[#E9EDC9] shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-[#1B4332] shrink-0" />
                <div>
                  <h5 className="font-bold text-[#1B4332] mb-0.5">Free Cancellation Enabled</h5>
                  <span className="text-xs text-[#6B705C]">You can cancel this booking in two clicks at any time up to 24 hours prior to {bookingDate} and receive an absolute full refund.</span>
                </div>
              </div>

              {/* Cost break down */}
              <div className="bg-[#FEFAE0]/40 border border-[#E9EDC9] rounded-2xl p-4 space-y-2 text-xs text-[#6B705C]">
                <div className="flex justify-between">
                  <span>Adults subtotal:</span>
                  <span className="font-medium text-[#2D2926]">{formatPrice(adultTotal, currency)}</span>
                </div>
                {childrenCount > 0 && (
                  <div className="flex justify-between">
                    <span>Children subtotal:</span>
                    <span className="font-medium text-[#2D2926]">{formatPrice(childTotal, currency)}</span>
                  </div>
                )}
                
                <div className="flex justify-between border-t border-[#E9EDC9] pt-2 text-[#2D2926]">
                  <span className="font-bold text-[#1B4332]">Grand Excursion Total:</span>
                  <span className="font-bold text-sm text-[#1B4332]">{formattedTotalCost}</span>
                </div>

                <div className="flex justify-between border-t border-dashed border-[#E9EDC9] pt-2 text-[10px] font-semibold text-[#A5A58D]">
                  <span>Due now today:</span>
                  <span className="text-[#1B4332] font-bold text-xs">
                    {paymentMethod === 'reserve_now_pay_later' ? '€0.00 / FREE' : formattedTotalCost}
                  </span>
                </div>

                {isSeaTrip && (
                  <div className="text-[11px] text-[#855B32] border-t border-[#E9EDC9] pt-2 mt-2 flex items-start gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-[#D4A373] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">National Park Tax:</span> There is an additional €5 tax per person payable in cash on the day of the sea trip.
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

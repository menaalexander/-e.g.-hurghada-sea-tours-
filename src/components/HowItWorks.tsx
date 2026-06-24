import React from 'react';
import { CalendarCheck2, ShieldCheck, Clock, CheckCircle2, AlertCircle, Smartphone, HelpCircle, PhoneCall } from 'lucide-react';

export default function HowItWorks() {
  const faqList = [
    {
      q: "How does 'Reserve Now & Pay Later' work?",
      a: "Keep your travel plans flexible: book your spot today and pay nothing now. Your reservation is immediately secured. You can complete payment online at any time up to 72 hours before your activity begins, or select 'Pay Cash to Guide' to settle the costs in cash (EUR, USD, GBP, or EGP) at your hotel pickup lobby. No immediate deposit or credit card holds are required!"
    },
    {
      q: "Is there a penalty if I cancel my tour?",
      a: "Absolutely not. In alignment with GetYourGuide policies, we offer 100% Free Cancellation on all Hurghada excursions up to 24 hours in advance of your scheduled start time. You will receive a full refund instantly, with no questions asked."
    },
    {
      q: "How do you coordinate my hotel pick-up?",
      a: "When booking, you simply provide your Hurghada hotel name. 24 hours before your excursion, our operations desk will assign an exact pickup time based on your resort location and send a direct confirmation message to your WhatsApp number or Email. You only have to wait at your resort main lobby or gate at the designated time."
    },
    {
      q: "Can I book if I am staying in El Gouna or Soma Bay?",
      a: "Yes! We pick up from all regions including Makadi Bay, Sahl Hasheesh, El Gouna, Soma Bay, and Safaga. Since these resort zones are located 20-40km away from central Hurghada, a small transfer surcharge (usually €5 to €10 per person) is collected on-board by your driver."
    },
    {
      q: "Do I need to print the ticket?",
      a: "No printing required. All vouchers issued are 100% mobile-friendly. Simply show the PDF or standard screen ticket with our unique booking QR code on your phone to your guide during pickup."
    }
  ];

  return (
    <div className="bg-[#FDFCF8] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Banner Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-serif font-bold text-[#1B4332] sm:text-4xl tracking-tight">
            The Hurghada Reservation Guarantee
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#6B705C] max-w-xl mx-auto leading-relaxed">
            Book with pure confidence. Explore how we maintain standard GetYourGuide-level protection and flexibility for every tourist trip.
          </p>
        </div>

        {/* 3 Core Pillars of GYG */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-2xl border border-[#E9EDC9] shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#FEFAE0] text-[#1B4332] border border-[#E9EDC9] flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#2D2926] mb-2">Free Cancellation</h3>
            <p className="text-xs sm:text-sm text-[#6B705C] leading-relaxed">
              Plans change? No worries. Cancel your booking up to 24 hours in advance of your start date and get an absolute full refund, zero booking fees charged.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E9EDC9] shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#FEFAE0] text-[#D4A373] border border-[#E9EDC9] flex items-center justify-center mb-4">
              <CalendarCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#2D2926] mb-2">Reserve Now, Pay Later</h3>
            <p className="text-xs sm:text-sm text-[#6B705C] leading-relaxed">
              Lock in your spots today for Hurghada’s most popular boat tours or desert safaris and pay nothing today. Settle whenever you are ready before the trip!
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#E9EDC9] shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#FEFAE0] text-[#1B4332] border border-[#E9EDC9] flex items-center justify-center mb-4">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#2D2926] mb-2">Mobile Vouchers Only</h3>
            <p className="text-xs sm:text-sm text-[#6B705C] leading-relaxed">
              Forget printers or paper tickets. Show your digital reservation barcode directly to your driver when climbing inside the safari jeep or boat transfer coach.
            </p>
          </div>
        </div>

        {/* The 4-Step Reservation Journey */}
        <div className="bg-[#FEFAE0] rounded-3xl p-6 sm:p-8 border border-[#E9EDC9] shadow-sm mb-16">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1B4332] mb-8 flex items-center">
            <ShieldCheck className="w-6 h-6 mr-2 text-[#D4A373]" />
            Your Ticket Journey: Step-by-Step
          </h2>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-5 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#CCD5AE]">
            {/* Step 1 */}
            <div className="relative pl-12 flex space-x-4">
              <div className="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-[#D4A373] ring-4 ring-white flex items-center justify-center"></div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[#D4A373] border border-[#E9EDC9] text-[10px] font-bold uppercase tracking-wider mb-1">
                  Step 1
                </span>
                <h4 className="text-base font-bold text-[#2D2926] mb-1">Select and Reserve Free</h4>
                <p className="text-sm text-[#6B705C] leading-relaxed">
                  Browse Hurghada’s top-voted trips, select your date, select adults/children counts, and key in your hotel name. Choose "Reserve Now & Pay Later" on checkout.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative pl-12 flex space-x-4">
              <div className="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-[#D4A373] ring-4 ring-white flex items-center justify-center"></div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[#D4A373] border border-[#E9EDC9] text-[10px] font-bold uppercase tracking-wider mb-1">
                  Step 2
                </span>
                <h4 className="text-base font-bold text-[#2D2926] mb-1">Receive Instant Mobile Ticket</h4>
                <p className="text-sm text-[#6B705C] leading-relaxed">
                  The system generates your personal booking ID (such as <code>GYG-HRG-4532</code>) and barcode immediately. Go to the "My Bookings" tab at any time to monitor your confirmation live.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative pl-12 flex space-x-4">
              <div className="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-[#D4A373] ring-4 ring-white flex items-center justify-center"></div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[#D4A373] border border-[#E9EDC9] text-[10px] font-bold uppercase tracking-wider mb-1">
                  Step 3
                </span>
                <h4 className="text-base font-bold text-[#2D2926] mb-1">Active WhatsApp Coordination</h4>
                <p className="text-sm text-[#6B705C] leading-relaxed">
                  Exactly 24 hours prior to departure, our Cairo/Hurghada ground operations desk reviews log entries, coordinates the drivers, and alerts you via WhatsApp to align your precise hotel pickup timing down to the minute.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative pl-12 flex space-x-4">
              <div className="absolute left-3.5 top-1.5 w-3.5 h-3.5 rounded-full bg-[#1B4332] ring-4 ring-white flex items-center justify-center"></div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-[#1B4332] border border-[#E9EDC9] text-[10px] font-bold uppercase tracking-wider mb-1">
                  Step 4
                </span>
                <h4 className="text-base font-bold text-[#2D2926] mb-1">Enjoy the Excursion & Settle Cost</h4>
                <p className="text-sm text-[#6B705C] leading-relaxed">
                  Hop into the transfer vehicle, present your digital boarding pass, and pay the tour coordinator directly in your preferred currency when boarding, or complete secure checkout online beforehand.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl p-8 border border-[#E9EDC9] shadow-sm">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1B4332] mb-6 flex items-center">
            <HelpCircle className="w-6 h-6 mr-2 text-[#D4A373]" />
            Frequently Asked Reservation Questions
          </h2>
          <div className="divide-y divide-[#E9EDC9]/60">
            {faqList.map((faq, i) => (
              <div key={i} className="py-5 first:pt-0 last:pb-0">
                <dt className="text-base font-bold text-[#2D2926] mb-2 font-serif">
                  {faq.q}
                </dt>
                <dd className="text-sm text-[#6B705C] leading-relaxed">
                  {faq.a}
                </dd>
              </div>
            ))}
          </div>
        </div>

        {/* Help footer */}
        <div className="mt-8 bg-[#FEFAE0] border border-[#E9EDC9] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-3 mb-4 sm:mb-0">
            <PhoneCall className="w-5 h-5 text-[#D4A373] shrink-0" />
            <div>
              <h4 className="font-bold text-[#1B4332] text-sm">Need help or private group rates?</h4>
              <p className="text-xs text-[#6B705C]">Get in touch directly with our local expert representatives on WhatsApp 24/7.</p>
            </div>
          </div>
          <a
            href="https://wa.me/201200000000"
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 bg-[#D4A373] hover:bg-[#c29162] text-white rounded-full text-xs font-bold shadow-sm transition-all text-center shrink-0"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Copy, Check, ExternalLink } from 'lucide-react';
import { RESTAURANT_DETAILS } from '../data';

interface ContactMapProps {
  theme: 'light' | 'dark';
}

export default function ContactMap({ theme }: ContactMapProps) {
  const [copied, setCopied] = useState(false);
  const isLight = theme === 'light';

  // Quick action to copy restaurant address to clipboard
  const handleCopyAddress = () => {
    navigator.clipboard.writeText(RESTAURANT_DETAILS.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className={`py-24 relative theme-transition ${
      isLight ? 'bg-white' : 'bg-neutral-950'
    }`}>
      <div className={`absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-[130px] pointer-events-none theme-transition ${
        isLight ? 'bg-amber-400/5' : 'bg-amber-500/5'
      }`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-mono tracking-widest uppercase block mb-3 font-semibold ${
            isLight ? 'text-amber-700' : 'text-amber-500'
          }`}>Get In Touch</span>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight theme-transition ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>Visit Us or Order Now</h2>
          <p className={`mt-4 leading-relaxed font-light theme-transition ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            Craving tasty biryani? Drop by our comfortable family diner in Jagdishpur, order online directly, or give us a call around the clock!
          </p>
        </div>

        {/* Contact info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="contact-info-grid">
          
          {/* Left Column: Quick Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* 1. Address block */}
            <div className={`p-6 border rounded-2xl shadow-md flex flex-col justify-between flex-1 theme-transition lg:min-h-[180px] ${
              isLight
                ? 'bg-neutral-50/60 border-neutral-200/90 shadow-neutral-100'
                : 'bg-neutral-900 border-neutral-850 shadow-black/40'
            }`}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center theme-transition ${
                    isLight ? 'bg-amber-100 text-amber-850' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                  }`}>
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className={`font-sans text-base font-extrabold tracking-tight theme-transition ${
                    isLight ? 'text-neutral-900' : 'text-white'
                  }`}>Our Location</h3>
                </div>
                <p className={`text-sm leading-relaxed mb-4 theme-transition ${
                  isLight ? 'text-neutral-700' : 'text-neutral-300'
                }`}>
                  {RESTAURANT_DETAILS.address}
                </p>
              </div>

              {/* Copy Address details button */}
              <button
                id="contact-copy-address-btn"
                onClick={handleCopyAddress}
                className={`self-start py-2 px-3.5 border rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer focus:outline-none theme-transition ${
                  isLight
                    ? 'bg-white border-neutral-250 hover:border-amber-500 hover:text-amber-700 text-neutral-600'
                    : 'border-neutral-800 hover:border-amber-500/30 text-neutral-400 hover:text-amber-400'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-green-600 font-extrabold">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Full Address</span>
                  </>
                )}
              </button>
            </div>

            {/* 2. Direct Channels (Phone & WhatsApp) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone card */}
              <a
                id="contact-phone-card"
                href="tel:+919517989714"
                className={`p-5 border rounded-2xl hover:scale-102 transition-all flex flex-col justify-between group h-full theme-transition ${
                  isLight
                    ? 'bg-neutral-50/60 border-neutral-200/90 shadow-sm shadow-neutral-100 hover:border-amber-500/50'
                    : 'bg-neutral-900 border-neutral-850 hover:border-amber-500/30'
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 transition-all theme-transition ${
                  isLight ? 'bg-amber-100 text-amber-850 group-hover:bg-amber-200' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover:bg-amber-500/20'
                }`}>
                  <Phone className="w-4 h-4 animate-pulse" />
                </div>
                <div>
                  <span className={`block text-[10px] uppercase font-mono tracking-wider ${isLight ? 'text-neutral-500' : 'text-neutral-450'}`}>Call Us 24/7</span>
                  <span className={`block font-sans text-sm font-bold mt-1 transition-colors ${
                    isLight ? 'text-neutral-900 group-hover:text-amber-705' : 'text-white group-hover:text-amber-400'
                  }`}>
                    {RESTAURANT_DETAILS.phone}
                  </span>
                </div>
              </a>

              {/* WhatsApp card */}
              <a
                id="contact-whatsapp-card"
                href={`https://wa.me/91${RESTAURANT_DETAILS.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-5 border rounded-2xl hover:scale-102 transition-all flex flex-col justify-between group h-full theme-transition ${
                  isLight
                    ? 'bg-neutral-50/60 border-neutral-200/90 shadow-sm shadow-neutral-100 hover:border-green-500'
                    : 'bg-neutral-900 border-neutral-850 hover:border-green-500/30'
                }`}
              >
                <div className="w-9 h-9 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center justify-center text-green-500 mb-4 group-hover:bg-green-500/20 transition-all">
                  <MessageSquare className="w-4 h-4 fill-green-500/5" />
                </div>
                <div>
                  <span className={`block text-[10px] uppercase font-mono tracking-wider ${isLight ? 'text-neutral-500' : 'text-neutral-450'}`}>Chat &amp; Order</span>
                  <span className={`block font-sans text-sm font-bold mt-1 transition-colors ${
                    isLight ? 'text-neutral-900 group-hover:text-green-600' : 'text-white group-hover:text-green-400'
                  }`}>
                    Chat on WhatsApp
                  </span>
                </div>
              </a>

            </div>

            {/* 3. Operational Timings */}
            <div className={`p-5 border rounded-2xl flex items-center gap-4 theme-transition ${
              isLight
                ? 'bg-neutral-50/60 border-neutral-200/90 shadow-sm shadow-neutral-100'
                : 'bg-neutral-900 border-neutral-850'
            }`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 theme-transition ${
                isLight ? 'bg-amber-100 text-amber-850' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
              }`}>
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <span className={`block text-[10px] uppercase font-mono tracking-wider ${isLight ? 'text-neutral-500' : 'text-neutral-450'}`}>Working Hours</span>
                <span className={`block font-sans text-sm font-bold mt-0.5 ${isLight ? 'text-neutral-900' : 'text-white'}`}>
                  {RESTAURANT_DETAILS.hours}
                </span>
                <span className={`block text-xs font-light ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>
                  Dine-In, Takeaway &amp; Deliveries never stop!
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Location Map Frame */}
          <div className="lg:col-span-7 flex flex-col h-[400px] lg:h-auto">
            <div className={`w-full h-full rounded-2xl overflow-hidden border relative theme-transition ${
              isLight
                ? 'border-neutral-200/95 bg-neutral-100 shadow-md shadow-neutral-150'
                : 'border-neutral-850 bg-neutral-900 shadow-xl shadow-black/80'
            }`}>
              <iframe
                id="google-maps-frame"
                src={RESTAURANT_DETAILS.googleMapEmbed}
                className={`w-full h-full border-0 transition-all duration-500 ${
                  isLight ? 'opacity-95' : 'grayscale saturate-50 opacity-80'
                }`}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${RESTAURANT_DETAILS.name} Embedded Location map`}
              />
              
              {/* Overlaid Map Badge for aesthetics */}
              <div className={`absolute bottom-4 left-4 right-4 border p-3 rounded-xl backdrop-blur-sm shadow-md flex items-center justify-between gap-2 theme-transition ${
                isLight
                  ? 'bg-white/95 border-neutral-200 shadow-neutral-150'
                  : 'bg-neutral-950/90 border-neutral-800'
              }`}>
                <div>
                  <span className={`block text-xs font-sans font-bold leading-none ${isLight ? 'text-neutral-950' : 'text-white'}`}>Raj Complex</span>
                  <span className={`block text-[9px] font-mono mt-1 ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>Pachpakadiya Rd, Jagdishpur, Bihar</span>
                </div>
                <a
                  id="google-maps-external-link"
                  href="https://maps.app.goo.gl/9yGvj2gQdGvG3q7G8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 px-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-[10px] font-sans font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

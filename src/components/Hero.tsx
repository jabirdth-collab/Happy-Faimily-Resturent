/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onViewMenuClick: () => void;
  onWhatsAppOrderClick: () => void;
  theme: 'light' | 'dark';
}

export default function Hero({ onViewMenuClick, onWhatsAppOrderClick, theme }: HeroProps) {
  const isLight = theme === 'light';

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden pt-20 theme-transition ${
        isLight ? 'bg-stone-50' : 'bg-neutral-950'
      }`}
    >
      {/* Background Graphic Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&auto=format&fit=crop&q=80"
          alt="Gourmet Food Table"
          className={`w-full h-full object-cover object-center scale-105 filter saturate-100 transition-opacity duration-500 ${
            isLight ? 'opacity-[0.16] brightness-105' : 'opacity-[0.28] brightness-[0.4]'
          }`}
          loading="eager"
        />
        <div className={`absolute inset-0 theme-transition ${
          isLight
            ? 'bg-gradient-to-t from-stone-50 via-stone-50/80 to-stone-50/70'
            : 'bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/80'
        }`} />
        <div className={`absolute top-1/2 left-1/4 w-96 h-96 rounded-full blur-[120px] theme-transition ${
          isLight ? 'bg-amber-400/10' : 'bg-amber-500/10'
        }`} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-400/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
        {/* Rating Badge */}
        <motion.div
          id="hero-badge"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 theme-transition ${
            isLight
              ? 'bg-white/90 border-amber-500/30 text-amber-800 shadow-md shadow-neutral-200'
              : 'bg-neutral-900/90 border-amber-500/30 text-amber-400 shadow-lg shadow-black/80'
          }`}
        >
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span>4.9 Star Rated Family Diner in Jagdishpur</span>
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-1" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`font-display text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none mb-6 theme-transition ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}
        >
          Welcome to <br />
          <span className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 bg-clip-text text-transparent drop-shadow-sm font-extrabold pb-2 inline-block">
            Happy Family Restaurant
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          id="hero-subheading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed font-light theme-transition ${
            isLight ? 'text-neutral-700' : 'text-neutral-300'
          }`}
        >
          Delicious Food, Fast Service &amp; Family Atmosphere. <br className="hidden sm:inline" />
          Indulge in authentic handis, Chinese sizzlers, loaded pizzas, and flavorful hot soups.
        </motion.p>

        {/* Features Row */}
        <motion.div
          id="hero-services-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12"
        >
          {[
            { label: 'Open 24 Hours', desc: 'Delicious food anytime' },
            { label: 'Family Atmosphere', desc: 'Warm cozy seating' },
            { label: 'Fast Table Service', desc: 'Served sizzling hot' },
            { label: 'WhatsApp Delivery', desc: 'Convenient home delivery' },
          ].map((feat, idx) => (
            <div
              key={idx}
              className={`p-3.5 border rounded-xl hover:scale-105 transition-all text-center backdrop-blur-sm theme-transition ${
                isLight
                  ? 'bg-white/80 border-neutral-200/90 text-neutral-800 shadow-sm hover:border-amber-500/20 shadow-neutral-100'
                  : 'bg-neutral-900/60 border-neutral-800/80 text-white hover:border-amber-500/20'
              }`}
            >
              <span className={`block font-sans text-sm font-bold ${isLight ? 'text-amber-700' : 'text-amber-400'}`}>{feat.label}</span>
              <span className={`block text-[11px] font-mono mt-1 ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>{feat.desc}</span>
            </div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          id="hero-actions"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          {/* View Menu */}
          <button
            id="hero-view-menu-btn"
            onClick={onViewMenuClick}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 group text-base focus:outline-none"
          >
            <span>View Digital Menu</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Contact on WhatsApp */}
          <button
            id="hero-whatsapp-btn"
            onClick={onWhatsAppOrderClick}
            className={`w-full sm:w-auto px-8 py-4 border rounded-xl active:scale-[0.98] transition-all duration-150 cursor-pointer flex items-center justify-center gap-2 text-base focus:outline-none theme-transition ${
              isLight
                ? 'bg-neutral-100 border-neutral-300 text-neutral-800 hover:bg-white hover:border-green-500/60 hover:text-green-600 shadow-sm'
                : 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-green-500/55 text-white hover:text-green-400'
            }`}
          >
            <MessageCircle className="w-5 h-5 text-green-500 fill-green-500/10" />
            <span>Order on WhatsApp</span>
          </button>
        </motion.div>
      </div>

      {/* Elegant Bottom Curve Divider */}
      <div className={`absolute bottom-0 left-0 right-0 h-16 pointer-events-none theme-transition ${
        isLight
          ? 'bg-gradient-to-t from-stone-50 to-transparent'
          : 'bg-gradient-to-t from-neutral-950 to-transparent'
      }`} />
    </section>
  );
}

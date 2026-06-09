/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UtensilsCrossed, Facebook, Twitter, Instagram, ArrowUp, Heart } from 'lucide-react';
import { RESTAURANT_DETAILS } from '../data';

interface FooterProps {
  scrollToSection: (id: string) => void;
  theme: 'light' | 'dark';
}

export default function Footer({ scrollToSection, theme }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const isLight = theme === 'light';

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className={`pt-16 pb-8 relative overflow-hidden theme-transition ${
      isLight ? 'bg-neutral-50 border-t border-neutral-200/90' : 'bg-neutral-950 border-t border-neutral-900'
    }`}>
      <div className={`absolute top-0 left-1/4 w-80 h-80 rounded-full blur-[140px] pointer-events-none theme-transition ${
        isLight ? 'bg-amber-400/5' : 'bg-amber-500/5'
      }`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer columns */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b text-center sm:text-left theme-transition ${
          isLight ? 'border-neutral-200' : 'border-neutral-900'
        }`}>
          
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center sm:items-start space-y-4">
            <button
              id="footer-brand-logo-btn"
              onClick={handleScrollToTop}
              className="flex items-center gap-2 text-left cursor-pointer focus:outline-none"
            >
              <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/30">
                <UtensilsCrossed className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <span className={`block font-sans text-lg font-bold tracking-tight theme-transition ${
                  isLight ? 'text-neutral-900' : 'text-white'
                }`}>
                  Happy Family
                </span>
                <span className="block text-[9px] font-mono tracking-widest text-amber-500 uppercase font-semibold">
                  Restaurant
                </span>
              </div>
            </button>
            <p className={`font-sans text-xs font-light leading-relaxed max-w-sm ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              Authentic multi-cuisine diner in Jagdishpur, Bihar. Providing fresh, hygienic, and highly affordable meals 24 hours a day. Gather with your family in absolute comfort.
            </p>
            
            {/* Social media links */}
            <div className="flex items-center justify-center sm:justify-start gap-3 pt-2" id="footer-social-media-links">
              {[
                { icon: Facebook, label: 'Facebook', url: 'https://facebook.com' },
                { icon: Instagram, label: 'Instagram', url: 'https://instagram.com' },
                { icon: Twitter, label: 'Twitter', url: 'https://twitter.com' },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    id={`footer-social-link-${idx}`}
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-8.5 h-8.5 rounded-full border flex items-center justify-center transition-all duration-200 theme-transition ${
                      isLight
                        ? 'bg-white border-neutral-200 text-neutral-600 hover:border-amber-500 hover:bg-amber-50/50 hover:text-amber-700'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-amber-500 hover:bg-amber-500/10 hover:text-white'
                    }`}
                    aria-label={`Visit our ${social.label}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (2.5 cols) */}
          <div className="lg:col-span-2.5 space-y-3.5">
            <h4 className={`font-sans text-sm font-bold tracking-wide uppercase theme-transition ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>Quick Nav</h4>
            <div className="flex flex-col space-y-2.5 items-center sm:items-start">
              {[
                { name: 'Home Landing', target: 'home' },
                { name: 'About History', target: 'about' },
                { name: 'Delicacies Showcase', target: 'gallery' },
                { name: 'Customer Reviews', target: 'reviews' },
                { name: 'Contact Address', target: 'contact' },
              ].map((item) => (
                <button
                  id={`footer-quick-link-${item.target}`}
                  key={item.target}
                  onClick={() => scrollToSection(item.target)}
                  className={`text-left font-sans text-xs transition-colors cursor-pointer focus:outline-none hover:underline ${
                    isLight ? 'text-neutral-600 hover:text-amber-700' : 'text-neutral-400 hover:text-amber-400'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Menu Categories (2.5 cols) */}
          <div className="lg:col-span-2.5 space-y-3.5">
            <h4 className={`font-sans text-sm font-bold tracking-wide uppercase theme-transition ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>Popular Menu</h4>
            <div className="flex flex-col space-y-2.5 items-center sm:items-start">
              {[
                { name: 'Aromatic Biryani', target: 'menu' },
                { name: 'Chinese Noodles & Fries', target: 'menu' },
                { name: 'Gourmet Pizzas', target: 'menu' },
                { name: 'Satisfying Burgers', target: 'menu' },
                { name: 'Warm Soup Stocks', target: 'menu' },
              ].map((item, idx) => (
                <button
                  id={`footer-menu-link-${idx}`}
                  key={idx}
                  onClick={() => scrollToSection(item.target)}
                  className={`text-left font-sans text-xs transition-colors cursor-pointer focus:outline-none hover:underline ${
                    isLight ? 'text-neutral-600 hover:text-amber-700' : 'text-neutral-400 hover:text-amber-400'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Column 4: Location Info cards (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className={`font-sans text-sm font-bold tracking-wide uppercase theme-transition ${
              isLight ? 'text-neutral-900' : 'text-white'
            }`}>Diner Address</h4>
            <div className="space-y-4">
              <div className={`font-sans text-xs leading-relaxed font-light theme-transition ${
                isLight ? 'text-neutral-600' : 'text-neutral-400'
              }`}>
                <span className={`block font-bold theme-transition ${isLight ? 'text-neutral-800' : 'text-white'}`}>Raj Complex, Pachpakadiya Road</span>
                <span>Jagdishpur, Heyatpur, Bihar 841439</span>
              </div>
              <div className="space-y-1.5">
                <a
                  id="footer-call-number"
                  href={`tel:${RESTAURANT_DETAILS.phone}`}
                  className="block font-mono text-xs font-semibold text-amber-550 hover:underline"
                >
                  Phone: {RESTAURANT_DETAILS.phone}
                </a>
                <span className="block font-mono text-[10px] font-bold uppercase text-emerald-600">
                  Open 24 Hours / 365 Days
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer copyright block */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4 text-center sm:text-left">
          <span className={`text-[11px] font-sans font-light theme-transition ${
            isLight ? 'text-neutral-500' : 'text-neutral-400'
          }`} id="footer-copyright-text">
            &copy; {currentYear} <strong className={`${isLight ? 'text-neutral-800' : 'text-white'}`}>Happy Family Restaurant</strong>. All Rights Reserved.
          </span>
          
          <div className={`flex items-center justify-center gap-1.5 text-[10px] font-sans theme-transition ${
            isLight ? 'text-neutral-500' : 'text-neutral-500'
          }`}>
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for delicious moments in Jagdishpur, Bihar.</span>
          </div>

          {/* Back to top selector */}
          <button
            id="footer-back-to-top-btn"
            onClick={handleScrollToTop}
            className={`p-2 border rounded-full cursor-pointer transition-colors focus:outline-none theme-transition ${
              isLight
                ? 'bg-white border-neutral-300 text-neutral-600 hover:border-amber-555 hover:text-amber-700 shadow-sm'
                : 'bg-neutral-950 border-neutral-900 text-neutral-400 hover:border-amber-500/20 hover:text-amber-400'
            }`}
            aria-label="Scroll Back To Top of Website"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}

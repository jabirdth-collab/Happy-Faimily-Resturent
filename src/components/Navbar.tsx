/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Phone, UtensilsCrossed, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  scrollToSection: (id: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ cartCount, onCartClick, scrollToSection, theme, toggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'About', target: 'about' },
    { name: 'Gallery', target: 'gallery' },
    { name: 'Menu', target: 'menu' },
    { name: 'Reviews', target: 'reviews' },
    { name: 'Contact', target: 'contact' },
  ];

  const handleLinkClick = (target: string) => {
    scrollToSection(target);
    setMobileMenuOpen(false);
  };

  const isLight = theme === 'light';

  return (
    <>
      <nav
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 theme-transition ${
          isScrolled
            ? isLight
              ? 'bg-white/95 backdrop-blur-md border-b border-amber-500/10 py-3 shadow-md shadow-neutral-200/50'
              : 'bg-neutral-950/95 backdrop-blur-md border-b border-amber-500/20 py-3 shadow-lg shadow-black/60'
            : isLight
              ? 'bg-gradient-to-b from-white/90 via-white/40 to-transparent py-5'
              : 'bg-gradient-to-b from-neutral-950/90 via-neutral-950/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              id="nav-logo-btn"
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
            >
              <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/30 group-hover:bg-amber-500/20 transition-all">
                <UtensilsCrossed className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <span className={`block font-display text-xl font-bold tracking-tight group-hover:text-amber-500 transition-colors ${
                  isLight ? 'text-neutral-900' : 'text-white'
                }`}>
                  Happy Family
                </span>
                <span className="block text-[10px] font-mono tracking-widest text-amber-500 uppercase">
                  Restaurant
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  id={`nav-link-${link.target}`}
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  className={`font-sans text-sm font-medium transition-all duration-200 cursor-pointer relative py-1 group focus:outline-none ${
                    isLight ? 'text-neutral-700 hover:text-amber-600' : 'text-neutral-300 hover:text-amber-500'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </div>

            {/* Right CTAs */}
            <div className="flex items-center gap-3">
              <a
                id="nav-phone-call-btn"
                href="tel:+919517989714"
                className={`hidden lg:flex items-center gap-2 px-3.5 py-2 border rounded-full text-xs font-medium transition-all ${
                  isLight
                    ? 'bg-neutral-100 border-neutral-200 text-neutral-700 hover:border-amber-500 hover:text-amber-600 shadow-sm'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-amber-500/40 hover:text-amber-400'
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span>+91 95179 89714</span>
              </a>

              {/* Theme Toggle Button */}
              <button
                id="nav-theme-toggle-btn"
                onClick={toggleTheme}
                className={`p-2.5 rounded-full border transition-all cursor-pointer focus:outline-none relative group ${
                  isLight
                    ? 'bg-neutral-100 border-neutral-200 hover:border-amber-500/50 text-neutral-700 hover:text-amber-600 shadow-sm'
                    : 'bg-neutral-900 border-neutral-800 hover:border-amber-500/50 text-neutral-300 hover:text-amber-400 animate-none'
                }`}
                title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                aria-label="Toggle Theme Mode"
              >
                <span className="sr-only">Toggle Theme</span>
                {isLight ? (
                  <Moon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                ) : (
                  <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-45 text-amber-400" />
                )}
              </button>

              {/* Shopping Cart Button */}
              <button
                id="nav-cart-toggle-btn"
                onClick={onCartClick}
                className="relative p-2.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-500/50 rounded-full text-amber-500 hover:text-amber-600 transition-all pointer-events-auto cursor-pointer focus:outline-none"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white shadow-md shadow-amber-500/30"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>

              {/* Mobile Menu Open Button */}
              <button
                id="nav-mobile-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 cursor-pointer focus:outline-none md:hidden ${
                  isLight ? 'text-neutral-700 hover:text-neutral-900' : 'text-neutral-300 hover:text-white'
                }`}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-x-0 top-[65px] z-30 shadow-xl md:hidden overflow-hidden border-b theme-transition ${
              isLight
                ? 'bg-white/95 backdrop-blur-lg border-neutral-100'
                : 'bg-neutral-950/95 backdrop-blur-lg border-neutral-900'
            }`}
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  id={`nav-mobile-${link.target}`}
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  className={`block w-full text-left px-4 py-3 text-base font-semibold rounded-xl transition-all cursor-pointer focus:outline-none ${
                    isLight
                      ? 'text-neutral-700 hover:text-amber-600 hover:bg-neutral-50'
                      : 'text-neutral-300 hover:text-amber-500 hover:bg-neutral-900/50'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-3 border-t border-dashed flex justify-between items-center px-4 mt-2 border-neutral-200 dark:border-neutral-800">
                <a
                  id="mobile-phone-call-btn"
                  href="tel:+919517989714"
                  className="flex items-center gap-2 text-sm font-semibold text-amber-500"
                >
                  <Phone className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>Call: +91 95179 89714</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import CartDrawer from './components/CartDrawer';
import Reviews from './components/Reviews';
import ContactMap from './components/ContactMap';
import Footer from './components/Footer';
import { MenuItem, CartItem } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [exploredItemId, setExploredItemId] = useState<string | null>(null);

  // Theme states management with localStorage persistent fallback
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return 'dark'; // Luxe dark as our premium default configuration
  });

  // Sync index theme selector classes on document components
  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', next);
      return next;
    });
  }, []);

  // Total quantity calculation for the navbar badge ticker
  const cartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // Navigation: Smooth transitions between section links
  const scrollToSection = useCallback((id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, []);

  // Cart operations
  const handleAddToCart = useCallback((menuItem: MenuItem, quantity: number) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.id === menuItem.id);
      if (existingIdx > -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx] = {
          ...nextCart[existingIdx],
          quantity: nextCart[existingIdx].quantity + quantity,
        };
        return nextCart;
      }
      return [...prevCart, { id: menuItem.id, menuItem, quantity }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((itemId: string, nextQty: number) => {
    setCart((prevCart) => {
      if (nextQty <= 0) {
        return prevCart.filter((item) => item.id !== itemId);
      }
      return prevCart.map((item) => {
        if (item.id === itemId) {
          return { ...item, quantity: nextQty };
        }
        return item;
      });
    });
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Jump from gallery section direct to menu view, highlighting chosen dish card with high scale glow
  const handleExploreItemFromGallery = useCallback((itemId: string) => {
    setExploredItemId(itemId);
    scrollToSection('menu');
  }, [scrollToSection]);

  // Clean active highlight state
  const clearHighlight = useCallback(() => {
    setExploredItemId(null);
  }, []);

  const handleWhatsAppAction = useCallback(() => {
    if (cart.length > 0) {
      // Open cart drawer directly so user can review details and send
      setCartOpen(true);
    } else {
      // Scroll to menu so user can add items
      scrollToSection('menu');
    }
  }, [cart, scrollToSection]);

  return (
    <div className={`min-h-screen theme-transition selection:bg-amber-500 selection:text-neutral-950 ${
      theme === 'light' ? 'bg-white text-neutral-800' : 'bg-neutral-950 text-neutral-200'
    }`}>
      {/* 1. Header Navigation */}
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        scrollToSection={scrollToSection}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* 2. Hero Introduction section */}
      <Hero
        onViewMenuClick={() => scrollToSection('menu')}
        onWhatsAppOrderClick={handleWhatsAppAction}
        theme={theme}
      />

      {/* 3. Story, values & cuisine section */}
      <About theme={theme} />

      {/* 4. Showcase Food Gallery with zoom animations */}
      <Gallery
        onExploreItem={handleExploreItemFromGallery}
        theme={theme}
      />

      {/* 5. Complete Digital Menu with Search-and-filter filters */}
      <Menu
        onAddToCart={handleAddToCart}
        highlightedItemId={exploredItemId}
        clearHighlight={clearHighlight}
        theme={theme}
      />

      {/* 6. Client Ratings block */}
      <Reviews theme={theme} />

      {/* 7. Accurate Location card with Google Maps */}
      <ContactMap theme={theme} />

      {/* 8. Compliance & navigation Footer */}
      <Footer
        scrollToSection={scrollToSection}
        theme={theme}
      />

      {/* 9. Sliding Cart Drawer overlay widget */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        theme={theme}
      />
    </div>
  );
}

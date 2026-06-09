/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, SyntheticEvent } from 'react';
import { Search, Plus, Minus, ShoppingCart, Check, SlidersHorizontal, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuProps {
  onAddToCart: (item: MenuItem, quantity: number) => void;
  highlightedItemId?: string | null;
  clearHighlight: () => void;
  theme: 'light' | 'dark';
}

type CategoryFilter = 'All' | 'Biryani' | 'Chinese' | 'Pizza' | 'Burgers' | 'Soups';

export default function Menu({ onAddToCart, highlightedItemId, clearHighlight, theme }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  
  // Track quantities selected for each menu item ID (defaults to 1)
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  
  // Track visual feedback of "Added" state per item
  const [addedFeedback, setAddedFeedback] = useState<Record<string, boolean>>({});

  const categories: CategoryFilter[] = ['All', 'Biryani', 'Chinese', 'Pizza', 'Burgers', 'Soups'];
  const isLight = theme === 'light';

  // Handle highlighting from gallery clicks
  useEffect(() => {
    if (highlightedItemId) {
      const match = MENU_ITEMS.find((item) => item.id === highlightedItemId);
      if (match) {
        setSelectedCategory(match.category);
        setSearchQuery('');
        setVegOnly(false);
        
        // Scroll into view
        setTimeout(() => {
          const el = document.getElementById(`menu-item-card-${highlightedItemId}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Add custom high-glow outline
            el.classList.add('ring-2', 'ring-amber-500');
            setTimeout(() => {
              el.classList.remove('ring-2', 'ring-amber-500');
              clearHighlight();
            }, 2500);
          }
        }, 300);
      }
    }
  }, [highlightedItemId, clearHighlight]);

  // Combined filtered menu
  const filteredMenuItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVeg = !vegOnly || item.isVeg === true;

      return matchesCategory && matchesSearch && matchesVeg;
    });
  }, [selectedCategory, searchQuery, vegOnly]);

  const handleQtyChange = (itemId: string, diff: number) => {
    const current = quantities[itemId] ?? 1;
    const next = Math.max(1, current + diff);
    setQuantities((prev) => ({ ...prev, [itemId]: next }));
  };

  const handleAddToCartClick = (item: MenuItem) => {
    const qty = quantities[item.id] ?? 1;
    onAddToCart(item, qty);
    
    // Trigger visual state change
    setAddedFeedback((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedFeedback((prev) => ({ ...prev, [item.id]: false }));
    }, 2000);

    // Reset local quantity to 1
    setQuantities((prev) => ({ ...prev, [item.id]: 1 }));
  };

  const handleImageError = (e: SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"; // Fallback food meal placeholder
  };

  return (
    <section id="menu" className={`py-24 relative theme-transition ${
      isLight ? 'bg-white' : 'bg-neutral-950'
    }`}>
      {/* Background Graphic Overlay */}
      <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[140px] pointer-events-none theme-transition ${
        isLight ? 'bg-amber-400/5' : 'bg-amber-500/5'
      }`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-mono tracking-widest uppercase block mb-3 font-semibold ${
            isLight ? 'text-amber-700' : 'text-amber-500'
          }`}>Ready To Feast?</span>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight theme-transition ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>Our Complete Digital Menu</h2>
          <p className={`mt-3 text-sm leading-relaxed font-light theme-transition ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            Fast, hygienic, and extremely appetizing. Adjust quantities and add items directly to your live order slide-cart!
          </p>
        </div>

        {/* Dynamic Controls Grid (Search, Category, Veg Prefs) */}
        <div className={`border rounded-2xl p-6 mb-12 theme-transition ${
          isLight
            ? 'bg-neutral-50/70 border-neutral-200/80 shadow-md shadow-neutral-100/50'
            : 'bg-neutral-900 border-neutral-800 shadow-xl shadow-black/60'
        }`} id="menu-controls">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            
            {/* Left: Interactive Category Selectors */}
            <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-3 lg:pb-0 scrollbar-none no-scrollbar">
              {categories.map((cat) => (
                <button
                  id={`cat-filter-btn-${cat}`}
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl whitespace-nowrap cursor-pointer transition-all focus:outline-none ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                      : isLight
                        ? 'bg-white text-neutral-700 border border-neutral-200/70 hover:text-amber-600 hover:border-amber-500/30'
                        : 'bg-neutral-950 text-neutral-400 border border-neutral-800 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Right: Search + Veg Toggle */}
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto items-stretch sm:items-center">
              
              {/* Search Field */}
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-500" />
                <input
                  id="menu-search-input"
                  type="text"
                  placeholder="Search chicken biryani, chowmein..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all font-sans ${
                    isLight
                      ? 'bg-white border border-neutral-200 text-neutral-800 placeholder-neutral-400 focus:border-amber-500/70'
                      : 'bg-neutral-950 border border-neutral-800 text-neutral-200 placeholder-neutral-500 focus:border-amber-500/50'
                  }`}
                />
              </div>

              {/* Veg Only Toggle Switch */}
              <button
                id="menu-veg-toggle"
                onClick={() => setVegOnly(!vegOnly)}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all focus:outline-none ${
                  vegOnly
                    ? 'bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400'
                    : isLight
                      ? 'bg-white border-neutral-200 text-neutral-600 hover:text-neutral-800'
                      : 'bg-neutral-950 border-neutral-850 text-neutral-400 hover:text-neutral-300'
                }`}
              >
                <Leaf className={`w-4 h-4 ${vegOnly ? 'text-green-500 dark:text-green-400 fill-green-550/20' : 'text-neutral-500'}`} />
                <span>Vegetarian Only</span>
              </button>
            </div>

          </div>
        </div>

        {/* Menu Items List Cards Grid */}
        {filteredMenuItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="menu-items-grid">
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item) => {
                const itemQty = quantities[item.id] ?? 1;
                const isAdded = addedFeedback[item.id] ?? false;

                return (
                  <motion.div
                    key={item.id}
                    id={`menu-item-card-${item.id}`}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className={`border rounded-2xl overflow-hidden hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between group h-full ${
                      isLight
                        ? 'bg-white border-neutral-100 shadow-md shadow-neutral-100 hover:border-amber-500/30'
                        : 'bg-neutral-900 border-neutral-850 hover:border-amber-500/30 shadow-lg shadow-black/30'
                    }`}
                  >
                    {/* Item Image with tags */}
                    <div className="relative h-56 w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                        loading="lazy"
                        onError={handleImageError}
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Veg / Non-veg marker badge */}
                      <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase border flex items-center gap-1 backdrop-blur-sm ${
                          item.isVeg
                            ? 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400'
                            : 'bg-red-500/10 border-red-500/20 text-red-500 dark:text-red-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-550'}`} />
                          {item.isVeg ? 'Veg' : 'Non-Veg'}
                        </span>
                        
                        {item.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-neutral-950/80 border border-amber-500/20 text-amber-400 text-[10px] font-mono font-semibold uppercase backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Black bottom shadow effect inside photo container */}
                      <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent pointer-events-none ${
                        isLight ? 'from-white/30' : 'from-neutral-900/40'
                      }`} />
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className={`text-xl font-extrabold tracking-tight leading-tight group-hover:text-amber-600 transition-colors ${
                            isLight ? 'text-neutral-900' : 'text-white'
                          }`}>
                            {item.name}
                          </h3>
                          <span className={`font-mono text-lg font-extrabold whitespace-nowrap ${
                            isLight ? 'text-amber-700' : 'text-amber-500'
                          }`}>
                            ₹{item.price}
                          </span>
                        </div>
                        <p className={`text-xs leading-relaxed font-light line-clamp-3 mb-6 ${
                          isLight ? 'text-neutral-600' : 'text-neutral-400'
                        }`}>
                          {item.description}
                        </p>
                      </div>

                      {/* Quantity Selectors and Add Button Container */}
                      <div className={`pt-4 border-t flex items-center justify-between gap-4 theme-transition ${
                        isLight ? 'border-neutral-100' : 'border-neutral-850'
                      }`}>
                        
                        {/* Quantity controls */}
                        <div className={`flex items-center rounded-xl p-1 border theme-transition ${
                          isLight ? 'bg-neutral-50 border-neutral-200' : 'bg-neutral-950 border-neutral-800'
                        }`}>
                          <button
                            id={`qty-minus-${item.id}`}
                            onClick={() => handleQtyChange(item.id, -1)}
                            className="p-1.5 hover:text-amber-500 rounded-lg cursor-pointer transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className={`w-4 h-4 ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`} />
                          </button>
                          
                          <span className={`w-8 text-center font-mono text-sm font-semibold ${
                            isLight ? 'text-neutral-800' : 'text-white'
                          }`}>
                            {itemQty}
                          </span>

                          <button
                            id={`qty-plus-${item.id}`}
                            onClick={() => handleQtyChange(item.id, 1)}
                            className="p-1.5 hover:text-amber-500 rounded-lg cursor-pointer transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className={`w-4 h-4 ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`} />
                          </button>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                          id={`add-to-cart-btn-${item.id}`}
                          onClick={() => handleAddToCartClick(item)}
                          className={`flex-1 py-2.5 px-4 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer transition-all focus:outline-none text-xs ${
                            isAdded
                              ? 'bg-green-650 text-white shadow-md shadow-green-500/10'
                              : 'bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold shadow-md shadow-amber-500/5 hover:shadow-amber-500/10 active:scale-[0.98]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4 text-white" />
                              <span>Added!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-4 h-4" />
                              <span>Add To Cart</span>
                            </>
                          )}
                        </button>

                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty Search results */
          <div className={`text-center py-16 border border-dashed rounded-2xl max-w-lg mx-auto ${
            isLight ? 'bg-neutral-50/50 border-neutral-200' : 'bg-neutral-900 border-neutral-850'
          }`} id="menu-empty-state">
            <SlidersHorizontal className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
            <h3 className={`text-lg font-bold mb-1 ${isLight ? 'text-neutral-900' : 'text-white'}`}>No Dishes Found</h3>
            <p className={`text-xs font-light max-w-sm mx-auto px-4 ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
              We couldn't find any menu item matching "{searchQuery}" under the category "{selectedCategory}". Please try adjusting your filters.
            </p>
            <button
              id="reset-menu-filters-btn"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setVegOnly(false);
              }}
              className="mt-5 px-5 py-2 bg-neutral-950 border border-neutral-800 hover:border-amber-500/20 text-xs font-bold text-amber-500 rounded-xl cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

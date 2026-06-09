/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SyntheticEvent } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface GalleryProps {
  onExploreItem: (id: string) => void;
  theme: 'light' | 'dark';
}

export default function Gallery({ onExploreItem, theme }: GalleryProps) {
  const isLight = theme === 'light';

  const featuredFoods = [
    {
      id: 'biryani-chicken',
      name: 'Chicken Biryani',
      category: 'Signature Biryani',
      image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=1200&auto=format&fit=crop&q=80',
      tag: 'Crispy Fried & Steamed',
      price: '₹160'
    },
    {
      id: 'biryani-veg',
      name: 'Veg Biryani',
      category: 'Signature Biryani',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&auto=format&fit=crop&q=80',
      tag: 'Fresh Garden Saffron',
      price: '₹130'
    },
    {
      id: 'biryani-paneer',
      name: 'Paneer Biryani',
      category: 'Signature Biryani',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200&auto=format&fit=crop&q=80',
      tag: 'Marinated Cottage Cheese',
      price: '₹150'
    },
    {
      id: 'chinese-chicken-lollipop',
      name: 'Chicken Lollipop',
      category: 'Chinese Appetizer',
      image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=1200&auto=format&fit=crop&q=80',
      tag: 'Super Crispy Wings',
      price: '₹180'
    },
    {
      id: 'chinese-chowmein',
      name: 'Chowmein',
      category: 'Chinese Delicacy',
      image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=1200&auto=format&fit=crop&q=80',
      tag: 'Wok-Tossed Vegetables',
      price: '₹99'
    },
    {
      id: 'pizza-veg',
      name: 'Veg Pizza',
      category: 'Loaded Pizza',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=80',
      tag: 'Mozzarella & Vegetables',
      price: '₹160'
    },
    {
      id: 'burgers-chicken',
      name: 'Chicken Burger',
      category: 'Gourmet Burger',
      image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=1200&auto=format&fit=crop&q=80',
      tag: 'Golden Patty & Herbs',
      price: '₹110'
    },
    {
      id: 'soups-chicken',
      name: 'Chicken Soup',
      category: 'Nutritious Soups',
      image: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=1200&auto=format&fit=crop&q=80',
      tag: 'Aromatic Broth & Eggs',
      price: '₹99'
    },
  ];

  const handleImageError = (e: SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"; // Beautiful fallback appetizer platter
  };

  return (
    <section id="gallery" className={`py-24 relative theme-transition ${
      isLight ? 'bg-stone-100/60' : 'bg-neutral-900'
    }`}>
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-[1px] theme-transition ${
        isLight ? 'bg-gradient-to-r from-transparent via-amber-500/10 to-transparent' : 'bg-gradient-to-r from-transparent via-amber-500/10 to-transparent'
      }`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-mono tracking-widest uppercase block mb-3 ${
            isLight ? 'text-amber-700' : 'text-amber-500'
          }`}>Our Showcase</span>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight theme-transition ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>
            Featured Food Gallery
          </h2>
          <p className={`mt-4 leading-relaxed font-light theme-transition ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            Savor your eyes on our highly requested, freshly prepared delicacies. Hover over the items to discover prices and instantly jump to ordering.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-image-grid">
          {featuredFoods.map((food, idx) => (
            <motion.div
              key={food.id}
              id={`gallery-item-${food.id}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              className="group relative h-80 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800 hover:border-amber-500/50 shadow-lg cursor-pointer"
              onClick={() => onExploreItem(food.id)}
            >
              {/* Product Image */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 will-change-transform filter brightness-95 saturation-110"
                  loading="lazy"
                  onError={handleImageError}
                  referrerPolicy="no-referrer"
                />
                {/* Visual Shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/45 to-black/15 group-hover:via-neutral-950/55 transition-all duration-300" />
              </div>

              {/* Tag/Price - Absolute top right */}
              <div className="absolute top-4 right-4 flex items-center justify-between gap-2 z-10">
                <span className="px-3 py-1 text-xs font-mono font-bold bg-neutral-950/80 border border-amber-500/30 text-amber-400 rounded-full backdrop-blur-sm shadow-md">
                  {food.price}
                </span>
              </div>

              {/* Detail Panel overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-semibold mb-1">
                  {food.category}
                </span>
                <h3 className="font-sans text-lg font-extrabold text-white tracking-tight leading-none group-hover:text-amber-300 transition-colors">
                  {food.name}
                </h3>
                <p className="font-sans text-neutral-300 text-xs mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-1">
                  {food.tag}
                </p>

                {/* Explore/Order Indicator */}
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-400 mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Configure &amp; Add To Cart</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

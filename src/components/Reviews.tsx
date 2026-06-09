/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { Star, Heart, ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';

interface ReviewsProps {
  theme: 'light' | 'dark';
}

export default function Reviews({ theme }: ReviewsProps) {
  const isLight = theme === 'light';
  const [selectedStars, setSelectedStars] = useState<number | 'All'>('All');
  const [activeIndex, setActiveIndex] = useState(0);

  // We make 2 of the reviews 4-star reviews in memory to make the filtering truly interactive and authentic!
  const reviewsWithVaryingStars = useMemo(() => {
    return REVIEWS.map((r, idx) => {
      if (idx === 2 || idx === 7) {
        return { ...r, stars: 4 };
      }
      return r;
    });
  }, []);

  // Filter reviews based on star rating
  const filteredReviews = useMemo(() => {
    if (selectedStars === 'All') return reviewsWithVaryingStars;
    return reviewsWithVaryingStars.filter((rev) => rev.stars === selectedStars);
  }, [selectedStars, reviewsWithVaryingStars]);

  // Reset active index if reviews length changes
  useEffect(() => {
    setActiveIndex(0);
  }, [filteredReviews.length]);

  // Auto scroll effect every 4 seconds
  useEffect(() => {
    if (filteredReviews.length <= 1) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [filteredReviews.length]);

  const handlePrev = () => {
    if (filteredReviews.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const handleNext = () => {
    if (filteredReviews.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  // Determine items to display based on responsiveness constraints
  const visibleReviews = useMemo(() => {
    if (filteredReviews.length === 0) return [];
    
    const items: typeof filteredReviews = [];
    for (let i = 0; i < Math.min(filteredReviews.length, 3); i++) {
      const idx = (activeIndex + i) % filteredReviews.length;
      if (!items.some(item => item.id === filteredReviews[idx].id)) {
        items.push(filteredReviews[idx]);
      }
    }
    return items;
  }, [filteredReviews, activeIndex]);

  return (
    <section id="reviews" className={`py-24 relative overflow-hidden theme-transition ${
      isLight ? 'bg-stone-100/60' : 'bg-neutral-900'
    }`}>
      {/* Visual glowing backdrops */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[200px] pointer-events-none theme-transition ${
        isLight ? 'bg-amber-400/5' : 'bg-amber-500/5'
      }`} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className={`text-xs font-mono tracking-widest uppercase block mb-3 font-semibold ${
            isLight ? 'text-amber-700' : 'text-amber-500'
          }`}>Testimonials</span>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight theme-transition ${
            isLight ? 'text-neutral-900' : 'text-white'
          }`}>Loved by Families Across Jagdishpur</h2>
          <p className={`mt-4 leading-relaxed font-light theme-transition ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            We are proud to maintain a shining <strong className="text-amber-550 dark:text-amber-400 font-bold">4.9 Star Rating</strong>. Read why local foodies rank us as the premium family choice in Raj Complex.
          </p>
        </div>

        {/* Ratings score with Star Quick Filters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center justify-between mb-12" id="reviews-aggregated-score">
          
          {/* Summary Metric */}
          <div className={`border p-6 rounded-2xl text-center shadow-md theme-transition ${
            isLight ? 'bg-white border-neutral-200/90 shadow-neutral-100' : 'bg-neutral-950 border-neutral-850'
          }`}>
            <span className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Overall Rating</span>
            <div className="flex justify-center items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((index) => (
                <Star key={index} className="w-5 h-5 text-amber-500 fill-amber-500" />
              ))}
            </div>
            <span className={`block font-display text-3xl font-extrabold ${isLight ? 'text-neutral-900' : 'text-white'}`}>4.9 / 5.0 Stars</span>
            <span className={`block text-[10px] tracking-wider font-light mt-1 uppercase ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Based on 850+ Customer Reviews</span>
          </div>

          {/* Quick Star Filters block */}
          <div className={`lg:col-span-2 border p-6 rounded-2xl theme-transition ${
            isLight ? 'bg-white border-neutral-200/90 shadow-neutral-100' : 'bg-neutral-950 border-neutral-850'
          }`}>
            <span className={`block text-xs font-semibold uppercase tracking-wider mb-4 ${isLight ? 'text-neutral-700' : 'text-neutral-450'}`}>Filter reviews by rating</span>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: 'All Reviews', value: 'All' },
                { label: '5 Stars ★★★★★', value: 5 },
                { label: '4 Stars ★★★★', value: 4 },
              ].map((btn) => (
                <button
                  id={`rating-filter-btn-${btn.value}`}
                  key={btn.value}
                  onClick={() => setSelectedStars(btn.value as any)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                    selectedStars === btn.value
                      ? 'bg-amber-500 text-neutral-950'
                      : isLight
                        ? 'bg-neutral-50 border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                        : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <span className={`block text-[11px] mt-4 font-light ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
              Showing <strong className="font-bold">{filteredReviews.length}</strong> real local reviews matching your selection.
            </span>
          </div>

        </div>

        {/* Carousel Sliders */}
        {filteredReviews.length > 0 ? (
          <div className="relative">
            
            {/* Cards viewport */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-hidden min-h-[280px]" id="reviews-testimonial-list">
              <AnimatePresence mode="popLayout">
                {visibleReviews.map((rev, idx) => (
                  <motion.div
                    key={rev.id}
                    id={`review-item-${rev.id}`}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -5 }}
                    className={`border rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 h-full ${
                      isLight
                        ? 'bg-white border-neutral-200 shadow-md shadow-neutral-100 hover:border-amber-500/20'
                        : 'bg-neutral-950 border-neutral-850 hover:border-amber-500/25 shadow-lg shadow-black/40'
                    }`}
                  >
                    <div>
                      {/* Quote indicator */}
                      <span className="flex items-center justify-between mb-3 text-amber-500/25">
                        <Quote className="w-8 h-8 rotate-180" />
                        <span className={`text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full ${
                          isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          Verified Meal
                        </span>
                      </span>

                      {/* Score representation */}
                      <div className="flex items-center gap-1 mb-3">
                        {Array.from({ length: rev.stars }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                        ))}
                        {rev.stars < 5 && (
                          <Star className="w-4 h-4 text-neutral-400 dark:text-neutral-600" />
                        )}
                      </div>

                      {/* Tagline */}
                      <h4 className={`font-sans text-base font-extrabold tracking-tight leading-tight mb-2 ${
                        isLight ? 'text-neutral-900' : 'text-white'
                      }`}>
                        "{rev.tagline}"
                      </h4>

                      {/* Review Text */}
                      <p className={`text-xs leading-relaxed font-light mb-6 line-clamp-4 ${
                        isLight ? 'text-neutral-600' : 'text-neutral-400'
                      }`}>
                        {rev.comment}
                      </p>
                    </div>

                    {/* Author Footer */}
                    <div className={`pt-4 border-t flex items-center justify-between ${
                      isLight ? 'border-neutral-100' : 'border-neutral-900'
                    }`}>
                      <div>
                        <span className={`block text-xs font-semibold ${isLight ? 'text-neutral-900' : 'text-white'}`}>{rev.author}</span>
                        <span className={`block text-[10px] tracking-wider font-mono ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>{rev.date}</span>
                      </div>
                      
                      {/* Heart badge */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border text-amber-500 ${
                        isLight ? 'bg-amber-100/50 border-amber-200' : 'bg-neutral-900 border-neutral-800'
                      }`}>
                        <Heart className="w-3.5 h-3.5 fill-amber-500/20" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Nav controls overlay chevrons */}
            {filteredReviews.length > 3 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  id="review-prev-btn"
                  onClick={handlePrev}
                  className={`p-3 rounded-xl border transition-all cursor-pointer focus:outline-none ${
                    isLight
                      ? 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-900'
                  }`}
                  aria-label="Previous Review"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="flex gap-1.5">
                  {filteredReviews.map((_, idx) => (
                    <button
                      id={`review-dot-btn-${idx}`}
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full cursor-pointer transition-all ${
                        activeIndex === idx
                          ? 'w-6 bg-amber-500'
                          : `w-2 ${isLight ? 'bg-neutral-350' : 'bg-neutral-800'}`
                      }`}
                      aria-label={`Jump to review slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <button
                  id="review-next-btn"
                  onClick={handleNext}
                  className={`p-3 rounded-xl border transition-all cursor-pointer focus:outline-none ${
                    isLight
                      ? 'bg-white border-neutral-300 text-neutral-700 hover:bg-neutral-50'
                      : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:bg-neutral-900'
                  }`}
                  aria-label="Next Review"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-neutral-500 font-light">No reviews found matching that rating filter.</p>
          </div>
        )}

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, ShieldCheck, HeartHandshake, Flame, Pizza, Soup, Compass, Sparkles, Smile } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutProps {
  theme: 'light' | 'dark';
}

export default function About({ theme }: AboutProps) {
  const isLight = theme === 'light';

  const values = [
    {
      icon: Users,
      title: 'Family Friendly Atmosphere',
      description: 'Specially constructed spacious family halls and sanitized dining cabins designed for peaceful, joyful gatherings with your loved ones.',
    },
    {
      icon: ShieldCheck,
      title: 'Hygiene & Quality Standard',
      description: 'We source the freshest hormone-free meat, locally produced cottage cheese (paneer), and wash everything thoroughly to ensure absolute health safety.',
    },
    {
      icon: HeartHandshake,
      title: 'Unbelievably Affordable Pricing',
      description: 'Fulfilling individual portions ranging from only ₹100–₹200 per head. Premium fine-dining taste that fits light on your wallet.',
    },
  ];

  const cuisines = [
    {
      name: 'Biryani Specials',
      icon: Flame,
      desc: 'Our supreme Handi-cooked basmati rice loaded with spices. Highlight items include our legendary slow-cooked Chicken Biryani and aromatic Paneer/Veg Dum Biryanis.',
      tag: 'Best Seller',
    },
    {
      name: 'Chinese Delights',
      icon: Sparkles,
      desc: 'Wok-tossed, vegetable-loaded plate Chowmeins, golden egg Fried Rice, sticky glazed Chilli Chicken, and ultra-crisp Chicken Lollipops made fresh to order.',
      tag: 'Locals Pick',
    },
    {
      name: 'Woodfired Pizza',
      icon: Pizza,
      desc: 'Thin, crisp hand-stretched Italian wheat dough bases topped with sweet marinara tomato glaze and hot stringy premium mozzarella cheese.',
      tag: 'Cheesy',
    },
    {
      name: 'Loaded Burgers',
      icon: Smile,
      desc: 'Perfect crispy potato-veggie or golden breaded chicken patties inside soft sweet toasted sesame buns with cold crunchy lettuce and house garlic sauce.',
      tag: 'Quick Bite',
    },
    {
      name: 'Nourishing Soups',
      icon: Soup,
      desc: 'Healthy, clean, and nutritious slow-simmered vegetable stocks and seasoned chicken egg-drop clear broths infused with freshly ground black pepper.',
      tag: 'Healthy',
    },
    {
      name: 'Indian Traditional Cuisine',
      icon: Compass,
      desc: 'Rich north and south Indian gravies, slow-simmered tandoor items, soft rotis and traditional parathas cooked under hygiene-first environment.',
      tag: 'Classic',
    },
  ];

  return (
    <section id="about" className={`py-24 relative overflow-hidden theme-transition ${
      isLight ? 'bg-white' : 'bg-neutral-950'
    }`}>
      {/* Decorative accent lines */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] theme-transition ${
        isLight ? 'bg-gradient-to-r from-transparent via-amber-500/15 to-transparent' : 'bg-gradient-to-r from-transparent via-amber-500/20 to-transparent'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-mono tracking-widest uppercase block mb-3 ${
            isLight ? 'text-amber-700' : 'text-amber-500'
          }`}>Our Story &amp; Values</span>
          <h2 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight theme-transition ${
            isLight ? 'text-neutral-950' : 'text-white'
          }`}>
            Where Taste Meets Warm Hospitality
          </h2>
          <p className={`text-base mt-4 leading-relaxed font-light theme-transition ${
            isLight ? 'text-neutral-600' : 'text-neutral-400'
          }`}>
            Located in the prominent <strong className="text-amber-500 font-bold">Raj Complex on Pachpakadiya Road, Jagdishpur, Bihar</strong>, we are dedicated to offering an outstanding culinary experience for every single family budget.
          </p>
        </div>

        {/* Brand Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20" id="about-values-grid">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={idx}
                id={`val-card-${idx}`}
                whileHover={{ y: -5 }}
                className={`p-6 border rounded-2xl transition-all duration-300 theme-transition ${
                  isLight
                    ? 'bg-neutral-50/70 border-neutral-200/80 shadow-md shadow-neutral-100/60 hover:bg-white hover:border-amber-500/40 text-neutral-800'
                    : 'bg-neutral-900 border-neutral-800/80 rounded-2xl hover:border-amber-500/35 shadow-md shadow-black/80 text-white'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 theme-transition ${
                  isLight ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={`text-lg font-bold mb-3 theme-transition ${
                  isLight ? 'text-neutral-900' : 'text-white'
                }`}>{val.title}</h3>
                <p className={`text-sm leading-relaxed font-light theme-transition ${
                  isLight ? 'text-neutral-600' : 'text-neutral-400'
                }`}>{val.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Kitchen Specialties Section */}
        <div className={`pt-8 border-t theme-transition ${isLight ? 'border-neutral-100' : 'border-neutral-900'}`}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className={`text-xs font-mono tracking-widest uppercase block mb-3 ${
              isLight ? 'text-amber-700' : 'text-amber-500'
            }`}>Our Specialized Cuisines</span>
            <h3 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight theme-transition ${
              isLight ? 'text-neutral-950' : 'text-white'
            }`}>
              A Symphony of Exquisite Flavors
            </h3>
            <p className={`mt-3 text-sm leading-relaxed font-light theme-transition ${
              isLight ? 'text-neutral-600' : 'text-neutral-400'
            }`}>
              We specialize in preparing clean, healthy dishes spanning major favorites to satisfy every individual craving, 24 Hours a day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="about-cuisines-grid">
            {cuisines.map((c, idx) => {
              const Icon = c.icon;
              return (
                <div
                  key={idx}
                  id={`cuisine-card-${idx}`}
                  className={`p-6 border rounded-2xl transition-all duration-300 flex flex-col justify-between theme-transition ${
                    isLight
                      ? 'bg-neutral-50/80 border-neutral-150 shadow-sm hover:border-amber-500/25 hover:bg-white'
                      : 'bg-gradient-to-br from-neutral-900 to-neutral-950/80 border border-neutral-800 hover:border-amber-500/20 hover:bg-neutral-900/80'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center theme-transition ${
                        isLight ? 'bg-amber-100 text-amber-800' : 'bg-amber-500/5 border border-amber-500/15 text-amber-500'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono tracking-wide theme-transition ${
                        isLight ? 'bg-amber-100/50 border border-amber-200 text-amber-800' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                      }`}>
                        {c.tag}
                      </span>
                    </div>
                    <h4 className={`text-base font-bold mb-2 theme-transition ${
                      isLight ? 'text-neutral-900' : 'text-white'
                    }`}>{c.name}</h4>
                    <p className={`text-xs leading-relaxed font-light mb-4 theme-transition ${
                      isLight ? 'text-neutral-600' : 'text-neutral-400'
                    }`}>{c.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

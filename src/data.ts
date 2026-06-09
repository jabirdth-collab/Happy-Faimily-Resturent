/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Biryani Category
  {
    id: 'biryani-veg',
    name: 'Veg Biryani',
    description: 'Fragrant basmati rice layered with fresh seasonal garden vegetables, infused with saffron, mint, and aromatic spices. Served with fresh raita.',
    price: 130,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&auto=format&fit=crop&q=80',
    category: 'Biryani',
    tags: ['Best Seller', 'Traditional'],
    isVeg: true
  },
  {
    id: 'biryani-chicken',
    name: 'Chicken Biryani',
    description: 'Our house specialty. Tender hormone-free chicken pieces layered with long-grain basmati rice, caramelized onions, and slow-dummy-cooked to perfection.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=1200&auto=format&fit=crop&q=80',
    category: 'Biryani',
    tags: ['Must Try', 'Chef Special'],
    isVeg: false
  },
  {
    id: 'biryani-paneer',
    name: 'Paneer Biryani',
    description: 'Juicy blocks of fresh cottage cheese marinated in curd and custom spices, combined with rich, long-grained premium saffron rice.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200&auto=format&fit=crop&q=80',
    category: 'Biryani',
    tags: ['Mild', 'Popular'],
    isVeg: true
  },
  {
    id: 'biryani-mutton',
    name: 'Mutton Biryani',
    description: 'Succulent premium mutton pieces marinated overnight, slow-cooked in Handi alongside seasoned rice, whole spices, and rich ghee.',
    price: 199,
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Mutton_Biryani_from_Grand_Hotel%2C_Kolkata.jpg',
    category: 'Biryani',
    tags: ['Premium', 'Rich'],
    isVeg: false
  },

  // Chinese Category
  {
    id: 'chinese-chowmein',
    name: 'Chowmein',
    description: 'Wok-tossed stir-fried noodles mixed with crunchy shredded cabbage, capsicum, carrots, and special dry spices mixed with hot soy sauce.',
    price: 99,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=1200&auto=format&fit=crop&q=80',
    category: 'Chinese',
    tags: ['Classic', 'Popular'],
    isVeg: true
  },
  {
    id: 'chinese-fried-rice',
    name: 'Fried Rice',
    description: 'Aromatic basmati rice tossed with fresh chopped vegetables, finely sliced raw spring onions, and sizzling dark dark-soy sauce.',
    price: 110,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1200&auto=format&fit=crop&q=80',
    category: 'Chinese',
    tags: ['Comfort Food'],
    isVeg: true
  },
  {
    id: 'chinese-chilli-chicken',
    name: 'Chilli Chicken',
    description: 'Crispy batter-fried chicken chunks tossed in premium soya-sauce spiced with spicy green chillies, onions, and glazed bell peppers.',
    price: 170,
    image: 'https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=1200&auto=format&fit=crop&q=80',
    category: 'Chinese',
    tags: ['Spicy', 'Crowd Favorite'],
    isVeg: false
  },
  {
    id: 'chinese-chicken-lollipop',
    name: 'Chicken Lollipop',
    description: 'Super crispy and juicy chicken lollipop wings marinated in a secret blend of spicy red marinades and beautifully deep-fried.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=1200&auto=format&fit=crop&q=80',
    category: 'Chinese',
    tags: ['Crispy', 'Snack'],
    isVeg: false
  },

  // Pizza Category
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    description: 'Authentic 9" hand-tossed base topped with sweet rich Italian marinara tomato paste, shredded mozzarella cheese, and fresh hand-plucked basil.',
    price: 130,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=1200&auto=format&fit=crop&q=80',
    category: 'Pizza',
    tags: ['Classic', 'Cheese Lover'],
    isVeg: true
  },
  {
    id: 'pizza-veg',
    name: 'Veg Pizza',
    description: 'A loaded garden medley of crunchy red onions, tri-color sweet bell peppers, corn kernels, and juicy black olives over loaded mozzarella.',
    price: 160,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=80',
    category: 'Pizza',
    tags: ['Loaded', 'Veggie'],
    isVeg: true
  },

  // Burgers Category
  {
    id: 'burgers-veg',
    name: 'Veg Burger',
    description: 'Crispy golden spiced potato and veggie patty inside soft sesame bun with layered crisp lettuce, tomatoes, and dynamic creamy herb spread.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?w=1200&auto=format&fit=crop&q=80',
    category: 'Burgers',
    tags: ['Quick Bite', 'Value For Money'],
    isVeg: true
  },
  {
    id: 'burgers-chicken',
    name: 'Chicken Burger',
    description: 'Tender spicy crispy-fried hand-breaded chicken fillet placed between soft toasted buns, with fresh pickles, lettuce, and secret signature relish.',
    price: 110,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=1200&auto=format&fit=crop&q=80',
    category: 'Burgers',
    tags: ['Crispy', 'Satisfying'],
    isVeg: false
  },

  // Soups Category
  {
    id: 'soups-veg',
    name: 'Veg Soup',
    description: 'Hot, soul-warming clear vegetable rich stock loaded with finely sautéed button mushrooms, corn kernels, broccoli, and fragrant herbs.',
    price: 79,
    image: 'https://images.unsplash.com/photo-1547825407-2d060104b7f8?w=1200&auto=format&fit=crop&q=80',
    category: 'Soups',
    tags: ['Healthy', 'Appetizer'],
    isVeg: true
  },
  {
    id: 'soups-chicken',
    name: 'Chicken Soup',
    description: 'Healthy slow-simmered chicken broth packed with nutrition, shredded tender chicken breast bits, ginger, scallions, and smooth rich egg drops.',
    price: 99,
    image: 'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=1200&auto=format&fit=crop&q=80',
    category: 'Soups',
    tags: ['Cozy', 'Highly Nutritional'],
    isVeg: false
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Ankit Kumar',
    comment: 'Chicken Lollipop was amazing, super crispy and fresh. Highly recommend ordering with extra hot sauce!',
    stars: 5,
    tagline: 'Excellent Food',
    date: 'Just recently'
  },
  {
    id: 'rev-2',
    author: 'Sajid Ali',
    comment: 'Mix Veg Chowmein was delicious. Perfect spices, non-greasy, and packed with fresh capsicum and carrots.',
    stars: 5,
    tagline: 'Delicious Noodles',
    date: '1 day ago'
  },
  {
    id: 'rev-3',
    author: 'Rahul Singh',
    comment: 'Affordable prices and great taste. You get highly fulfilling portions of authentic handi biryani within ₹150.',
    stars: 5,
    tagline: 'Best Price Value',
    date: '2 days ago'
  },
  {
    id: 'rev-4',
    author: 'Aman Raj',
    comment: 'Easily the best family restaurant in Jagdishpur. Beautiful dining area and very safe environment for kids.',
    stars: 5,
    tagline: 'Best Family Spot',
    date: '4 days ago'
  },
  {
    id: 'rev-5',
    author: 'Rohit Kumar',
    comment: 'Very clean environment and fast service. Ordered cheese margherita pizzas and got them piping hot within minutes.',
    stars: 5,
    tagline: 'Super Fast Delivery',
    date: '1 week ago'
  },
  {
    id: 'rev-6',
    author: 'Shivam Kumar',
    comment: 'Chicken Biryani was outstanding. The rice was super aromatic and the chicken was well-marinated, falling off the bone.',
    stars: 5,
    tagline: 'Mindblowing Biryani',
    date: '1 week ago'
  },
  {
    id: 'rev-7',
    author: 'Md Arman',
    comment: 'Loved the interior and seating arrangement inside Raj Complex. The layout is premium, neat, and very clean.',
    stars: 5,
    tagline: 'Luxury Ambience',
    date: '2 weeks ago'
  },
  {
    id: 'rev-8',
    author: 'Pawan Kumar',
    comment: 'Great food quality at highly reasonable prices. Ideal for students and families looking for clean, premium food.',
    stars: 5,
    tagline: 'High Quality',
    date: '2 weeks ago'
  },
  {
    id: 'rev-9',
    author: 'Neha Kumari',
    comment: 'Perfect place for family dinners. The staff is polite, and they serve delicious paneer biryani and clear veg soup.',
    stars: 5,
    tagline: 'Family Favorite',
    date: '3 weeks ago'
  },
  {
    id: 'rev-10',
    author: 'Vikas Kumar',
    comment: 'Excellent service and tasty food. Order layout inside has separate sanitary hand-wash stations. 10/10!',
    stars: 5,
    tagline: 'Polite Staff',
    date: '1 month ago'
  }
];

export const RESTAURANT_DETAILS = {
  name: 'Happy Family Restaurant',
  address: 'Pachpakadiya Road, Raj Complex, Jagdishpur, Heyatpur, Bihar 841439',
  phone: '+91 95179 89714',
  whatsapp: '9517989714',
  rating: '4.9 Stars',
  starsCount: 4.9,
  category: 'Family Restaurant',
  priceRange: '₹100–₹200 per person',
  hours: 'Open 24 Hours / 7 Days a week',
  services: ['Dine-in', 'Takeaway', 'Seamless WhatsApp Orders'],
  googleMapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3587.35246738575!2d84.4532299!3d26.2415175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3992be76cbdf8e85%3A0xe5eb65f242fc26bd!2sRaj%20Complex!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
};

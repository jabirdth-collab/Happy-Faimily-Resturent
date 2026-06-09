/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Biryani' | 'Chinese' | 'Pizza' | 'Burgers' | 'Soups';
  tags?: string[];
  isVeg?: boolean;
}

export interface CartItem {
  id: string;
  menuItem: MenuItem;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  landmark: string;
}

export interface Review {
  id: string;
  author: string;
  comment: string;
  stars: number;
  date?: string;
  tagline: string;
}

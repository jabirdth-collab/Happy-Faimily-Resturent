/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, CheckSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, CustomerDetails } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  theme: 'light' | 'dark';
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  theme
}: CartDrawerProps) {
  const isLight = theme === 'light';

  // Form coordinates
  const [formData, setFormData] = useState<CustomerDetails>({
    name: '',
    phone: '',
    address: '',
    landmark: ''
  });

  // Validation errors
  const [errors, setErrors] = useState<Partial<CustomerDetails>>({});

  // Auto calculate totals
  const totalAmount = cartItems.reduce((acc, item) => {
    return acc + item.menuItem.price * item.quantity;
  }, 0);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on write
    if (errors[name as keyof CustomerDetails]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CustomerDetails> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your mobile number';
    } else if (!/^\d{10}$/.test(formData.phone.trim()) && !/^\+91\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit mobile number';
    }
    if (!formData.address.trim()) newErrors.address = 'Detailed delivery address is required';
    if (!formData.landmark.trim()) newErrors.landmark = 'Include a nearby landmark for fast routing';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!validateForm()) {
      const firstErrEl = document.getElementById('checkout-form');
      if (firstErrEl) {
        firstErrEl.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
      return;
    }

    // Produce highly formatted item list in Markdown
    const itemDetailsText = cartItems
      .map((item, idx) => `*${idx + 1}.* ${item.menuItem.name} [x${item.quantity}] - *₹${item.menuItem.price * item.quantity}*`)
      .join('\n');

    // Assemble the professional user WhatsApp layout structure with bolding, bullet points, and neat spacing
    const whatsappMessage = 
`*HAPPY FAMILY RESTAURANT* 
*----------------------------------------*
📦 *NEW ONLINE ORDER RECEIVED*
*----------------------------------------*

👤 *Customer Details:*
• *Name:* ${formData.name.trim()}
• *Phone:* ${formData.phone.trim()}

📍 *Delivery Location:*
• *Address:* ${formData.address.trim()}
• *Landmark:* ${formData.landmark.trim()}

🛒 *Items Ordered:*
${itemDetailsText}

*----------------------------------------*
💰 *Bill Summary:*
• *Item Subtotal:* ₹${totalAmount}
• *Delivery Charges:* *FREE*
• *Grand Total:* *₹${totalAmount}*
*----------------------------------------*

Thank you for choosing Happy Family Restaurant! We are preparing your order now.`;

    // Target restaurant phone: +91 95179 89714
    const restaurantNumber = '9517989714';
    const waURL = `https://wa.me/91${restaurantNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Open WhatsApp securely
    window.open(waURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Cart Sidebar glass overlay */}
          <motion.div
            id="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 pointer-events-auto"
            onClick={onClose}
          />

          {/* Slider Drawer Panel */}
          <motion.div
            id="cart-sidebar-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.35 }}
            className={`fixed right-0 top-0 bottom-0 w-full sm:w-[500px] border-l shadow-2xl z-50 flex flex-col justify-between overflow-hidden theme-transition ${
              isLight
                ? 'bg-white border-neutral-200 text-neutral-800'
                : 'bg-neutral-950 border-neutral-900 text-white'
            }`}
          >
            {/* Drawer Header */}
            <div className={`p-6 border-b flex items-center justify-between theme-transition ${
              isLight ? 'border-neutral-100 bg-neutral-50/50' : 'border-neutral-900 bg-neutral-950'
            }`}>
              <div>
                <h2 className={`font-sans text-xl font-extrabold tracking-tight flex items-center gap-2 theme-transition ${
                  isLight ? 'text-neutral-950' : 'text-white'
                }`}>
                  <span>Your Shopping Cart</span>
                  {cartItems.length > 0 && (
                    <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/35 rounded-full text-xs font-mono font-bold text-amber-500">
                      {cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} Items
                    </span>
                  )}
                </h2>
                <p className="text-[10px] font-mono tracking-widest text-amber-500 uppercase mt-0.5">
                  Happy Family Restaurant
                </p>
              </div>
              <button
                id="cart-close-drawer-btn"
                onClick={onClose}
                className={`p-2 rounded-full cursor-pointer focus:outline-none theme-transition ${
                  isLight ? 'text-neutral-550 hover:bg-neutral-200 hover:text-neutral-900' : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
                aria-label="Close Shopping Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Container (Items list & customer form) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
              
              {/* CART ITEMS LIST */}
              {cartItems.length > 0 ? (
                <div className="space-y-4" id="cart-items-container">
                  <div className={`flex items-center justify-between pb-2 border-b theme-transition ${
                    isLight ? 'border-neutral-100' : 'border-neutral-900'
                  }`}>
                    <span className={`text-xs font-mono font-semibold uppercase ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>Selected Dishes</span>
                    <button
                      id="cart-clear-all-btn"
                      onClick={onClearCart}
                      className="text-xs font-semibold text-red-500 hover:text-red-650 transition-colors flex items-center gap-1 cursor-pointer focus:outline-none"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear All</span>
                    </button>
                  </div>
                  
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      id={`cart-item-${item.id}`}
                      className={`flex items-center gap-4 p-3 border rounded-xl theme-transition ${
                        isLight
                          ? 'bg-neutral-50/60 border-neutral-100 hover:bg-white shadow-sm'
                          : 'bg-neutral-900 border-neutral-850'
                      }`}
                    >
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        className={`w-16 h-16 object-cover rounded-lg border theme-transition ${
                          isLight ? 'border-neutral-200' : 'border-neutral-800'
                        }`}
                        onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80" }}
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-1">
                          <h4 className={`font-sans text-sm font-bold leading-tight line-clamp-1 theme-transition ${
                            isLight ? 'text-neutral-900' : 'text-white'
                          }`}>
                            {item.menuItem.name}
                          </h4>
                          <span className={`font-mono text-sm font-bold ${isLight ? 'text-amber-700' : 'text-amber-500'}`}>
                            ₹{item.menuItem.price * item.quantity}
                          </span>
                        </div>
                        <p className={`text-[10px] theme-transition ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>₹{item.menuItem.price} each</p>

                        <div className="flex items-center justify-between mt-2">
                          {/* Inner Quantity toggles */}
                          <div className={`flex items-center rounded-lg p-0.5 border theme-transition ${
                            isLight ? 'bg-white border-neutral-200' : 'bg-neutral-950 border-neutral-800'
                          }`}>
                            <button
                              id={`cart-qty-dec-${item.id}`}
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateQuantity(item.id, item.quantity - 1);
                                } else {
                                  onRemoveItem(item.id);
                                }
                              }}
                              className="p-1 hover:text-amber-500 rounded cursor-pointer transition-colors"
                            >
                              <Minus className="w-3 h-3 text-neutral-500" />
                            </button>
                            <span className={`w-6 text-center font-mono text-xs font-semibold theme-transition ${
                              isLight ? 'text-neutral-800' : 'text-white'
                            }`}>
                              {item.quantity}
                            </span>
                            <button
                              id={`cart-qty-inc-${item.id}`}
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:text-amber-500 rounded cursor-pointer transition-colors"
                            >
                              <Plus className="w-3 h-3 text-neutral-500" />
                            </button>
                          </div>

                          {/* Delete Item completely */}
                          <button
                            id={`cart-delete-btn-${item.id}`}
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1.5 text-neutral-450 hover:text-red-500 hover:bg-neutral-100 rounded-lg cursor-pointer transition-all"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Empty Cart block */
                <div className="text-center py-12" id="cart-drawer-empty">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border theme-transition ${
                    isLight ? 'bg-neutral-50 border-neutral-150 text-neutral-400' : 'bg-neutral-900 border-neutral-850 text-neutral-600'
                  }`}>
                    <Trash2 className="w-8 h-8" />
                  </div>
                  <h3 className={`font-sans text-base font-bold mb-1 theme-transition ${isLight ? 'text-neutral-950' : 'text-white'}`}>Your Cart is Empty</h3>
                  <p className={`font-sans text-xs font-light max-w-xs mx-auto mb-6 theme-transition ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    Add delicious hot biryani, cheesy pizzas, or crispy lollipops from our digital menu to load up.
                  </p>
                  <button
                    id="cart-continue-browse-btn"
                    onClick={onClose}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-extrabold rounded-xl text-xs transition-all cursor-pointer focus:outline-none"
                  >
                    Browse Digital Menu
                  </button>
                </div>
              )}

              {/* CUSTOMER INFORMATION DETAILS CHECKOUT FORM */}
              {cartItems.length > 0 && (
                <div className={`pt-6 border-t theme-transition ${isLight ? 'border-neutral-100' : 'border-neutral-900'}`} id="checkout-form-container">
                  <h3 className={`font-sans text-sm font-bold tracking-tight uppercase flex items-center gap-2 mb-1.5 theme-transition ${
                    isLight ? 'text-neutral-950' : 'text-white'
                  }`}>
                    <CheckSquare className="w-4 h-4 text-amber-500" />
                    <span>Delivery &amp; Customer Details</span>
                  </h3>
                  <p className={`text-xs font-light mb-6 theme-transition ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                    Place your order instantly. Complete this short form to auto-generate your exact delivery address in WhatsApp.
                  </p>

                  <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                    {/* Customer Name */}
                    <div>
                      <label htmlFor="form-name" className={`block text-xs font-bold mb-1.5 uppercase tracking-wider theme-transition ${
                        isLight ? 'text-neutral-600' : 'text-neutral-400'
                      }`}>
                        Full Name *
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all ${
                          isLight
                            ? 'bg-neutral-50 border-neutral-250 text-neutral-800 placeholder-neutral-400 focus:bg-white focus:border-amber-400'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-200 placeholder-neutral-600 focus:border-amber-500/50'
                        } ${errors.name ? 'border-red-500/60 focus:border-red-500' : ''}`}
                      />
                      {errors.name && <span className="block text-[11px] text-red-500 mt-1">{errors.name}</span>}
                    </div>

                    {/* Customer Mobile Number */}
                    <div>
                      <label htmlFor="form-phone" className={`block text-xs font-bold mb-1.5 uppercase tracking-wider theme-transition ${
                        isLight ? 'text-neutral-600' : 'text-neutral-400'
                      }`}>
                        Mobile Number *
                      </label>
                      <input
                        id="form-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="9517989714"
                        className={`w-full px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all ${
                          isLight
                            ? 'bg-neutral-50 border-neutral-250 text-neutral-800 placeholder-neutral-400 focus:bg-white focus:border-amber-400'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-200 placeholder-neutral-600 focus:border-amber-500/50'
                        } ${errors.phone ? 'border-red-500/60 focus:border-red-500' : ''}`}
                      />
                      {errors.phone && <span className="block text-[11px] text-red-500 mt-1">{errors.phone}</span>}
                    </div>

                    {/* Delivery Address */}
                    <div>
                      <label htmlFor="form-address" className={`block text-xs font-bold mb-1.5 uppercase tracking-wider theme-transition ${
                        isLight ? 'text-neutral-600' : 'text-neutral-400'
                      }`}>
                        Delivery Address *
                      </label>
                      <textarea
                        id="form-address"
                        name="address"
                        rows={3}
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Flat no., Street Name, Colony, Jagdishpur, Bihar"
                        className={`w-full px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all resize-none ${
                          isLight
                            ? 'bg-neutral-50 border-neutral-250 text-neutral-800 placeholder-neutral-400 focus:bg-white focus:border-amber-400'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-200 placeholder-neutral-600 focus:border-amber-500/50'
                        } ${errors.address ? 'border-red-500/60 focus:border-red-500' : ''}`}
                      />
                      {errors.address && <span className="block text-[11px] text-red-500 mt-1">{errors.address}</span>}
                    </div>

                    {/* Landmark */}
                    <div>
                      <label htmlFor="form-landmark" className={`block text-xs font-bold mb-1.5 uppercase tracking-wider theme-transition ${
                        isLight ? 'text-neutral-600' : 'text-neutral-400'
                      }`}>
                        Nearby Landmark *
                      </label>
                      <input
                        id="form-landmark"
                        type="text"
                        name="landmark"
                        value={formData.landmark}
                        onChange={handleInputChange}
                        placeholder="Opposite Jagdishpur Post Office"
                        className={`w-full px-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all ${
                          isLight
                            ? 'bg-neutral-50 border-neutral-250 text-neutral-800 placeholder-neutral-400 focus:bg-white focus:border-amber-400'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-200 placeholder-neutral-600 focus:border-amber-500/50'
                        } ${errors.landmark ? 'border-red-500/60 focus:border-red-500' : ''}`}
                      />
                      {errors.landmark && <span className="block text-[11px] text-red-500 mt-1">{errors.landmark}</span>}
                    </div>

                    <button type="submit" className="hidden" aria-hidden="true" />
                  </form>
                </div>
              )}
            </div>

            {/* Drawer Footer controls */}
            {cartItems.length > 0 && (
              <div className={`p-6 border-t theme-transition ${
                isLight ? 'border-neutral-200 bg-neutral-50' : 'border-neutral-900 bg-neutral-950/95'
              } space-y-4`}>
                <div className="flex items-center justify-between font-sans">
                  <span className={`text-sm font-medium ${isLight ? 'text-neutral-600' : 'text-neutral-400'}`}>Calculated Total:</span>
                  <span className={`text-2xl font-extrabold font-mono ${isLight ? 'text-amber-700' : 'text-amber-500'}`}>₹{totalAmount}</span>
                </div>
                
                <p className={`text-[10px] text-center font-light ${isLight ? 'text-neutral-500' : 'text-neutral-400'}`}>
                  Free and ultra-fast 24-hours delivery in Jagdishpur, Bihar region. (Min ₹100 order)
                </p>

                <button
                  id="checkout-send-whatsapp-btn"
                  onClick={handlePlaceOrder}
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-sans text-sm font-extrabold rounded-xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 tracking-wide focus:outline-none"
                >
                  <MessageSquare className="w-4 h-4 fill-neutral-950" />
                  <span>Place Order on WhatsApp</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

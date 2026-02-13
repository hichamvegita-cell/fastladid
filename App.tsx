
import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, Phone, MessageCircle, Menu as MenuIcon, X, ChevronRight, Star, Clock, Truck, MapPin, ShieldCheck, Edit, Trash2, Plus, ArrowLeft, Heart, Users, Mail } from 'lucide-react';
import { Language, Product, CartItem, Review } from './types';
import { INITIAL_PRODUCTS, TRANSLATIONS, WHATSAPP_NUMBER, PHONE_NUMBER, EMAIL_ADDRESS, REVIEWS, BUSINESS_HOURS } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('fr');
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('fastladid_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ name: '', address: '', phone: '', payment: 'cod' });

  useEffect(() => {
    localStorage.setItem('fastladid_products', JSON.stringify(products));
  }, [products]);

  const t = (key: string) => TRANSLATIONS[key]?.[lang] || key;

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const isRTL = lang === 'ar';

  const toggleLang = () => setLang(prev => prev === 'fr' ? 'ar' : 'fr');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1, selectedOptions: [], totalPrice: product.price }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleWhatsAppOrder = () => {
    const itemsText = cart.map(item => `${item.quantity}x ${lang === 'ar' ? item.product.name_ar : item.product.name_fr}`).join('%0A');
    const message = `*Nouvelle Commande - Fast Ladid*%0A%0A*Client:* ${checkoutForm.name}%0A*Tél:* ${checkoutForm.phone}%0A*Adresse:* ${checkoutForm.address}%0A*Paiement:* ${checkoutForm.payment === 'cod' ? 'Cash on Delivery' : 'Online'}%0A%0A*Produits:*%0A${itemsText}%0A%0A*Total:* ${cartTotal} DH%0A*(Livraison Gratuite)*`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${message}`, '_blank');
  };

  const isStoreOpen = () => {
    const now = new Date();
    const [openH, openM] = BUSINESS_HOURS.open.split(':').map(Number);
    const [closeH, closeM] = BUSINESS_HOURS.close.split(':').map(Number);
    const currentH = now.getHours();
    const currentM = now.getMinutes();
    const currentTotal = currentH * 60 + currentM;
    const openTotal = openH * 60 + openM;
    const closeTotal = closeH * 60 + closeM;
    return currentTotal >= openTotal && currentTotal < closeTotal;
  };

  const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name_fr} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {product.category === 'combo' && (
            <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase shadow-lg">Combo</span>
          )}
          {product.isSpicy && (
            <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase shadow-lg">Spicy 🔥</span>
          )}
        </div>
      </div>
      <div className="p-4 flex flex-col h-auto">
        <div className="flex justify-between items-start mb-2">
          <h3 className={`text-lg font-bold text-gray-800 ${isRTL ? 'text-right' : 'text-left'}`}>
            {lang === 'ar' ? product.name_ar : product.name_fr}
          </h3>
          <span className="text-orange-600 font-black whitespace-nowrap bg-orange-50 px-2 py-1 rounded-lg text-sm">{product.price} DH</span>
        </div>
        <p className={`text-gray-500 text-xs mb-4 line-clamp-2 h-8 ${isRTL ? 'text-right' : 'text-left'}`}>
          {lang === 'ar' ? product.description_ar : product.description_fr}
        </p>
        <button 
          onClick={() => addToCart(product)}
          className="mt-auto w-full bg-orange-500 hover:bg-orange-600 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all font-bold text-sm shadow-md hover:shadow-orange-200 active:scale-95"
        >
          <Plus size={16} />
          {t('add_to_cart')}
        </button>
      </div>
    </div>
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen ${isRTL ? 'rtl' : ''} transition-all duration-300 overflow-x-hidden`}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-40 border-b border-gray-100 px-4 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-black text-orange-600 tracking-tighter cursor-pointer flex items-center gap-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xl">L</div>
              <span className="hidden sm:inline">FAST LADID</span>
            </h1>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 font-bold text-gray-700 uppercase text-xs tracking-wider">
            <button onClick={() => scrollTo('menu')} className="hover:text-orange-600 transition-colors">{t('categories')}</button>
            <button onClick={() => scrollTo('about')} className="hover:text-orange-600 transition-colors">{t('about')}</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-orange-600 transition-colors">{t('reviews')}</button>
            <button onClick={() => scrollTo('location')} className="hover:text-orange-600 transition-colors">{t('location')}</button>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={toggleLang} className="bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-[10px] font-black text-gray-700 uppercase tracking-widest transition-colors">
              {lang === 'fr' ? 'العربية' : 'Français'}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-full transition-all"
            >
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] w-5 h-5 flex items-center justify-center rounded-full font-black animate-bounce shadow-md">
                  {cart.length}
                </span>
              )}
            </button>
            <button onClick={() => setIsAdmin(!isAdmin)} className="p-2 text-gray-300 hover:text-gray-500 transition-colors">
              <ShieldCheck size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/20"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl animate-fade-in-up">
          <div className="flex justify-center gap-3 mb-8">
            <div className="bg-green-500 text-white px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg shadow-green-500/20">
              <Truck size={14} /> {t('free_delivery')}
            </div>
            <div className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg shadow-orange-500/20">
              <Clock size={14} /> {t('fast_delivery')}
            </div>
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white mb-6 leading-[1.1] drop-shadow-2xl">
            {t('hero_title')}
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-10 drop-shadow-lg font-medium opacity-90">
            {t('hero_subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollTo('menu')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-2xl text-lg font-black shadow-xl transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 hover:shadow-orange-500/40"
            >
              <ShoppingCart size={20} />
              {t('order_now')}
            </button>
            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="bg-white hover:bg-gray-100 text-gray-900 px-10 py-4 rounded-2xl text-lg font-black shadow-xl transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Phone size={20} />
              {PHONE_NUMBER}
            </a>
          </div>
          {isStoreOpen() ? (
            <p className="mt-10 text-green-400 font-black flex items-center justify-center gap-2.5 animate-pulse text-sm">
              <span className="w-2.5 h-2.5 bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"></span>
              {t('is_open')}
            </p>
          ) : (
            <p className="mt-10 text-red-400 font-black text-sm uppercase tracking-widest">
              {t('is_closed')} ({BUSINESS_HOURS.open} - {BUSINESS_HOURS.close})
            </p>
          )}
        </div>
      </section>

      {/* Commitment Section */}
      <section id="about" className="py-20 bg-white px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-[0.03] text-orange-500 -z-10 transform translate-x-1/2 -translate-y-1/2">
           <Heart size={400} />
        </div>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant Service" 
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div className="md:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 text-orange-500 font-black text-xs uppercase tracking-widest bg-orange-50 px-4 py-2 rounded-full">
              <Users size={14} />
              {t('about')}
            </div>
            <h2 className={`text-4xl font-black text-gray-900 leading-tight ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('commitment_title')}
            </h2>
            <p className={`text-xl text-gray-600 leading-relaxed font-medium ${isRTL ? 'text-right' : 'text-left'}`}>
              {t('commitment_text')}
            </p>
            <div className="pt-4 flex gap-8">
               <div className="text-center">
                  <div className="text-3xl font-black text-orange-500 mb-1">40+</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Produits</div>
               </div>
               <div className="text-center">
                  <div className="text-3xl font-black text-orange-500 mb-1">30min</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Livraison</div>
               </div>
               <div className="text-center">
                  <div className="text-3xl font-black text-orange-500 mb-1">5/5</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Avis</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Filter */}
      <section id="menu" className="py-10 bg-gray-50/50 backdrop-blur-md sticky top-[68px] z-30 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scroll-hide">
          <div className="flex gap-3 min-w-max pb-2 justify-center">
            {['all', 'pizza', 'burger', 'taco', 'shawarma', 'combo'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border-2 shadow-sm ${
                  selectedCategory === cat 
                  ? 'bg-orange-500 border-orange-500 text-white shadow-orange-200' 
                  : 'bg-white border-white text-gray-400 hover:border-orange-200 hover:text-gray-600'
                }`}
              >
                {t(cat)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-orange-50/30 py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4">{t('reviews')}</h2>
          <div className="flex justify-center gap-1 mb-16">
             {[...Array(5)].map((_, i) => <Star key={i} size={24} className="fill-yellow-400 text-yellow-400" />)}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map(review => (
              <div key={review.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-orange-900/5 text-left transform hover:-translate-y-2 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'} />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-8 text-lg font-medium leading-relaxed">"{review.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center font-black text-orange-600 uppercase">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-black text-gray-900">{review.name}</div>
                    <div className="text-xs text-gray-400 font-bold uppercase tracking-widest">{review.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map/Location */}
      <section id="location" className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-gray-900 leading-tight">{t('location')}</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-orange-50 text-orange-500 rounded-2xl"><MapPin /></div>
                <div>
                  <p className="text-xl font-bold text-gray-800">Meknès, Maroc</p>
                  <p className="text-gray-500">Avenue Mohammed V, Ville Nouvelle, 50000</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="p-3 bg-green-50 text-green-500 rounded-2xl"><Clock /></div>
                <div>
                  <p className="text-xl font-bold text-gray-800">{t('all')}</p>
                  <p className="text-gray-500">{BUSINESS_HOURS.open} - {BUSINESS_HOURS.close}</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <div className="p-3 bg-blue-50 text-blue-500 rounded-2xl"><Phone /></div>
                <div>
                  <p className="text-xl font-bold text-gray-800">{t('phone')}</p>
                  <p className="text-gray-500">{PHONE_NUMBER}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[500px] rounded-[3rem] overflow-hidden shadow-2xl relative border-8 border-white">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.4497332210636!2d-5.5562!3d33.8935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd9f8b484d33a691%3A0x6b30f8a846f7f38d!2sVille%20Nouvelle%2C%20Mekn%C3%A8s!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-20 px-4 border-t border-gray-800 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xl">L</div>
              FAST LADID
            </h2>
            <p className="text-sm leading-relaxed">{t('hero_subtitle')}</p>
            <div className="flex gap-4">
               {[1,2,3].map(i => <div key={i} className="w-10 h-10 bg-gray-800 rounded-xl hover:bg-orange-500 transition-colors flex items-center justify-center text-white cursor-pointer"><ChevronRight size={16} /></div>)}
            </div>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 uppercase tracking-widest text-sm">{t('categories')}</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['Pizza', 'Burger', 'Taco', 'Shawarma'].map(c => <li key={c} className="hover:text-orange-500 transition-colors cursor-pointer">{c}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['À Propos', 'Menu', 'Livraison', 'Contact'].map(n => <li key={n} className="hover:text-orange-500 transition-colors cursor-pointer">{n}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <div className="space-y-4 text-sm">
              <p className="flex items-center gap-2"><Phone size={14} className="text-orange-500" /> {PHONE_NUMBER}</p>
              <a href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`} target="_blank" className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                <MessageCircle size={14} className="text-orange-500" /> 
                <span>WhatsApp Direct: {PHONE_NUMBER} – click to chat instantly</span>
              </a>
              <a href={`mailto:${EMAIL_ADDRESS}`} className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                <Mail size={14} className="text-orange-500" /> {EMAIL_ADDRESS}
              </a>
              <p className="flex items-center gap-2"><MapPin size={14} className="text-orange-500" /> Meknès, Ville Nouvelle</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-gray-800 text-center text-xs font-bold uppercase tracking-widest">
            &copy; 2024 Fast Ladid Meknes. Created for the best taste.
        </div>
      </footer>

      {/* Fixed UI Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="bg-white text-gray-900 p-4 rounded-2xl shadow-2xl hover:scale-110 transition-transform border border-gray-100 group"
        >
          <Phone className="group-hover:text-orange-500" />
        </a>
        <a 
          href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`}
          target="_blank"
          className="bg-green-500 text-white p-4 rounded-2xl shadow-2xl hover:scale-110 transition-transform hover:shadow-green-500/30"
        >
          <MessageCircle />
        </a>
      </div>

      {/* Mobile Sticky Order Now */}
      {!isCartOpen && cart.length > 0 && (
        <div className="fixed bottom-0 w-full p-4 md:hidden z-40 bg-gradient-to-t from-white via-white/95 to-transparent">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-orange-600 text-white py-4 rounded-2xl shadow-xl flex items-center justify-between px-8 font-black text-lg animate-slide-up"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart size={22} />
              <span className="text-sm uppercase tracking-widest">{cart.length} items</span>
            </div>
            <span className="font-black">{cartTotal} DH</span>
          </button>
        </div>
      )}

      {/* Sidebar Cart */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className={`relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-left`}>
            <div className="p-8 border-b flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                  <ShoppingCart className="text-orange-500" />
                  {t('cart')}
                </h2>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Vos délices sélectionnés</p>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2.5 hover:bg-gray-100 rounded-full transition-colors">
                <X />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-300">
                  <div className="w-24 h-24 bg-gray-50 rounded-[2rem] flex items-center justify-center mb-6">
                    <ShoppingCart size={40} />
                  </div>
                  <p className="text-xl font-black uppercase tracking-widest">Panier Vide</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); scrollTo('menu'); }}
                    className="mt-6 text-orange-500 font-bold uppercase text-xs tracking-widest hover:underline"
                  >
                    Découvrir le menu
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.product.id} className="flex gap-5 bg-gray-50/50 p-4 rounded-3xl items-center border border-gray-100">
                    <img src={item.product.image} alt={item.product.name_fr} className="w-24 h-24 object-cover rounded-2xl shadow-sm" />
                    <div className="flex-1 space-y-2">
                      <h4 className="font-black text-gray-900 text-lg leading-tight">{lang === 'ar' ? item.product.name_ar : item.product.name_fr}</h4>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4 bg-white p-1.5 rounded-xl border border-gray-100">
                           <button 
                             onClick={() => {
                               if (item.quantity > 1) {
                                  setCart(cart.map(i => i.product.id === item.product.id ? { ...i, quantity: i.quantity - 1 } : i));
                               } else {
                                  removeFromCart(item.product.id);
                               }
                             }}
                             className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-50 text-gray-400 font-black"
                           >-</button>
                           <span className="font-black text-sm">{item.quantity}</span>
                           <button 
                             onClick={() => setCart(cart.map(i => i.product.id === item.product.id ? { ...i, quantity: i.quantity + 1 } : i))}
                             className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-50 text-orange-500 font-black"
                           >+</button>
                        </div>
                        <span className="font-black text-gray-900">{item.product.price * item.quantity} DH</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-8 border-t bg-white space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-400 font-bold text-xs uppercase tracking-widest">
                    <span>Sous-total</span>
                    <span>{cartTotal} DH</span>
                  </div>
                  <div className="flex justify-between text-green-500 font-bold text-xs uppercase tracking-widest">
                    <span>Livraison</span>
                    <span>Gratuit</span>
                  </div>
                  <div className="flex justify-between text-2xl font-black text-gray-900 pt-2 border-t border-dashed border-gray-200">
                    <span>Total</span>
                    <span>{cartTotal} DH</span>
                  </div>
                </div>

                {!showCheckout ? (
                  <button 
                    onClick={() => setShowCheckout(true)}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-[2rem] font-black text-lg shadow-xl shadow-orange-500/20 active:scale-95 transition-all"
                  >
                    {t('checkout')}
                  </button>
                ) : (
                  <div className="space-y-4 animate-fade-in">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder={t('name')} 
                        className={`w-full p-4 rounded-2xl bg-gray-50 border-0 focus:ring-2 focus:ring-orange-500 transition-all font-bold ${isRTL ? 'text-right' : ''}`}
                        onChange={(e) => setCheckoutForm({...checkoutForm, name: e.target.value})}
                      />
                    </div>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder={t('phone')} 
                        className={`w-full p-4 rounded-2xl bg-gray-50 border-0 focus:ring-2 focus:ring-orange-500 transition-all font-bold ${isRTL ? 'text-right' : ''}`}
                        onChange={(e) => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                      />
                    </div>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder={t('address')} 
                        className={`w-full p-4 rounded-2xl bg-gray-50 border-0 focus:ring-2 focus:ring-orange-500 transition-all font-bold ${isRTL ? 'text-right' : ''}`}
                        onChange={(e) => setCheckoutForm({...checkoutForm, address: e.target.value})}
                      />
                    </div>
                    <div className="flex gap-3">
                       <button 
                         className={`flex-1 py-4 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${checkoutForm.payment === 'cod' ? 'bg-orange-50 border-orange-500 text-orange-600' : 'bg-white border-gray-100 text-gray-400'}`}
                         onClick={() => setCheckoutForm({...checkoutForm, payment: 'cod'})}
                       >{t('cod')}</button>
                       <button 
                         className={`flex-1 py-4 rounded-2xl border-2 font-black text-xs uppercase tracking-widest transition-all ${checkoutForm.payment === 'online' ? 'bg-orange-50 border-orange-500 text-orange-600' : 'bg-white border-gray-100 text-gray-400'}`}
                         onClick={() => setCheckoutForm({...checkoutForm, payment: 'online'})}
                       >{t('online')}</button>
                    </div>
                    <button 
                      onClick={handleWhatsAppOrder}
                      disabled={!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address}
                      className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white py-5 rounded-[2rem] font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-green-500/20 active:scale-95 transition-all mt-4"
                    >
                      <MessageCircle /> {t('order_now')}
                    </button>
                    <button 
                      onClick={() => setShowCheckout(false)}
                      className="w-full text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-2"
                    >
                      <ArrowLeft size={10} className="inline mr-1" /> Retour au panier
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Admin Dashboard */}
      {isAdmin && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-gray-50 flex flex-col p-6 animate-fade-in">
          <div className="max-w-4xl mx-auto w-full">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter">ADMIN PANEL</h2>
              <button onClick={() => setIsAdmin(false)} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 hover:bg-red-50 hover:text-red-500 transition-colors"><X /></button>
            </div>

            <div className="space-y-8 pb-20">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100">
                 <h3 className="text-2xl font-black mb-6 flex items-center gap-2">
                   <div className="w-2 h-8 bg-orange-500 rounded-full"></div>
                   {t('add_product')}
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="text" placeholder="Name (FR)" className="p-4 bg-gray-50 border-0 rounded-2xl font-bold focus:ring-2 focus:ring-orange-500" />
                    <input type="text" placeholder="Name (AR)" className="p-4 bg-gray-50 border-0 rounded-2xl font-bold focus:ring-2 focus:ring-orange-500" />
                    <input type="number" placeholder="Price (DH)" className="p-4 bg-gray-50 border-0 rounded-2xl font-bold focus:ring-2 focus:ring-orange-500" />
                    <select className="p-4 bg-gray-50 border-0 rounded-2xl font-bold focus:ring-2 focus:ring-orange-500">
                      <option value="pizza">Pizza</option>
                      <option value="burger">Burger</option>
                      <option value="taco">Taco</option>
                      <option value="shawarma">Shawarma</option>
                      <option value="combo">Combo</option>
                    </select>
                 </div>
                 <button className="mt-8 bg-gray-900 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-orange-600 transition-colors shadow-lg active:scale-95">
                   {t('save')}
                 </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {products.map(p => (
                  <div key={p.id} className="bg-white p-5 rounded-[2rem] flex items-center justify-between shadow-md border border-gray-50 group hover:border-orange-100 transition-colors">
                    <div className="flex items-center gap-5">
                      <img src={p.image} className="w-20 h-20 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                      <div>
                        <div className="font-black text-lg text-gray-900">{lang === 'ar' ? p.name_ar : p.name_fr}</div>
                        <div className="text-orange-600 font-black text-sm">{p.price} DH</div>
                        <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-1">{p.category}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <button className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-colors"><Edit size={20} /></button>
                       <button 
                        onClick={() => setProducts(products.filter(item => item.id !== p.id))}
                        className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-colors"
                       >
                        <Trash2 size={20} />
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Animations Style */}
      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-left { animation: slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-slide-up { animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-fade-in { animation: fadeIn 0.4s ease-out; }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        
        .rtl { font-family: 'Cairo', sans-serif !important; }
      `}</style>
    </div>
  );
};

export default App;

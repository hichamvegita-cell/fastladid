
import { Product, Translation, Review } from './types';

export const BUSINESS_HOURS = { open: '09:00', close: '23:00' };
export const WHATSAPP_NUMBER = '+212721248411';
export const PHONE_NUMBER = '0721248411';
export const EMAIL_ADDRESS = 'hichallfrda3@gmail.com';

export const TRANSLATIONS: Translation = {
  hero_title: { fr: 'Le goût authentique du Fast-Food à Meknès', ar: 'المذاق الأصلي للأكل السريع بمكناس' },
  hero_subtitle: { fr: 'Pizza, Burger, Shawarma et Tacos préparés avec passion.', ar: 'بيتزا، برجر، شاورما وطاكوس محضر بكل حب.' },
  order_now: { fr: 'Commander Maintenant', ar: 'اطلب الآن' },
  view_menu: { fr: 'Voir le Menu', ar: 'رؤية القائمة' },
  free_delivery: { fr: 'Livraison Gratuite', ar: 'توصيل مجاني' },
  fast_delivery: { fr: '30 Minutes', ar: '30 دقيقة' },
  categories: { fr: 'Nos Catégories', ar: 'أصنافنا' },
  all: { fr: 'Tout', ar: 'الكل' },
  pizza: { fr: 'Pizza', ar: 'بيتزا' },
  burger: { fr: 'Burger', ar: 'برجر' },
  shawarma: { fr: 'Shawarma', ar: 'شاورما' },
  taco: { fr: 'Taco', ar: 'طاكوس' },
  combo: { fr: 'Menus / Combos', ar: 'وجبات كومبو' },
  add_to_cart: { fr: 'Ajouter au panier', ar: 'أضف إلى السلة' },
  cart: { fr: 'Panier', ar: 'السلة' },
  total: { fr: 'Total', ar: 'المجموع' },
  checkout: { fr: 'Passer la commande', ar: 'إتمام الطلب' },
  name: { fr: 'Nom complet', ar: 'الاسم الكامل' },
  address: { fr: 'Adresse de livraison', ar: 'عنوان التوصيل' },
  phone: { fr: 'Téléphone', ar: 'رقم الهاتف' },
  payment_method: { fr: 'Mode de paiement', ar: 'طريقة الدفع' },
  cod: { fr: 'Paiement à la livraison', ar: 'الدفع عند الاستلام' },
  online: { fr: 'Paiement en ligne', ar: 'الدفع عبر الإنترنت' },
  reviews: { fr: 'Avis de nos clients', ar: 'آراء زبنائنا' },
  location: { fr: 'Notre Emplacement', ar: 'موقعنا' },
  admin: { fr: 'Administration', ar: 'لوحة التحكم' },
  save: { fr: 'Enregistrer', ar: 'حفظ' },
  edit: { fr: 'Modifier', ar: 'تعديل' },
  delete: { fr: 'Supprimer', ar: 'حذف' },
  add_product: { fr: 'Ajouter un produit', ar: 'إضافة منتج' },
  is_open: { fr: 'Nous sommes ouverts', ar: 'نحن مفتوحون الآن' },
  is_closed: { fr: 'Fermé actuellement', ar: 'مغلق حاليا' },
  about: { fr: 'À Propos', ar: 'من نحن' },
  commitment_title: { fr: 'Notre Engagement', ar: 'التزامنا' },
  commitment_text: { 
    fr: 'Notre site web présente un design moderne et attrayant, et notre restaurant est reconnu pour son excellent service client. Notre équipe est toujours déterminée à offrir la meilleure expérience à nos clients et reste à votre entière disposition pour toute demande ou commande.',
    ar: 'يتميز موقعنا الإلكتروني بتصميم عصري وجذاب، ويشتهر مطعمنا بخدمة العملاء الممتازة. يلتزم فريقنا دائما بتقديم أفضل تجربة لعملائنا ويبقى تحت تصرفكم لأي استفسار أو طلب.'
  }
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p_simple_new',
    name_fr: 'Pizza simple',
    name_ar: 'بيتزا عادية',
    description_fr: 'Une pizza classique avec une sauce tomate riche et de la mozzarella fondante.',
    description_ar: 'بيتزا كلاسيكية مع صلصة طماطم غنية وموزاريلا.',
    price: 25,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'p_royal_new',
    name_fr: 'Pizza Royal',
    name_ar: 'بيتزا رويال',
    description_fr: 'Garnie d\'ingrédients de premier choix pour une expérience royale.',
    description_ar: 'محضرة بمكونات مختارة لتجربة ملكية بامتياز.',
    price: 30,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 't_frites_new',
    name_fr: 'Tacos Frites',
    name_ar: 'طاكوس فريت',
    description_fr: 'Le mélange parfait de croustillant et de saveur dans un pain taco.',
    description_ar: 'مزيج مثالي من القرمشة والنكهة في خبز الطاكوس.',
    price: 15,
    category: 'taco',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 't_poulet_new',
    name_fr: 'Tacos Poulet',
    name_ar: 'طاكوس دجاج',
    description_fr: 'Poulet mariné grillé avec notre sauce secrète Ladid.',
    description_ar: 'دجاج متبل مشوي مع صلصة لذيذ السرية.',
    price: 20,
    category: 'taco',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80'
  }
];

export const REVIEWS: Review[] = [
  { id: 'r1', name: 'Yassine M.', rating: 5, comment: 'Meilleure pizza à Meknès ! Livraison rapide.', date: '2024-03-20' },
  { id: 'r2', name: 'Sara L.', rating: 5, comment: 'Le burger est incroyable, très juteux.', date: '2024-03-18' },
  { id: 'r3', name: 'Ahmed K.', rating: 4, comment: 'Bon service, produits frais.', date: '2024-03-15' }
];

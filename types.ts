
export type Language = 'fr' | 'ar';

export interface ProductOption {
  id: string;
  name_fr: string;
  name_ar: string;
  price: number;
}

export interface Product {
  id: string;
  name_fr: string;
  name_ar: string;
  description_fr: string;
  description_ar: string;
  price: number;
  category: 'pizza' | 'burger' | 'shawarma' | 'taco' | 'combo';
  image: string;
  options?: ProductOption[];
  isSpicy?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions: string[]; // IDs of options
  totalPrice: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface BusinessHours {
  open: string;
  close: string;
}

export interface Translation {
  [key: string]: {
    fr: string;
    ar: string;
  };
}

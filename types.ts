
export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Sherwani' | 'Suit' | 'Tuxedo' | 'Indo-Western';
  description: string;
  image: string;
  colors: string[];
  sizes: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface UserPreferences {
  theme: string;
  occasion: string;
  budget: string;
}

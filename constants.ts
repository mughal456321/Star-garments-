
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Velvet Sherwani',
    price: 1299,
    category: 'Sherwani',
    description: 'Deep navy velvet with intricate silver zardozi work. Perfect for the modern maharaja.',
    image: 'https://picsum.photos/id/101/800/1000',
    colors: ['Navy', 'Emerald', 'Burgundy'],
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: '2',
    name: 'Midnight Silk Tuxedo',
    price: 1599,
    category: 'Tuxedo',
    description: 'A sharp, slim-fit tuxedo in Italian silk with satin lapels. Timeless elegance.',
    image: 'https://picsum.photos/id/102/800/1000',
    colors: ['Black', 'Midnight Blue'],
    sizes: ['M', 'L', 'XL']
  },
  {
    id: '3',
    name: 'Champagne Indo-Western',
    price: 899,
    category: 'Indo-Western',
    description: 'A fusion of East and West, featuring asymmetrical cuts and gold embroidery.',
    image: 'https://picsum.photos/id/103/800/1000',
    colors: ['Champagne', 'Ivory'],
    sizes: ['S', 'M', 'L']
  },
  {
    id: '4',
    name: 'Classic Charcoal 3-Piece',
    price: 749,
    category: 'Suit',
    description: 'The ultimate wedding guest or reception suit. Modern tailored fit.',
    image: 'https://picsum.photos/id/104/800/1000',
    colors: ['Charcoal', 'Light Grey'],
    sizes: ['M', 'L', 'XL', 'XXL']
  },
  {
    id: '5',
    name: 'Imperial Gold Sherwani',
    price: 2199,
    category: 'Sherwani',
    description: 'Heavily embellished wedding sherwani with hand-woven silk threads.',
    image: 'https://picsum.photos/id/105/800/1000',
    colors: ['Gold', 'Antique Cream'],
    sizes: ['M', 'L']
  },
  {
    id: '6',
    name: 'Velvet Lapel Dinner Jacket',
    price: 650,
    category: 'Tuxedo',
    description: 'Floral brocade pattern with velvet contrast. A statement piece.',
    image: 'https://picsum.photos/id/106/800/1000',
    colors: ['Black/Gold', 'Maroon/Black'],
    sizes: ['S', 'M', 'L']
  }
];

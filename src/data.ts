import { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Helado de Flan con Caramelo Casero',
    description: 'Helado cremoso con el sabor auténtico del flan casero y trozos de caramelo.',
    price: 8.50,
    image: 'https://picsum.photos/seed/flan-bucket-1/600/600',
    category: 'Ice Cream',
    size: '400ml'
  },
  {
    id: '2',
    name: 'Flan de Vainilla Clásico',
    description: 'Receta artesanal pura vainilla con caramelo líquido.',
    price: 12.00,
    image: 'https://picsum.photos/seed/flan-bucket-2/600/600',
    category: 'Classic',
    size: '400ml'
  },
  {
    id: '3',
    name: 'Helado de Flan con Dulce de Leche',
    description: 'Veteado con dulce de leche artesanal para los más dulces.',
    price: 8.50,
    image: 'https://picsum.photos/seed/flan-bucket-3/600/600',
    category: 'Ice Cream',
    size: '400ml'
  },
  {
    id: '4',
    name: 'Flan de Café Artesanal',
    description: 'Sabor intenso a café seleccionado en un flan suave.',
    price: 12.00,
    image: 'https://picsum.photos/seed/flan-bucket-4/600/600',
    category: 'Classic',
    size: '400ml'
  }
];

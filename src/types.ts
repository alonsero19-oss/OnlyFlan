export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'Classic' | 'Ice Cream' | 'Limited Edition';
  size: '400ml' | '1 Liter';
}

export interface CartItem extends Product {
  quantity: number;
}

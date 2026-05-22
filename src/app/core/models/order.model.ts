export interface CartItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
}

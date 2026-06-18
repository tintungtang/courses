export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  inventory: number;
  description: string;
};

export type CartItem = {
  productId: Product["id"];
  quantity: number;
  unitPrice: number;
};

export type OrderStatus = "Processing" | "Packed" | "Shipped";

export type Order = {
  id: string;
  customer: string;
  status: OrderStatus;
  total: number;
  placedAt: string;
  items: CartItem[];
};

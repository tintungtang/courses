export type ProductStockStatus = 'In stock' | 'Low stock' | 'Out of stock';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  stockStatus: ProductStockStatus;
}

export type OrderStatus =
  | 'Awaiting payment'
  | 'Processing'
  | 'Ready to ship'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  total: string;
  status: OrderStatus;
}

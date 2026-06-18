import type { Order, Product } from "@zones/types";

export const products: Product[] = [
  {
    id: "sku-1001",
    name: "Atlas Everyday Backpack",
    category: "Bags",
    price: 129,
    inventory: 42,
    description: "Weather-resistant storage with a laptop sleeve and modular pockets."
  },
  {
    id: "sku-1002",
    name: "Nimbus Running Jacket",
    category: "Apparel",
    price: 98,
    inventory: 18,
    description: "Lightweight shell with breathable panels for changing weather."
  },
  {
    id: "sku-1003",
    name: "Foundry Ceramic Mug",
    category: "Home",
    price: 26,
    inventory: 76,
    description: "Hand-finished stoneware mug with a comfortable oversized handle."
  }
];

export const orders: Order[] = [
  {
    id: "ord-24001",
    customer: "Avery Stone",
    status: "Processing",
    total: 227,
    placedAt: "2026-06-12",
    items: [
      { productId: "sku-1001", quantity: 1, unitPrice: 129 },
      { productId: "sku-1002", quantity: 1, unitPrice: 98 }
    ]
  },
  {
    id: "ord-24002",
    customer: "Mina Park",
    status: "Packed",
    total: 78,
    placedAt: "2026-06-13",
    items: [{ productId: "sku-1003", quantity: 3, unitPrice: 26 }]
  },
  {
    id: "ord-24003",
    customer: "Theo Nguyen",
    status: "Shipped",
    total: 129,
    placedAt: "2026-06-14",
    items: [{ productId: "sku-1001", quantity: 1, unitPrice: 129 }]
  }
];

export function getProducts() {
  return products;
}

export function getProductById(id: Product["id"]) {
  return products.find((product) => product.id === id);
}

export function getOrders() {
  return orders;
}

export function getOrderById(id: Order["id"]) {
  return orders.find((order) => order.id === id);
}

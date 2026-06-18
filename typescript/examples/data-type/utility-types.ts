type Product = {
  id: number;
  name: string;
  price: number;
  description?: string;
};

// Partial<T>: makes all properties optional.
const productUpdate: Partial<Product> = {
  price: 20,
};

// Required<T>: makes all properties required.
const completeProduct: Required<Product> = {
  id: 1,
  name: 'Keyboard',
  price: 45,
  description: 'Mechanical keyboard',
};

// Readonly<T>: prevents changing properties after creation.
const readonlyProduct: Readonly<Product> = {
  id: 2,
  name: 'Mouse',
  price: 25,
};

// readonlyProduct.price = 30; // Error: cannot assign to readonly property

// Pick<T, K>: creates a type with selected properties.
type ProductPreview = Pick<Product, 'id' | 'name'>;

const preview: ProductPreview = {
  id: 3,
  name: 'Monitor',
};

// Omit<T, K>: creates a type without selected properties.
type ProductWithoutDescription = Omit<Product, 'description'>;

const simpleProduct: ProductWithoutDescription = {
  id: 4,
  name: 'Laptop',
  price: 900,
};

// Record<K, T>: creates an object type with known keys and value type.
type ProductStock = Record<string, number>;

const stock: ProductStock = {
  keyboard: 10,
  mouse: 25,
  monitor: 8,
};

function createOrder(productId: number, quantity: number) {
  return {
    orderId: `ORDER-${productId}`,
    productId,
    quantity,
    createdAt: new Date(),
  };
}

// ReturnType<T>: gets the return type of a function.
type Order = ReturnType<typeof createOrder>;

const order: Order = createOrder(1, 2);

async function fetchProduct(): Promise<Product> {
  return {
    id: 5,
    name: 'Headset',
    price: 60,
  };
}

// Awaited<T>: gets the resolved value type from a Promise.
type FetchedProduct = Awaited<ReturnType<typeof fetchProduct>>;

async function printFetchedProduct(): Promise<void> {
  const product: FetchedProduct = await fetchProduct();

  console.log(`Fetched product: ${product.name}`);
}

console.log(productUpdate);
console.log(completeProduct);
console.log(readonlyProduct);
console.log(preview);
console.log(simpleProduct);
console.log(stock);
console.log(order);

printFetchedProduct();

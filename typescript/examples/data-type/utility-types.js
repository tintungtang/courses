// Partial<T>: makes all properties optional.
const productUpdate = {
    price: 20,
};
// Required<T>: makes all properties required.
const completeProduct = {
    id: 1,
    name: 'Keyboard',
    price: 45,
    description: 'Mechanical keyboard',
};
// Readonly<T>: prevents changing properties after creation.
const readonlyProduct = {
    id: 2,
    name: 'Mouse',
    price: 25,
};
const preview = {
    id: 3,
    name: 'Monitor',
};
const simpleProduct = {
    id: 4,
    name: 'Laptop',
    price: 900,
};
const stock = {
    keyboard: 10,
    mouse: 25,
    monitor: 8,
};
function createOrder(productId, quantity) {
    return {
        orderId: `ORDER-${productId}`,
        productId,
        quantity,
        createdAt: new Date(),
    };
}
const order = createOrder(1, 2);
async function fetchProduct() {
    return {
        id: 5,
        name: 'Headset',
        price: 60,
    };
}
async function printFetchedProduct() {
    const product = await fetchProduct();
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
export {};
//# sourceMappingURL=utility-types.js.map
class Fruit {
    name;
    color;
    price;
    constructor(name, color, price) {
        this.name = name;
        this.color = color;
        this.price = price;
    }
    getLabel() {
        return `${this.color} ${this.name} - $${this.price}`;
    }
    describe() {
        return `${this.getLabel()} tastes ${this.getTaste()}.`;
    }
}
class Apple extends Fruit {
    constructor(price) {
        super('Apple', 'red', price);
    }
    getTaste() {
        return 'sweet and crisp';
    }
}
class Banana extends Fruit {
    isRipe;
    constructor(price, isRipe) {
        super('Banana', 'yellow', price);
        this.isRipe = isRipe;
    }
    getTaste() {
        return this.isRipe ? 'sweet' : 'starchy';
    }
}
class FruitStore {
    static storeName = 'Fresh Fruit Market';
    static totalFruitCount = 0;
    fruits = [];
    static createSaleMessage(discountPercent) {
        return `${FruitStore.storeName} has a ${discountPercent}% fruit sale today.`;
    }
    static getTotalFruitCount() {
        return FruitStore.totalFruitCount;
    }
    addFruit(fruit) {
        this.fruits.push(fruit);
        FruitStore.totalFruitCount++;
    }
    printInventory() {
        console.log(`Inventory for ${FruitStore.storeName}:`);
        for (const fruit of this.fruits) {
            console.log(fruit.describe());
        }
    }
}
const store = new FruitStore();
store.addFruit(new Apple(2));
store.addFruit(new Banana(1, true));
store.addFruit(new Banana(1, false));
console.log(FruitStore.createSaleMessage(10));
store.printInventory();
console.log(`Total fruits created: ${FruitStore.getTotalFruitCount()}`);
export {};
//# sourceMappingURL=fruit.js.map
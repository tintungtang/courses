type FruitColor = 'red' | 'green' | 'yellow' | 'purple';

interface Sellable {
  readonly price: number;
  getLabel(): string;
}

abstract class Fruit implements Sellable {
  public constructor(
    public readonly name: string,
    public readonly color: FruitColor,
    public readonly price: number,
  ) {}

  public abstract getTaste(): string;

  public getLabel(): string {
    return `${this.color} ${this.name} - $${this.price}`;
  }

  public describe(): string {
    return `${this.getLabel()} tastes ${this.getTaste()}.`;
  }
}

class Apple extends Fruit {
  public constructor(price: number) {
    super('Apple', 'red', price);
  }

  public getTaste(): string {
    return 'sweet and crisp';
  }
}

class Banana extends Fruit {
  public constructor(
    price: number,
    private readonly isRipe: boolean,
  ) {
    super('Banana', 'yellow', price);
  }

  public getTaste(): string {
    return this.isRipe ? 'sweet' : 'starchy';
  }
}

class FruitStore {
  public static readonly storeName = 'Fresh Fruit Market';
  private static totalFruitCount = 0;

  private readonly fruits: Fruit[] = [];

  public static createSaleMessage(discountPercent: number): string {
    return `${FruitStore.storeName} has a ${discountPercent}% fruit sale today.`;
  }

  public static getTotalFruitCount(): number {
    return FruitStore.totalFruitCount;
  }

  public addFruit(fruit: Fruit): void {
    this.fruits.push(fruit);
    FruitStore.totalFruitCount++;
  }

  public printInventory(): void {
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

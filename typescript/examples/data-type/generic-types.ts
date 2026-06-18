function getFirstItem<T>(items: [T, ...T[]]): T {
  return items[0];
}

const firstNumber = getFirstItem<number>([10, 20, 30]);
const firstFruit = getFirstItem<string>(['apple', 'banana', 'orange']);

console.log(firstNumber);
console.log(firstFruit.toUpperCase());

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

type User = {
  id: number;
  name: string;
};

const userResponse: ApiResponse<User> = {
  data: {
    id: 1,
    name: 'Tin',
  },
  status: 200,
  message: 'User loaded successfully',
};

console.log(userResponse.data.name);

class Box<T> {
  public constructor(private readonly value: T) {}

  public getValue(): T {
    return this.value;
  }
}

const numberBox = new Box<number>(100);
const stringBox = new Box<string>('TypeScript');

console.log(numberBox.getValue() + 50);
console.log(stringBox.getValue().toLowerCase());

function printId<T extends { id: number }>(item: T): void {
  console.log(`ID: ${item.id}`);
}

printId({ id: 1, name: 'Apple' });
printId({ id: 2, title: 'Generic Type Lesson' });

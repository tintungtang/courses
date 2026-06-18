// Primitive Types
let name: string = 'Alice';
let age: number = 30;
let active: boolean = true;

// Arrays & Tuples
let ids: number[] = [1, 2, 3];
let pair: [string, number] = ['age', 30];

// Union & Literal Types
type Status = 'on' | 'off';
let s: string | number;

// Generic Function
function identity<T>(arg: T): T {
  return arg;
}

// Constrained Generics
function getLen<T extends { length: number }>(x: T) {
  return x.length;
}

// Utility Types

type Partial<T> = {
  [K in keyof T]?: T[K];
};

let anyValue: any = 'Hello TypeScript';

// "any" allows any operation, even unsafe ones.
console.log(anyValue.toUpperCase());

anyValue = 42;
console.log(anyValue.toUpperCase()); // Runtime error: number does not have toUpperCase()

let unknownValue: unknown = 'Hello TypeScript';

// "unknown" must be checked before using it.
if (typeof unknownValue === 'string') {
  console.log(unknownValue.toUpperCase());
}

unknownValue = 42;

if (typeof unknownValue === 'number') {
  console.log(unknownValue + 10);
}

function printValue(value: unknown): void {
  if (typeof value === 'string') {
    console.log(`String value: ${value.toUpperCase()}`);
    return;
  }

  if (typeof value === 'number') {
    console.log(`Number value: ${value.toFixed(2)}`);
    return;
  }

  console.log('Unsupported value type');
}

printValue('apple');
printValue(3.5);
printValue(true);

export interface User {
  name: string;
  id: number;
}

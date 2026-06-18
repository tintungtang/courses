import { z } from 'zod';

const userSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(2),
  email: z.email(),
  role: z.enum(['admin', 'member', 'guest']).default('guest'),
  tags: z.array(z.string()).default([]),
});

type User = z.infer<typeof userSchema>;

const rawUser: unknown = {
  id: 1,
  name: 'Tin',
  email: 'tin@example.com',
  tags: ['typescript', 'zod'],
};


interface IUser {
  id: number
}
const rawData = "{}";
function blindIntake(user: IUser) {
  console.log(user.id);
}

blindIntake(JSON.parse(rawData))

const user: User = userSchema.parse(rawUser);

console.log(user.name.toUpperCase());
console.log(user.role);

function printUser(value: unknown): void {
  const result = userSchema.safeParse(value);

  if (!result.success) {
    console.log('Invalid user data');
    console.log(result.error.issues);
    return;
  }

  console.log(`Valid user: ${result.data.name} (${result.data.email})`);
}

printUser({
  id: 2,
  name: 'Anna',
  email: 'anna@example.com',
  role: 'admin',
});

printUser({
  id: -1,
  name: 'A',
  email: 'not-an-email',
});

const productSchema = z.object({
  name: z.string(),
  price: z.number().positive(),
  stock: z.number().int().nonnegative(),
});

const orderSchema = z.object({
  orderId: z.string().uuid(),
  user: userSchema,
  products: z.array(productSchema).min(1),
});

type Order = z.infer<typeof orderSchema>;

const order: Order = orderSchema.parse({
  orderId: '7d6ce5a0-ff21-4eb9-9db8-f7f7fcb2753a',
  user: rawUser,
  products: [
    {
      name: 'Keyboard',
      price: 49.99,
      stock: 10,
    },
  ],
});

console.log(order.products[0]?.name);

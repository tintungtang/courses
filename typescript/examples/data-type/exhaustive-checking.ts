type PaymentStatus =
  | { type: 'pending'; createdAt: Date; }
  | { type: 'paid'; paidAt: Date; amount: number; }
  | { type: 'failed'; reason: string; }
  | { type: 'inProgress'; reason: string; };

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function getPaymentMessage(status: PaymentStatus): string {
  switch (status.type) {
    case 'pending':
      return `Payment is pending from ${status.createdAt.toDateString()}.`;

    case 'paid':
      return `Payment of $${status.amount} was paid on ${status.paidAt.toDateString()}.`;

    case 'failed':
      return `Payment failed because: ${status.reason}.`;

    default:
      return assertNever(status);
  }
}

const payments: PaymentStatus[] = [
  {
    type: 'pending',
    createdAt: new Date('2026-05-20'),
  },
  {
    type: 'paid',
    paidAt: new Date('2026-05-21'),
    amount: 100,
  },
  {
    type: 'failed',
    reason: 'Card was declined',
  },
];

for (const payment of payments) {
  console.log(getPaymentMessage(payment));
}

// Try adding a new type to PaymentStatus without updating getPaymentMessage().
// TypeScript will report an error at assertNever(status).

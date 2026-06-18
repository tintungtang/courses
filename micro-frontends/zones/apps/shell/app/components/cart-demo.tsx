"use client";

import { useMemo, useState } from "react";
import { Button, EmptyState } from "@mfe-demo/ui";
import type { Product } from "@zones/types";

type CartLine = {
  productId: Product["id"];
  quantity: number;
};

export function CartDemo({
  products,
  compact = false
}: {
  products: Product[];
  compact?: boolean;
}) {
  const [items, setItems] = useState<CartLine[]>([
    { productId: products[0]?.id ?? "", quantity: 1 }
  ]);

  const productById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products]
  );

  const lines = items
    .map((item) => {
      const product = productById.get(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((item): item is CartLine & { product: Product } => Boolean(item));

  const subtotal = lines.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 0 ? 12 : 0;
  const total = subtotal + shipping;

  function addProduct(productId: Product["id"]) {
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);

      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { productId, quantity: 1 }];
    });
  }

  function updateQuantity(productId: Product["id"], quantity: number) {
    setItems((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(0, quantity) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Local state demo
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            Cart experience
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Add, remove, and update product quantities without persistence so the
            demo stays focused on shell ownership.
          </p>
        </div>
        {compact ? (
          <Button href="/cart" variant="secondary">
            Full cart
          </Button>
        ) : null}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="flex flex-wrap gap-2">
            {products.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => addProduct(product.id)}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-700 hover:text-slate-950"
              >
                Add {product.name}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {lines.length > 0 ? (
              lines.map((item) => (
                <div
                  key={item.productId}
                  className="grid gap-3 rounded-lg border border-slate-200 p-4 sm:grid-cols-[1fr_auto]"
                >
                  <div>
                    <p className="text-sm font-medium text-emerald-700">
                      {item.product.category}
                    </p>
                    <h3 className="mt-1 font-semibold text-slate-950">
                      {item.product.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      ${item.product.price} each
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1)
                      }
                      className="h-9 w-9 rounded-md border border-slate-200 text-lg font-semibold text-slate-700 transition hover:border-slate-900"
                      aria-label={`Decrease ${item.product.name}`}
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-semibold text-slate-950">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1)
                      }
                      className="h-9 w-9 rounded-md border border-slate-200 text-lg font-semibold text-slate-700 transition hover:border-slate-900"
                      aria-label={`Increase ${item.product.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <EmptyState
                title="Your cart is empty"
                description="Add one of the shared demo products to see shell state update immediately."
              />
            )}
          </div>
        </div>

        <aside className="h-fit rounded-lg bg-slate-50 p-5">
          <h3 className="text-lg font-semibold text-slate-950">Order summary</h3>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">Subtotal</dt>
              <dd className="font-semibold text-slate-950">${subtotal}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-600">Shipping</dt>
              <dd className="font-semibold text-slate-950">${shipping}</dd>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-950">Total</dt>
                <dd className="text-lg font-semibold text-slate-950">${total}</dd>
              </div>
            </div>
          </dl>
          <div className="mt-5 flex flex-col gap-2">
            <Button href="/checkout">Checkout</Button>
            <button
              type="button"
              onClick={() => setItems([])}
              className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-950"
            >
              Clear cart
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}

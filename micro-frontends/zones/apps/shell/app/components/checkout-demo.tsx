"use client";

import { useMemo, useState } from "react";
import type { Product } from "@zones/types";

export function CheckoutDemo({ products }: { products: Product[] }) {
  const [customer, setCustomer] = useState("Avery Stone");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">(
    "standard"
  );

  const featuredItems = products.slice(0, 2);
  const subtotal = useMemo(
    () => featuredItems.reduce((sum, product) => sum + product.price, 0),
    [featuredItems]
  );
  const shipping = shippingMethod === "express" ? 24 : 12;
  const total = subtotal + shipping;

  return (
    <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <form className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Checkout
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
          Review demo order
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          This page is shell-owned and keeps form choices in component state for
          a clean training walkthrough.
        </p>

        <label className="mt-6 block text-sm font-medium text-slate-700">
          Customer name
          <input
            value={customer}
            onChange={(event) => setCustomer(event.target.value)}
            className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-950 outline-none transition focus:border-emerald-700"
          />
        </label>

        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-slate-700">
            Shipping method
          </legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <label className="rounded-lg border border-slate-200 p-4">
              <input
                type="radio"
                name="shipping"
                checked={shippingMethod === "standard"}
                onChange={() => setShippingMethod("standard")}
                className="accent-emerald-700"
              />
              <span className="ml-2 text-sm font-semibold text-slate-950">
                Standard
              </span>
              <p className="mt-2 text-sm text-slate-600">$12 delivery</p>
            </label>
            <label className="rounded-lg border border-slate-200 p-4">
              <input
                type="radio"
                name="shipping"
                checked={shippingMethod === "express"}
                onChange={() => setShippingMethod("express")}
                className="accent-emerald-700"
              />
              <span className="ml-2 text-sm font-semibold text-slate-950">
                Express
              </span>
              <p className="mt-2 text-sm text-slate-600">$24 delivery</p>
            </label>
          </div>
        </fieldset>

        <button
          type="button"
          className="mt-6 rounded-md border border-emerald-700 bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:border-emerald-800 hover:bg-emerald-800"
        >
          Place demo order
        </button>
      </form>

      <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Order for</p>
        <h2 className="mt-1 text-xl font-semibold text-slate-950">
          {customer || "Guest customer"}
        </h2>
        <div className="mt-6 space-y-4">
          {featuredItems.map((product) => (
            <div
              key={product.id}
              className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4"
            >
              <div>
                <p className="font-semibold text-slate-950">{product.name}</p>
                <p className="mt-1 text-sm text-slate-600">{product.category}</p>
              </div>
              <p className="font-semibold text-slate-950">${product.price}</p>
            </div>
          ))}
        </div>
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
      </aside>
    </section>
  );
}

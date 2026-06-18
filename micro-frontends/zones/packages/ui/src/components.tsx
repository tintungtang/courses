import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Order, Product } from "@zones/types";

const headerLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/cart", label: "Cart" },
  { href: "/checkout", label: "Checkout" }
];

type NavLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

export function NavLink({ className = "", ...props }: NavLinkProps) {
  return (
    <a
      className={[
        "rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-950",
        className
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export function Header({ title = "Zones Commerce" }: { title?: string }) {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <a href="/" className="text-xl font-semibold tracking-tight text-slate-950">
          {title}
        </a>
        <nav className="flex flex-wrap gap-2" aria-label="Primary navigation">
          {headerLinks.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function PageContainer({ children }: { children: ReactNode }) {
  return <main className="mx-auto max-w-6xl px-6 py-12">{children}</main>;
}

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
  variant?: "primary" | "secondary";
};

export function Button({ className = "", variant = "primary", ...props }: ButtonProps) {
  const variantClass =
    variant === "secondary"
      ? "border-slate-200 bg-white text-slate-700 hover:border-slate-900 hover:text-slate-950"
      : "border-emerald-700 bg-emerald-700 text-white hover:border-emerald-800 hover:bg-emerald-800";

  return (
    <a
      className={[
        "inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold transition",
        variantClass,
        className
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}

export function EmptyState({
  title,
  description,
  action
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600">
        {description}
      </p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-emerald-700">{product.category}</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">{product.name}</h2>
        </div>
        <p className="text-lg font-semibold text-slate-950">${product.price}</p>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600">{product.description}</p>
      <p className="mt-5 text-sm font-medium text-slate-500">
        {product.inventory} units available
      </p>
    </article>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
    </div>
  );
}

const orderStatusClasses: Record<Order["status"], string> = {
  Processing: "bg-sky-100 text-sky-900",
  Packed: "bg-amber-100 text-amber-900",
  Shipped: "bg-emerald-100 text-emerald-900"
};

export function OrderStatusBadge({ status }: { status: Order["status"] }) {
  return (
    <span
      className={[
        "inline-flex min-h-7 items-center rounded-md px-3 text-sm font-medium",
        orderStatusClasses[status]
      ].join(" ")}
    >
      {status}
    </span>
  );
}

export function OrderCard({ order }: { order: Order }) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{order.id}</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">{order.customer}</h2>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
      <dl className="mt-5 grid grid-cols-3 gap-4 text-sm">
        <div>
          <dt className="text-slate-500">Placed</dt>
          <dd className="mt-1 font-medium text-slate-950">{order.placedAt}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Items</dt>
          <dd className="mt-1 font-medium text-slate-950">{itemCount}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Total</dt>
          <dd className="mt-1 font-medium text-slate-950">${order.total}</dd>
        </div>
      </dl>
    </article>
  );
}

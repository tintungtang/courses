import { getOrders } from "@zones/data";
import { Header, OrderStatusBadge, PageContainer, SectionHeading } from "@mfe-demo/ui";
import Link from "next/link";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

function formatCurrency(amount: number) {
  return currencyFormatter.format(amount);
}

function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00`));
}

export default function OrdersPage() {
  const orders = getOrders();

  return (
    <>
      <Header title="Zones Commerce Orders" />
      <PageContainer>
        <SectionHeading
          eyebrow="Orders zone"
          title="Operations can ship without coupling to the shell."
          description="This page is owned by the orders zone on port 3002 with a /orders basePath, then composed into the storefront through rewrites."
        />
        <section className="mt-10 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="hidden grid-cols-[1.1fr_1.4fr_0.9fr_0.8fr_1fr] gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-600 md:grid">
            <div>Order</div>
            <div>Customer</div>
            <div>Status</div>
            <div>Total</div>
            <div>Created</div>
          </div>
          <div className="divide-y divide-slate-200">
            {orders.map((order) => (
              <Link
                key={order.id}
                href={`/${order.id}`}
                className="grid gap-4 px-5 py-5 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-700 md:grid-cols-[1.1fr_1.4fr_0.9fr_0.8fr_1fr] md:items-center"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    Order
                  </p>
                  <p className="font-semibold text-slate-950">{order.id}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    Customer
                  </p>
                  <p className="font-medium text-slate-950">{order.customer}</p>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    Status
                  </p>
                  <OrderStatusBadge status={order.status} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    Total
                  </p>
                  <p className="font-semibold text-slate-950">
                    {formatCurrency(order.total)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:hidden">
                    Created
                  </p>
                  <p className="text-slate-700">{formatDate(order.placedAt)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </PageContainer>
    </>
  );
}

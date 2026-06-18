import { getOrderById, getOrders, getProductById } from "@zones/data";
import { Header, OrderStatusBadge, PageContainer } from "@mfe-demo/ui";
import type { Order } from "@zones/types";
import Link from "next/link";
import { notFound } from "next/navigation";

type OrderDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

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

const timelineSteps: Order["status"][] = ["Processing", "Packed", "Shipped"];

function formatCurrency(amount: number) {
  return currencyFormatter.format(amount);
}

function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00`));
}

export function generateStaticParams() {
  return getOrders().map((order) => ({
    id: order.id
  }));
}

export async function generateMetadata({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const order = getOrderById(id);

  return {
    title: order ? `${order.id} | Orders` : "Order not found",
    description: order ? `Order for ${order.customer}` : "Order detail"
  };
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const order = getOrderById(id);

  if (!order) {
    notFound();
  }

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const activeStepIndex = timelineSteps.indexOf(order.status);

  return (
    <>
      <Header title="Zones Commerce Orders" />
      <PageContainer>
        <Link
          href="/"
          className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          Back to orders
        </Link>

        <section className="mt-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Order summary
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
                {order.id}
              </h1>
              <p className="mt-3 text-lg text-slate-600">{order.customer}</p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-4">
            <div className="rounded-md bg-slate-50 p-4">
              <dt className="text-slate-500">Created</dt>
              <dd className="mt-1 font-semibold text-slate-950">
                {formatDate(order.placedAt)}
              </dd>
            </div>
            <div className="rounded-md bg-slate-50 p-4">
              <dt className="text-slate-500">Customer</dt>
              <dd className="mt-1 font-semibold text-slate-950">{order.customer}</dd>
            </div>
            <div className="rounded-md bg-slate-50 p-4">
              <dt className="text-slate-500">Items</dt>
              <dd className="mt-1 font-semibold text-slate-950">{itemCount}</dd>
            </div>
            <div className="rounded-md bg-slate-50 p-4">
              <dt className="text-slate-500">Total</dt>
              <dd className="mt-1 text-2xl font-semibold text-slate-950">
                {formatCurrency(order.total)}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="text-xl font-semibold text-slate-950">Ordered items</h2>
            </div>
            <div className="divide-y divide-slate-200">
              {order.items.map((item) => {
                const product = getProductById(item.productId);
                const lineTotal = item.quantity * item.unitPrice;

                return (
                  <div
                    key={item.productId}
                    className="grid gap-4 px-6 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-slate-950">
                        {product?.name ?? item.productId}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        {item.quantity} x {formatCurrency(item.unitPrice)}
                      </p>
                    </div>
                    <p className="font-semibold text-slate-950">
                      {formatCurrency(lineTotal)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-950">Status timeline</h2>
            <ol className="mt-6 space-y-5">
              {timelineSteps.map((step, index) => {
                const isComplete = index <= activeStepIndex;

                return (
                  <li key={step} className="flex gap-4">
                    <span
                      className={[
                        "mt-1 flex size-4 shrink-0 rounded-full border",
                        isComplete
                          ? "border-emerald-700 bg-emerald-700"
                          : "border-slate-300 bg-white"
                      ].join(" ")}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-slate-950">{step}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {isComplete
                          ? `${step} milestone reached for this order.`
                          : `${step} is still pending.`}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </PageContainer>
    </>
  );
}

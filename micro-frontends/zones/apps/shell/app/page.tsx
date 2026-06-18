import { getOrders, getProducts } from "@zones/data";
import { Button, Header, PageContainer, ProductCard, SectionHeading } from "@mfe-demo/ui";
import { CartDemo } from "./components/cart-demo";

export default function Home() {
  const orders = getOrders();
  const products = getProducts();
  const revenue = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <>
      <Header title="Zones Commerce" />
      <PageContainer>
        <section className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <SectionHeading
              eyebrow="Shell app"
              title="Modern commerce, composed from independent zones."
              description="The shell owns the landing page, cart, checkout, and global navigation while product and order capabilities ship from their own Next.js apps."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/products">Shop products</Button>
              <Button href="/orders" variant="secondary">
                View orders
              </Button>
              <Button href="/cart" variant="secondary">
                Open cart
              </Button>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Demo storefront
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              One shell, focused zones, shared data.
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Use this page to introduce the composition model, then follow the
              navigation into product catalog and order management zones.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-md bg-slate-50 p-3">
                <dt className="text-slate-500">Zones</dt>
                <dd className="mt-1 text-xl font-semibold text-slate-950">3</dd>
              </div>
              <div className="rounded-md bg-slate-50 p-3">
                <dt className="text-slate-500">Products</dt>
                <dd className="mt-1 text-xl font-semibold text-slate-950">
                  {products.length}
                </dd>
              </div>
              <div className="rounded-md bg-slate-50 p-3">
                <dt className="text-slate-500">Revenue</dt>
                <dd className="mt-1 text-xl font-semibold text-slate-950">
                  ${revenue}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-12 grid gap-5 lg:grid-cols-3">
          <a
            href="/products"
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-700"
          >
            <p className="text-sm font-semibold text-emerald-700">Products zone</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950">
              Browse the catalog
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Route /products is served by the independently configured products app.
            </p>
          </a>
          <a
            href="/orders"
            className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-700"
          >
            <p className="text-sm font-semibold text-emerald-700">Orders zone</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950">
              Review operations
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Route /orders is served by the orders app through shell rewrites.
            </p>
          </a>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-emerald-700">Architecture</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="font-medium text-slate-700">Shell app</dt>
                <dd className="rounded-md bg-slate-100 px-2 py-1 font-mono text-slate-950">
                  /
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-medium text-slate-700">Products zone</dt>
                <dd className="rounded-md bg-slate-100 px-2 py-1 font-mono text-slate-950">
                  /products
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="font-medium text-slate-700">Orders zone</dt>
                <dd className="rounded-md bg-slate-100 px-2 py-1 font-mono text-slate-950">
                  /orders
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              Featured products
            </h2>
            <Button href="/products" variant="secondary">
              View catalog
            </Button>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <CartDemo products={products} compact />
        </section>
      </PageContainer>
    </>
  );
}

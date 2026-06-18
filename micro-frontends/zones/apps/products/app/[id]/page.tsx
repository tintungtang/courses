import { getProductById, getProducts } from "@zones/data";
import { Header, PageContainer } from "@mfe-demo/ui";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProductDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return getProducts().map((product) => ({
    id: product.id
  }));
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  return {
    title: product ? `${product.name} | Products` : "Product not found",
    description: product?.description ?? "Product detail"
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header title="Zones Commerce Products" />
      <PageContainer>
        <Link
          href="/"
          className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          Back to products
        </Link>
        <section className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white shadow-sm">
            <span className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Product image
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              {product.category}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
              {product.name}
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {product.description}
            </p>
            <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-3">
              <div className="rounded-md bg-slate-50 p-4">
                <dt className="text-slate-500">Price</dt>
                <dd className="mt-1 text-2xl font-semibold text-slate-950">
                  ${product.price}
                </dd>
              </div>
              <div className="rounded-md bg-slate-50 p-4">
                <dt className="text-slate-500">Category</dt>
                <dd className="mt-1 font-semibold text-slate-950">
                  {product.category}
                </dd>
              </div>
              <div className="rounded-md bg-slate-50 p-4">
                <dt className="text-slate-500">Inventory</dt>
                <dd className="mt-1 font-semibold text-slate-950">
                  {product.inventory} units
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-emerald-700 bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:border-emerald-800 hover:bg-emerald-800"
              >
                Add to cart demo
              </button>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-950"
              >
                Back to products
              </Link>
            </div>
          </div>
        </section>
      </PageContainer>
    </>
  );
}

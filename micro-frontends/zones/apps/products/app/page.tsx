import { getProducts } from "@zones/data";
import { Header, PageContainer, ProductCard, SectionHeading } from "@mfe-demo/ui";
import Link from "next/link";

type ProductsPageProps = {
  searchParams?: Promise<{
    category?: string;
    q?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const products = getProducts();
  const params = await searchParams;
  const searchQuery = params?.q?.trim() ?? "";
  const selectedCategory = params?.category?.trim() ?? "";
  const categories = Array.from(new Set(products.map((product) => product.category))).sort();
  const filteredProducts = products.filter((product) => {
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    const matchesCategory = selectedCategory
      ? product.category === selectedCategory
      : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header title="Zones Commerce Products" />
      <PageContainer>
        <SectionHeading
          eyebrow="Products zone"
          title="Catalog ownership lives in its own Next.js app."
          description="This route is served by the products zone on port 3001 with a /products basePath, then reached through shell rewrites."
        />
        <form
          action="/products"
          className="mt-8 grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_220px_auto]"
        >
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Search
            <input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Search by product name"
              className="min-h-11 rounded-md border border-slate-300 px-3 text-base font-normal text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Category
            <select
              name="category"
              defaultValue={selectedCategory}
              className="min-h-11 rounded-md border border-slate-300 bg-white px-3 text-base font-normal text-slate-950 outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-end gap-3">
            <button
              type="submit"
              className="min-h-11 rounded-md border border-emerald-700 bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:border-emerald-800 hover:bg-emerald-800"
            >
              Filter
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-md border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-950"
            >
              Reset
            </Link>
          </div>
        </form>
        <section className="mt-10 grid gap-5 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/${product.id}`}
              className="block rounded-lg transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
            >
              <ProductCard product={product} />
            </Link>
          ))}
        </section>
        {filteredProducts.length === 0 ? (
          <p className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-600">
            No products match those filters.
          </p>
        ) : null}
      </PageContainer>
    </>
  );
}

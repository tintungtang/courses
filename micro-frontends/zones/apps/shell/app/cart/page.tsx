import { getProducts } from "@zones/data";
import { Header, PageContainer } from "@mfe-demo/ui";
import { CartDemo } from "../components/cart-demo";

export default function CartPage() {
  const products = getProducts();

  return (
    <>
      <Header title="Zones Commerce Cart" />
      <PageContainer>
        <CartDemo products={products} />
      </PageContainer>
    </>
  );
}

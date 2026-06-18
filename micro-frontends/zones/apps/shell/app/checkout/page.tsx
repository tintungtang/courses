import { getProducts } from "@zones/data";
import { Header, PageContainer } from "@mfe-demo/ui";
import { CheckoutDemo } from "../components/checkout-demo";

export default function CheckoutPage() {
  const products = getProducts();

  return (
    <>
      <Header title="Zones Commerce Checkout" />
      <PageContainer>
        <CheckoutDemo products={products} />
      </PageContainer>
    </>
  );
}

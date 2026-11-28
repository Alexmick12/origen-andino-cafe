import Hero from "@/components/Hero";
import OrderForm from "@/components/OrderForm";
import OriginSection from "@/components/OriginSection";
import ProductCatalog from "@/components/ProductCatalog";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductCatalog />
      <OriginSection />
      <OrderForm />
    </>
  );
}

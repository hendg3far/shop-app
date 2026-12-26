import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import CategoryTabs from "../components/products/CategoryTabs";
import ProductsSlider from "../components/products/ProductsSlider";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />
      <Services />
      <div className="bg-[#F7F7F7] py-10">
        <CategoryTabs />
        <ProductsSlider />
      </div>
    </div>
  );
}

import Hero from "../components/home/Hero";
import HomeProducts from "../components/home/HomeProducts";
import PromoBanner from "../components/home/PromoBanner";
import Services from "../components/home/Services";
import TopRated from "../components/home/TopRated";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <Hero />
      <Services />
      <HomeProducts />
      <PromoBanner />
      <TopRated />
    </div>
  );
}

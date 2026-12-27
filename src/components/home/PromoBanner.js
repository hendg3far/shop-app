import { Link } from "react-router-dom";
import heroImg1 from "../../assets/images/hero/Slider-3-1.avif";
import heroImg2 from "../../assets/images/hero/Slider-3-3.jpg";

const banners = [
  { id: 1, image: heroImg1, title: "Gaming Keyboard", text: "Up to 30% off" },
  {
    id: 2,
    image: heroImg2,
    title: "Pure Sound",
    text: "Playstation Controller",
  },
];

export default function PromoBanner() {
  return (
    <section className="container mx-auto grid gap-6 px-8 md:grid-cols-2">
      {banners.map((banner) => (
        <Link
          key={banner.id}
          to="/products"
          className="group relative block overflow-hidden rounded-3xl"
        >
          <img
            src={banner.image}
            alt=""
            loading="lazy"
            className="aspect-[2/1] w-full transition duration-500 group-hover:scale-95 rounded-3xl"
          />

          <div className="absolute inset-0 flex flex-col justify-center bg-gradient-to-r px-6 md:px-10">
            <p className="text-xs font-bold uppercase text-pink">
              {banner.text}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-white lg:text-4xl">
              {banner.title}
            </h3>
            <span className="mt-4 w-fit rounded-full border-2 border-white px-5 py-2 text-xs font-bold uppercase text-white group-hover:bg-white group-hover:text-navy">
              Shop now
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}

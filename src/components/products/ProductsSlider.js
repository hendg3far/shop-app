import { useId, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import ProductCard from "./ProductCard";

const options = {
  modules: [Scrollbar],
  rewind: true,
  spaceBetween: 10,
  slidesPerView: 1.3,
  breakpoints: {
    640: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1280: { slidesPerView: 5 },
  },
};

const arrowClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-white text-2xl text-heading hover:bg-pink hover:text-white";

const scrollbarStyle = {
  "--swiper-scrollbar-size": "6px",
  "--swiper-scrollbar-sides-offset": "0px",
  "--swiper-scrollbar-bottom": "0px",
  "--swiper-scrollbar-bg-color": "#e9e9e9",
  "--swiper-scrollbar-drag-bg-color": "#000",
};

export default function ProductsSlider({ products = [] }) {
  const [swiper, setSwiper] = useState(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  if (products.length === 0) {
    return <p className="py-16 text-center">No products found</p>;
  }

  return (
    <div className="container mx-auto px-8">
      <Swiper
        {...options}
        onSwiper={setSwiper}
        scrollbar={{ el: `.scrollbar-${id}`, draggable: true }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-8 flex items-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => swiper?.slidePrev()}
          className={arrowClass}
        >
          ‹
        </button>

        <div className="relative h-1.5 flex-1">
          <div
            className={`scrollbar-${id} !w-full cursor-pointer`}
            style={scrollbarStyle}
          />
        </div>

        <button
          type="button"
          aria-label="Next"
          onClick={() => swiper?.slideNext()}
          className={arrowClass}
        >
          ›
        </button>
      </div>
    </div>
  );
}

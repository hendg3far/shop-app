import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/scrollbar";
import ProductCard from "./ProductCard";

const options = {
  modules: [Navigation, Scrollbar],
  spaceBetween: 10,
  slidesPerView: 1.3,
  breakpoints: {
    640: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1280: { slidesPerView: 5 },
  },
  navigation: { prevEl: ".products-prev", nextEl: ".products-next" },
  scrollbar: { el: ".products-scrollbar", draggable: true },
};

const arrowClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-2xl text-heading hover:text-pink disabled:opacity-40";

const scrollbarStyle = {
  "--swiper-scrollbar-size": "6px",
  "--swiper-scrollbar-sides-offset": "0px",
  "--swiper-scrollbar-bottom": "0px",
  "--swiper-scrollbar-bg-color": "#e9e9e9",
  "--swiper-scrollbar-drag-bg-color": "#000",
};

export default function ProductsSlider() {
  return (
    <div className="container px-8 mx-auto">
      <Swiper {...options}>
        {Array.from({ length: 10 }, (_, index) => (
          <SwiperSlide key={index}>
            <ProductCard />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-8 flex items-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          className={`products-prev ${arrowClass}`}
        >
          ‹
        </button>

        <div className="relative h-1.5 flex-1">
          <div
            className="products-scrollbar !w-full cursor-pointer"
            style={scrollbarStyle}
          />
        </div>

        <button
          type="button"
          aria-label="Next"
          className={`products-next ${arrowClass}`}
        >
          ›
        </button>
      </div>
    </div>
  );
}

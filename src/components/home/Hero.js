import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import heroImg1 from "../../assets/images/hero/Slider-3-1.avif";
import heroImg2 from "../../assets/images/hero/Slider-3-2.avif";
import heroImg3 from "../../assets/images/hero/Slider-3-3.jpg";

const slides = [
  {
    id: 1,
    imgUrl: heroImg1,
    title: [
      { text: "Gaming", color: "text-[#70e1ff]" },
      { text: "Keyboard", color: "text-[#7a68ff]" },
    ],
    desc: "Zero Latency, Total Dominance",
    btnText: "Explore Now",
    btnStyle: "border-2 border-white text-white hover:bg-white hover:text-navy",
  },
  {
    id: 2,
    imgUrl: heroImg2,
    title: [
      { text: "Wireless", color: "text-white" },
      { text: "Headphones", color: "text-white" },
    ],
    desc: "Pure Sound, No Limits",
    btnText: "Shop Now",
    btnStyle: "border-2 border-white text-white hover:bg-white hover:text-navy",
  },
  {
    id: 3,
    imgUrl: heroImg3,
    title: [
      { text: "Palystation", color: "text-[#554b80]" },
      { text: "Controller", color: "text-[#e03b6a]" },
    ],
    desc: "Your Day On Your Wrist",
    btnText: "Discover More",
    btnStyle: "bg-white text-navy hover:bg-pink hover:text-white",
  },
];

const swiperOptions = {
  modules: [Autoplay, Navigation],
  slidesPerView: 1,
  loop: true,
  speed: 800,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  navigation: {
    prevEl: ".hero-prev-btn",
    nextEl: ".hero-next-btn",
  },
};

export default function Hero() {
  if (slides.length === 0) return null;

  return (
    <section className="hero">
      <div className="container mx-auto px-8 font-nunito">
        <Swiper className="group" {...swiperOptions}>
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative aspect-[4/3] md:aspect-[12/5]">
                <img
                  className="h-full w-full rounded-3xl"
                  src={slide.imgUrl}
                  alt={slide.title.map((word) => word.text).join(" ")}
                />

                <div className="absolute start-[var(--horizontal,30px)] top-1/2 -translate-y-1/2 md:start-[var(--horizontal,110px)]">
                  <h2 className="text-2xl font-extrabold leading-none md:text-4xl lg:text-7xl">
                    {slide.title.map((word) => (
                      <span key={word.text} className={`block ${word.color}`}>
                        {word.text}
                      </span>
                    ))}
                  </h2>

                  <p className="mt-2 text-xs uppercase text-white md:mt-5 md:text-base">
                    {slide.desc}
                  </p>

                  <button
                    type="button"
                    className={`mt-2 rounded-full px-4 py-1 text-xs font-bold uppercase md:mt-6 md:px-6 md:py-3 md:text-sm ${slide.btnStyle}`}
                  >
                    {slide.btnText}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <button
            type="button"
            className="hero-prev-btn absolute left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/15 text-white backdrop-blur-sm transition-all duration-300 hover:text-white hover:bg-pink md:flex  opacity-0 group-hover:opacity-100"
            aria-label="Previous slide"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            type="button"
            className="hero-next-btn absolute right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/15 text-white backdrop-blur-sm transition-all duration-300 hover:text-white hover:bg-pink md:flex opacity-0 group-hover:opacity-100"
            aria-label="Next slide"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </Swiper>
      </div>
    </section>
  );
}

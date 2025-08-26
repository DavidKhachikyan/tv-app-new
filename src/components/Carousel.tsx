import { useRef } from "react";
import type { Carusel } from "../types";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Mousewheel, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Typography } from "@mui/material";

/**
 * Carousel
 *  - Renders a responsive, draggable row of posters using Swiper.
 *  - Supports mouse wheel horizontal scrolling, freeMode (momentum), and nav arrows.
 *
 * Props (Carusel):
 *  - items: list of movies/cards to render
 *  - onSelect?: callback fired when a card is clicked
 */
export default function Carousel({ items, onSelect }: Carusel) {
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="pl-6">
      <Typography variant="h5" className="mb-2">
        Trending Now
      </Typography>

      <div className="relative">
        <Swiper
          modules={[Navigation, Mousewheel, FreeMode]}
          slidesPerView={8}
          spaceBetween={16}
          freeMode={{ enabled: true }}
          mousewheel={{ forceToAxis: true }}
          grabCursor
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            // @ts-ignore: Swiper types don't know about runtime override here.
            swiper.params.navigation.prevEl = prevRef.current;
            // @ts-ignore
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          // Responsive breakpoints:
          //  - Adjust the number of visible slides and spacing based on viewport width.
          breakpoints={{
            1536: { slidesPerView: 8, spaceBetween: 16 }, // ≥ 1536px
            1280: { slidesPerView: 7, spaceBetween: 16 }, // ≥ 1280px
            1024: { slidesPerView: 6, spaceBetween: 16 }, // ≥ 1024px
            768: { slidesPerView: 5, spaceBetween: 14 }, // ≥ 768px
            640: { slidesPerView: 4, spaceBetween: 12 }, // ≥ 640px
            0: { slidesPerView: 3, spaceBetween: 10 }, // < 640px
          }}
          className="!pb-2"
        >
          {/* Slides */}
          {items.map((m) => (
            <SwiperSlide key={m.Id}>
              <div
                onClick={() => onSelect?.(m)}
                className="group relative block w-full overflow-hidden bg-[#14161b] cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
              >
                <img
                  src={`/assets/${m.CoverImage}`}
                  alt={m.Title}
                  loading="lazy"
                  className="w-full h-full block object-cover [aspect-ratio:2/3]"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

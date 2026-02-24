"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";

type Slide = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
};

const slides: Slide[] = [
  {
    id: 1,
    title: "Innovative UAV Research at Tehran University",
    description: "Driving UAV Research for Smart, Data-Driven Industries",
    imageUrl: "/uploads/slide1.webp",
  },
  {
    id: 2,
    title: "Efficient and Precise 3D Modeling",
    description: "Enabling Smart Planning and Data-Driven City Management",
    imageUrl: "/uploads/slide2.webp",
  },
  {
    id: 3,
    title: "Precision 3D Urban Modeling with UAVs",
    description: "Enabling Smart Planning and Data-Driven City Management",
    imageUrl: "/uploads/slide3.webp",
  },
  {
    id: 4,
    title: "Accurate Preservation of History and Culture",
    description: "Professional Aerial Documentation with UAV Technology",
    imageUrl: "/uploads/slide4.webp",
  },
];

export default function HomeCarousel() {
  return (
    <div className="home-carousel relative mx-auto w-full max-w-7xl">
      <Swiper
        modules={[Autoplay, Pagination]}
        loop
        slidesPerView="auto"
        centeredSlides
        spaceBetween={18}
        speed={900}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="w-full"
        breakpoints={{
          640: { spaceBetween: 18 },
          1024: { spaceBetween: 20 },
        }}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <article className="carousel-card relative h-[240px] w-[84vw] overflow-hidden rounded-3xl border border-white/20 sm:h-[300px] sm:w-[74vw] lg:h-[390px] lg:w-[62vw] lg:max-w-4xl">
              <Image
                src={slide.imageUrl}
                alt={slide.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 84vw, (max-width: 1024px) 74vw, 62vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/40 to-black/25" />
              <div className="absolute inset-0 flex flex-col items-center justify-between px-6 pt-8 pb-8 text-center text-white sm:px-10 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12">
                <h2 className="-translate-y-1 text-2xl font-semibold leading-tight [text-shadow:0_2px_8px_rgba(0,0,0,0.5)] sm:-translate-y-1.5 sm:text-3xl lg:-translate-y-2 lg:text-4xl">
                  {slide.title}
                </h2>
                <p className="max-w-3xl text-sm text-neutral-100 [text-shadow:0_2px_8px_rgba(0,0,0,0.45)] sm:text-base lg:text-lg">
                  {slide.description}
                </p>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .home-carousel .swiper {
          overflow: visible;
          padding-bottom: 2rem;
        }
        .home-carousel .swiper-wrapper {
          align-items: center;
        }
        .home-carousel .swiper-slide {
          width: auto;
          height: auto;
          display: flex;
          justify-content: center;
          opacity: 0.7;
          z-index: 1;
          transition: opacity 700ms ease, z-index 700ms ease;
        }
        .home-carousel .carousel-card {
          transform: scale(0.87) translateY(14px);
          filter: blur(1.7px) brightness(0.72) saturate(0.9);
          box-shadow: 0 12px 24px -18px rgba(15, 23, 42, 0.34);
          transition: transform 760ms cubic-bezier(0.22, 1, 0.36, 1), filter 760ms ease, box-shadow 760ms ease, border-color 760ms ease;
        }
        .home-carousel .swiper-slide-active .carousel-card,
        .home-carousel .swiper-slide-duplicate-active .carousel-card {
          transform: scale(1.04) translateY(0);
          filter: blur(0) brightness(1) saturate(1);
          border-color: rgba(255, 255, 255, 0.6);
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.25), 0 26px 56px -24px rgba(15, 23, 42, 0.5);
        }
        .home-carousel .swiper-slide-active,
        .home-carousel .swiper-slide-duplicate-active {
          opacity: 1;
          z-index: 5;
        }
        .home-carousel .swiper-pagination {
          bottom: 0;
        }
        .home-carousel .swiper-pagination-bullet {
          width: 0.5rem;
          height: 0.5rem;
          background: #64748b;
          opacity: 0.45;
        }
        .home-carousel .swiper-pagination-bullet-active {
          background: #2563eb;
          opacity: 1;
        }
      `}</style>
    </div>
  );
}

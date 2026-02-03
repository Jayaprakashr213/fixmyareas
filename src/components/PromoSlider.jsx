import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import img1 from "../assets/images/bjp-1.jpg";
import img2 from "../assets/images/bjp-2.jpg";
import img3 from "../assets/images/bjp-3.jpg";

const PromoSlider = () => {
  return (
    <section id="home"  className="scroll-mt-28 py-28 bg-gradient-to-b from-white to-orange-100">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        navigation
        pagination={{ clickable: true }}
        className="h-[75vh] w-full"
      >
        {[img1, img2, img3].map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              <img
                src={img}
                alt="Campaign"
                className="h-full w-full object-cover"
              />

              {/* BJP Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/70 via-white/20 to-green-600/70" />

              {/* Text */}
              <div className="absolute bottom-20 left-10 text-white max-w-xl">
                <h2 className="text-3xl md:text-5xl font-bold">
                  Progress with Purpose
                </h2>
                <p className="mt-3 text-lg">
                  Development • Transparency • Accountability
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🔥 INLINE STYLES – BULLETS AS SMALL LINES */}
      <style>{`
        .swiper-pagination {
          bottom: 18px !important;
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .swiper-pagination-bullet {
          width: 22px;
          height: 3px;
          background: rgba(255,255,255,0.4);
          border-radius: 10px;
          opacity: 1;
          transition: all 0.3s ease;
        }

        .swiper-pagination-bullet-active {
          width: 32px;
          background: linear-gradient(
            to right,
            #ff9933,
            #ffffff,
            #138808
          );
        }
      `}</style>
    </section>
  );
};

export default PromoSlider;

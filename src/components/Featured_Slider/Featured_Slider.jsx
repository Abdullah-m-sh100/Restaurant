import "./Featured_Slider.css";

import slider_1 from "../../assets/slider1.webp";
import slider_2 from "../../assets/slider2.webp";
import slider_3 from "../../assets/slider3.webp";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination, Autoplay } from "swiper/modules";

const slides = [
  { src: slider_1, alt: "Featured dish 1" },
  { src: slider_2, alt: "Featured dish 2" },
  { src: slider_3, alt: "Featured dish 3" },
];

const FeaturedSlider = () => {
  return (
    <div className="FeaturedSlider">
      <Swiper
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.src}>
            <img src={s.src} alt={s.alt} width="800" height="526" loading="lazy" decoding="async" />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeaturedSlider;

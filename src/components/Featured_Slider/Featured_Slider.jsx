import "./Featured_Slider.css";

import slider_1 from "../../assets/slider1.jpg";
import slider_2 from "../../assets/slider2.jpg";
import slider_3 from "../../assets/slider3.jpg";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination , Autoplay  } from "swiper/modules";

const FeaturedSlider = () => {
  return (
    <div className="FeaturedSlider">
      <Swiper loop={true}
        autoplay={{
          delay: 1000, 
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper">
        <SwiperSlide>
          <img src={slider_1} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={slider_2} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={slider_3} alt="" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default FeaturedSlider;

import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-cards";

// import required modules
import { EffectCards } from "swiper/modules";

export default function Carousal() {
  return (
    <section className="crousal">
    <h1 className="crousal__title">More Highlights for FundedNext Traders
</h1>
      <Swiper
        effect={"cards"}
        grabCursor={true}
        modules={[EffectCards]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src={require("../../assets/Images/15percent.jpg")} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={require("../../assets/Images/15percent.jpg")} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={require("../../assets/Images/15percent.jpg")} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={require("../../assets/Images/15percent.jpg")} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={require("../../assets/Images/15percent.jpg")} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={require("../../assets/Images/15percent.jpg")} />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}

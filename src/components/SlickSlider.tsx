'use client'
import Image from "next/image";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const imageSlider = [
  "/s1.png",
  "/s2.png",
  "/s3.png",
  "/s4.png",
  "/s5.png",
  "/s6.png",
  "/s7.png",
  "/s8.png",
  "/s9.png",
];

export default function SimpleSlider() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 1000, 
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000, 
    pauseOnHover: false,
    pauseOnFocus: false,
    arrows: false,
    draggable: false,
    swipe: false,
    touchMove: false,
  };

  return (
    <Slider {...settings}>
      {imageSlider.map((item, i) => (
        <div key={i} className="relative w-full h-[680px]">
          <Image
            src={item}
            alt={`Slide ${i + 1}`}
            fill
            className="object-contain"
            sizes="(min-width: 1340px) 911px, 100vw"
          />
        </div>
      ))}
    </Slider>
  );
}

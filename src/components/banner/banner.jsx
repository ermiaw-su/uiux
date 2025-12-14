import React, { useState, useEffect } from "react";
import "./banner.css";

import banner1 from "./image 4.png";
import banner2 from "./banner2.jpg";
import banner3 from "./banner3.jpeg";

const images = [banner1, banner2, banner3];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="bannerSlider">
      <div
        className="sliderTrack"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <div className="slide" key={index}>
            <img src={img} alt={`banner-${index}`} />
          </div>
        ))}
      </div>

      <button className="navButton prev" onClick={prevSlide}>
        ‹
      </button>
      <button className="navButton next" onClick={nextSlide}>
        ›
      </button>
    </div>
  );
};

export default Banner;

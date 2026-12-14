
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import slide1 from "../assets/home-slides/slide-1.png";
import slide2 from "../assets/home-slides/slide-2.png";
import slide3 from "../assets/home-slides/slide-3.png";
import slide4 from "../assets/home-slides/slide-4.png";
import slide5 from "../assets/home-slides/slide-5.png";
import slide6 from "../assets/home-slides/slide-6.png";

import "../styles/components/HomeImageSlider.css";

const slides = [
  slide1,
  slide2,
  slide3,
  slide4,
  slide5,
  slide6,
];

export default function HomeImageSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  return (
    <section className="home-image-slider">
      <img
        src={slides[activeSlide]}
        alt={`GOD'S FAMILY INDIA ministry slide ${activeSlide + 1}`}
        className="home-image-slider-img"
      />

      <button
        className="home-image-slider-arrow prev"
        onClick={previousSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft />
      </button>

      <button
        className="home-image-slider-arrow next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight />
      </button>

      <div className="home-image-slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={activeSlide === index ? "active" : ""}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

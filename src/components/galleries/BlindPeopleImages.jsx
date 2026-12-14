
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/components/galleries/BlindPeopleImages.css";


const images = Array.from({ length: 20 }, (_, index) => ({
  src: `/src/assets/images/ministry/blind-people/blind-people-${index + 1}.jpg`,
  title: "Ministry Among Blind People",
}));

function BlindPeopleImages({ limit }) {
  const displayedImages = limit ? images.slice(0, limit) : images;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (displayedImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % displayedImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [displayedImages.length]);

  const previousSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? displayedImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % displayedImages.length);
  };

  return (
    <div className="blind-slider">
      <div className="blind-slide">
        <img
          src={displayedImages[current].src}
          alt={displayedImages[current].title}
        />

        <div className="blind-slide-overlay">
          <h3>{displayedImages[current].title}</h3>
        </div>

        <button
          className="blind-arrow blind-prev"
          onClick={previousSlide}
          aria-label="Previous image"
        >
          <ChevronLeft />
        </button>

        <button
          className="blind-arrow blind-next"
          onClick={nextSlide}
          aria-label="Next image"
        >
          <ChevronRight />
        </button>
      </div>

      <div className="blind-dots">
        {displayedImages.map((_, index) => (
          <button
            key={index}
            className={current === index ? "active" : ""}
            onClick={() => setCurrent(index)}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default BlindPeopleImages;

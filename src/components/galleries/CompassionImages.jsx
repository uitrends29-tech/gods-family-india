
import "../../styles/components/galleries/CompassionImages.css";


import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "/src/assets/images/ministry/compassion/compassion-1.jpg", title: "Love and Compassion" },
  { src: "/src/assets/images/ministry/compassion/compassion-2.jpeg", title: "Serving with Love" },
  { src: "/src/assets/images/ministry/compassion/compassion-3.jpg", title: "Sharing God's Love" },
  { src: "/src/assets/images/ministry/compassion/compassion-4.jpg", title: "Caring for Others" },
  { src: "/src/assets/images/ministry/compassion/compassion-5.jpg", title: "Compassion in Action" },
  { src: "/src/assets/images/ministry/compassion/compassion-6.jpg", title: "Serving People" },
  { src: "/src/assets/images/ministry/compassion/compassion-7.jpg", title: "Extending a Helping Hand" },
  { src: "/src/assets/images/ministry/compassion/compassion-8.jpg", title: "Sharing Hope" },
  { src: "/src/assets/images/ministry/compassion/compassion-9.jpeg", title: "Together in Compassion" },
  { src: "/src/assets/images/ministry/compassion/compassion-10.jpeg", title: "A Heart to Serve" },
  { src: "/src/assets/images/ministry/compassion/compassion-11.jpeg", title: "Care and Encouragement" },
  { src: "/src/assets/images/ministry/compassion/compassion-12.jpeg", title: "Serving the Community" },
  { src: "/src/assets/images/ministry/compassion/compassion-13.jpeg", title: "Love Through Action" },
];

function CompassionImages({ limit }) {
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
    <div className="compassion-slider">
      <div className="compassion-slide">
        <img
          src={displayedImages[current].src}
          alt={displayedImages[current].title}
        />

        <div className="compassion-slide-overlay">
          <h3>{displayedImages[current].title}</h3>
        </div>

        <button
          className="compassion-arrow compassion-prev"
          onClick={previousSlide}
          aria-label="Previous image"
        >
          <ChevronLeft />
        </button>

        <button
          className="compassion-arrow compassion-next"
          onClick={nextSlide}
          aria-label="Next image"
        >
          <ChevronRight />
        </button>
      </div>

      <div className="compassion-dots">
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

export default CompassionImages;

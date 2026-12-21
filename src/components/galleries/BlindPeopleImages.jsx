
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/components/galleries/BlindPeopleImages.css";

// Load images through Vite
const blindPeopleFiles = import.meta.glob(
  "../../assets/images/ministry/blind-people/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Sort images numerically
const images = Object.entries(blindPeopleFiles)
  .sort(([a], [b]) => {
    const getNumber = (path) =>
      Number(path.match(/blind-people-(\d+)/)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  })
  .map(([path, src], index) => ({
    id: `blind-people-${index + 1}`,
    src,
    title: "Ministry Among Blind People",
  }));

function BlindPeopleImages({ limit }) {
  const displayedImages = limit
    ? images.slice(0, limit)
    : images;

  const [current, setCurrent] = useState(0);

  // Reset slide when displayed image count changes
  useEffect(() => {
    setCurrent(0);
  }, [limit]);

  // Automatic slideshow
  useEffect(() => {
    if (displayedImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % displayedImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [displayedImages.length]);

  if (!displayedImages.length) {
    return <p>No Blind People Ministry images found.</p>;
  }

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

        {displayedImages.length > 1 && (
          <>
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
          </>
        )}
      </div>

      {displayedImages.length > 1 && (
        <div className="blind-dots">
          {displayedImages.map((image, index) => (
            <button
              key={image.id}
              className={current === index ? "active" : ""}
              onClick={() => setCurrent(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default BlindPeopleImages;

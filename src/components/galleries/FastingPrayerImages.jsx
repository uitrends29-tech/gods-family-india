
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "../../styles/components/galleries/FastingPrayerImages.css";

// Load images through Vite
const fastingPrayerFiles = import.meta.glob(
  "../../assets/images/ministry/fasting-prayer/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Sort images numerically
const images = Object.entries(fastingPrayerFiles)
  .sort(([a], [b]) => {
    const getNumber = (path) =>
      Number(path.match(/fasting-prayer-(\d+)/)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  })
  .map(([path, src], index) => ({
    id: `fasting-prayer-${index + 1}`,
    src,
    title: "Fasting Prayer Ministry",
  }));

function FastingPrayerImages({ limit }) {
  const displayedImages = limit
    ? images.slice(0, limit)
    : images;

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setCurrent(0);
  }, [limit]);

  useEffect(() => {
    if (displayedImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % displayedImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [displayedImages.length]);

  if (!displayedImages.length) {
    return <p>No Fasting Prayer Ministry images found.</p>;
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
    <div className="fasting-slider">
      <div className="fasting-slide">
        <img
          src={displayedImages[current].src}
          alt={displayedImages[current].title}
        />

        <div className="fasting-slide-overlay">
          <h3>{displayedImages[current].title}</h3>
        </div>

        {displayedImages.length > 1 && (
          <>
            <button
              className="fasting-arrow fasting-prev"
              onClick={previousSlide}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <button
              className="fasting-arrow fasting-next"
              onClick={nextSlide}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>

      {displayedImages.length > 1 && (
        <div className="fasting-dots">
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

export default FastingPrayerImages;

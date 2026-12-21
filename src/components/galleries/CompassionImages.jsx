
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/components/galleries/CompassionImages.css";

const imageModules = import.meta.glob(
  "../../assets/images/ministry/compassion/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const imageTitles = [
  "Love and Compassion",
  "Serving with Love",
  "Sharing God's Love",
  "Caring for Others",
  "Compassion in Action",
  "Serving People",
  "Extending a Helping Hand",
  "Sharing Hope",
  "Together in Compassion",
  "A Heart to Serve",
  "Care and Encouragement",
  "Serving the Community",
  "Love Through Action",
];

const images = Object.entries(imageModules)
  .sort(([a], [b]) => {
    const getNumber = (path) =>
      Number(path.match(/compassion-(\d+)/)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  })
  .map(([path, src], index) => ({
    src,
    title: imageTitles[index] || `Love and Compassion ${index + 1}`,
  }));

function CompassionImages({ limit }) {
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
    return <p>No Compassion Ministry images found.</p>;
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
    <div className="compassion-slider">
      <div className="compassion-slide">
        <img
          src={displayedImages[current].src}
          alt={displayedImages[current].title}
        />

        <div className="compassion-slide-overlay">
          <h3>{displayedImages[current].title}</h3>
        </div>

        {displayedImages.length > 1 && (
          <>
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
          </>
        )}
      </div>

      {displayedImages.length > 1 && (
        <div className="compassion-dots">
          {displayedImages.map((image, index) => (
            <button
              key={image.src}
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

export default CompassionImages;

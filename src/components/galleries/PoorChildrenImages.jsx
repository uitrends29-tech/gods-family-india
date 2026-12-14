
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/components/galleries/PoorChildrenImages.css";


const imageModules = import.meta.glob(
  "../../assets/images/ministry/poor-children/*.{jpg,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const images = Object.entries(imageModules)
  .sort(([a], [b]) => {
    const getNumber = (path) =>
      Number(path.match(/poor-children-(\d+)/)?.[1] || 0);

    return getNumber(a) - getNumber(b);
  })
  .map(([path, src], index) => ({
    src,
    alt: `Poor children ministry ${index + 1}`,
  }));

function PoorChildrenImages({ limit }) {
  const displayedImages = limit
    ? images.slice(0, limit)
    : images;

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [limit]);

  useEffect(() => {
    if (displayedImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayedImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [displayedImages.length]);

  if (!displayedImages.length) {
    return <p>No Poor Children images found.</p>;
  }

  const previousSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? displayedImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % displayedImages.length);
  };

  return (
    <div className="poor-children-slider">
      {displayedImages.map((image, index) => (
        <div
          className={`poor-children-slide ${
            index === currentIndex ? "active" : ""
          }`}
          key={image.src}
        >
          <img src={image.src} alt={image.alt} />

          <div className="poor-children-overlay">
            <h2>Ministry Among Poor Children</h2>
          </div>
        </div>
      ))}

      {displayedImages.length > 1 && (
        <>
          <button
            className="poor-children-arrow prev"
            onClick={previousSlide}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>

          <button
            className="poor-children-arrow next"
            onClick={nextSlide}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>

          <div className="poor-children-dots">
            {displayedImages.map((_, index) => (
              <button
                key={index}
                className={index === currentIndex ? "active" : ""}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default PoorChildrenImages;

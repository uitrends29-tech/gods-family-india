
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "../../styles/components/galleries/CombinedMinistryImages.css";


const folders = [
  {
    pattern: "../../assets/images/ministry/compassion/*.{jpg,jpeg,png,webp}",
    prefix: "compassion",
    title: "Love and Compassion",
  },
  {
    pattern: "../../assets/images/ministry/blind-people/*.{jpg,jpeg,png,webp}",
    prefix: "blind-people",
    title: "Ministry Among Blind People",
  },
  {
    pattern: "../../assets/images/ministry/poor-children/*.{jpg,jpeg,png,webp}",
    prefix: "poor-children",
    title: "Ministry Among Poor Children",
  },
];

const compassionImages = import.meta.glob(
  "../../assets/images/ministry/compassion/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" }
);

const blindImages = import.meta.glob(
  "../../assets/images/ministry/blind-people/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" }
);

const childrenImages = import.meta.glob(
  "../../assets/images/ministry/poor-children/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" }
);

const sortImages = (files, prefix, title) =>
  Object.entries(files)
    .sort(([a], [b]) => {
      const getNumber = (path) =>
        Number(path.match(new RegExp(`${prefix}-(\\d+)`))?.[1] || 0);

      return getNumber(a) - getNumber(b);
    })
    .map(([path, src], index) => ({
      src,
      title,
      alt: `${title} image ${index + 1}`,
      id: path,
    }));

const allImages = [
  ...sortImages(compassionImages, "compassion", "Love and Compassion"),
  ...sortImages(blindImages, "blind-people", "Ministry Among Blind People"),
  ...sortImages(childrenImages, "poor-children", "Ministry Among Poor Children"),
];

const shuffleImages = (items) => {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
};

function CombinedMinistryImages() {
  const [images] = useState(() => shuffleImages(allImages));
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  if (!images.length) {
    return <p>No ministry images found.</p>;
  }

  const previousSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="combined-ministry-slider">
      {images.map((image, index) => (
        <div
          key={image.id}
          className={`combined-ministry-slide ${
            index === currentIndex ? "active" : ""
          }`}
        >
          <img src={image.src} alt={image.alt} />

          <div className="combined-ministry-overlay">
            <span>GOD'S FAMILY INDIA</span>
            <h2>{image.title}</h2>
          </div>
        </div>
      ))}

      {images.length > 1 && (
        <>
          <button
            className="combined-ministry-arrow prev"
            onClick={previousSlide}
            aria-label="Previous image"
          >
            <ChevronLeft />
          </button>

          <button
            className="combined-ministry-arrow next"
            onClick={nextSlide}
            aria-label="Next image"
          >
            <ChevronRight />
          </button>

          <div className="combined-ministry-dots">
            {images.map((image, index) => (
              <button
                key={image.id}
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

export default CombinedMinistryImages;

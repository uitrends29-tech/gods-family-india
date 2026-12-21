import { useState } from "react";
import { ArrowLeft, Images, X } from "lucide-react";
import CombinedMinistryImages from "./CombinedMinistryImages";
import "../../styles/components/galleries/PhotoAlbums.css";
import galleryCover from "../../assets/images/ministry/gallery-cover.png";

const evangelismFiles = import.meta.glob(
  "../../assets/images/ministry/evangelism-ministry/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const babyBlessingFiles = import.meta.glob(
  "../../assets/images/ministry/baby-blessing/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const fastingPrayerFiles = import.meta.glob(
  "../../assets/images/ministry/fasting-prayer/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const tribalPeopleFiles = import.meta.glob(
  "../../assets/images/ministry/tribal-people/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const widowsFiles = import.meta.glob(
  "../../assets/images/ministry/widows/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const compassionFiles = import.meta.glob(
  "../../assets/images/ministry/compassion/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const blindPeopleFiles = import.meta.glob(
  "../../assets/images/ministry/blind-people/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);

const poorChildrenFiles = import.meta.glob(
  "../../assets/images/ministry/poor-children/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);


const christmasFiles = import.meta.glob(
  "../../assets/images/ministry/christmas/*.{jpg,jpeg,png,webp}",
  { eager: true, query: "?url", import: "default" },
);


const getImages = (files, prefix, category) =>
  Object.entries(files)
    .sort((a, b) => {
      const getNumber = (path) =>
        Number(path.match(/(\d+)(?=\.[^.]+$)/)?.[1] || 0);

      return getNumber(a[0]) - getNumber(b[0]);
    })
    .map(([path, src], index) => ({
      id: `${prefix}-${index}`,
      src,
      alt: `${category} photograph ${index + 1}`,
    }));

const evangelismImages = getImages(
  evangelismFiles,
  "evangelism",
  "Evangelism Ministry",
);

const babyBlessingImages = getImages(
  babyBlessingFiles,
  "baby-blessing",
  "Baby Blessing Ministry",
);

const fastingPrayerImages = getImages(
  fastingPrayerFiles,
  "fasting-prayer",
  "Fasting Prayer",
);

const compassionImages = getImages(
  compassionFiles,
  "compassion",
  "Love and Compassion",
);

const blindPeopleImages = getImages(blindPeopleFiles, "blind", "Blind People");
const tribalPeopleImages = getImages(
  tribalPeopleFiles,
  "tribal-people",
  "Tribal People Ministry",
);

const widowsImages = getImages(
  widowsFiles,
  "widows",
  "Ministry Among the Widows",
);

const poorChildrenImages = getImages(
  poorChildrenFiles,
  "children",
  "Children Ministry",
);

const christmasImages = getImages(
  christmasFiles,
  "christmas",
  "Christmas Program",
);

// All 10 original gallery categories in their original order.
const albums = [
  {
    id: "evangelism",
    title: "Evangelism and Gospel Outreach Gallery",
    description:
      "Photographs related to Gospel proclamation, village outreach, street evangelism, Gospel literature distribution, and evangelistic gatherings.",
    images: evangelismImages,
  },
  {
    id: "baby-blessing",
    title: "Baby Blessing Ministry Gallery",
    description:
      "Photographs of families and children who have received prayers and blessings through our Baby Blessing Ministry.",
    images: babyBlessingImages,
  },
  {
    id: "tribal-people",
    title: "Tribal People Ministry Gallery",
    description:
      "Photographs of our ministry outreach, fellowship, prayer, and community activities among tribal people.",
    images: tribalPeopleImages,
  },
  {
    id: "blind-people",
    title: "Blind People Ministry Gallery",
    description:
      "Photographs of our outreach, fellowship, and support activities with visually impaired people.",
    images: blindPeopleImages,
  },
  {
    id: "widows",
    title: "Ministry Among the Widows Gallery",
    description:
      "Photographs of our ministry activities, fellowship, prayers, and support for widows.",
    images: widowsImages,
  },
  {
    id: "fasting-prayer",
    title: "Fasting Prayer Gallery",
    description:
      "Photographs of fasting prayers, spiritual gatherings, and dedicated times of prayer and worship.",
    images: fastingPrayerImages,
  },
   {
  id: "christmas",
  title: "Christmas Program Gallery",
  description:
    "Photographs of Christmas celebrations, special worship services, Christmas songs, cultural programmes, decorations, fellowship and joyful moments shared with the GOD’S FAMILY community.",
  images: christmasImages,
},
  // {
  //   id: "prayer",
  //   title: "Prayer and Worship Gallery",
  //   description:
  //     "Photographs of prayer meetings, fasting prayer programs, worship gatherings, intercessory prayer, and special prayer events.",
  //   images: [],
  // },
  // {
  //   id: "follow-up",
  //   title: "Follow-Up Ministry Gallery",
  //   description:
  //     "Photographs of house visits, cottage prayer meetings, fellowship gatherings, WhatsApp-related ministry activities, and Bible study groups.",
  //   images: [],
  // },
  // {
  //   id: "soul-winning",
  //   title: "Soul-Winning and Baptism Gallery",
  //   description:
  //     "Photographs of Gospel outreach, baptism programs, and activities encouraging people to follow Jesus Christ.",
  //   images: [],
  // },
  // {
  //   id: "discipleship",
  //   title: "Discipleship Ministry Gallery",
  //   description:
  //     "Photographs of Bible teaching, discipleship programs, spiritual training, and Christian leadership development.",
  //   images: [],
  // },
  // {
  //   id: "church-planting",
  //   title: "Church Planting Gallery",
  //   description:
  //     "Photographs of church planting activities, prayer fellowships, house churches, Christian gatherings, and church-building initiatives.",
  //   images: [],
  // },

  {
    id: "compassion",
    title: "Love and Compassion Ministry Gallery",
    description:
      "Photographs of activities involving care, encouragement, and practical support for poor, needy, suffering, and vulnerable individuals.",
    images: compassionImages,
  },
  {
    id: "children",
    title: "Children Ministry Gallery",
    description:
      "Photographs of Sunday School programs, Bible teaching, educational activities, children's fellowship, and suitable children's ministry events.",
    images: poorChildrenImages,
  },
  
  // {
  //   id: "seminars",
  //   title: "Seminars and Camps Gallery",
  //   description:
  //     "Photographs of Christian seminars, spiritual camps, revival meetings, conventions, and special ministry programs.",
  //   images: [],
  // },
  // {
  //   id: "special-events",
  //   title: "Special Events Gallery",
  //   description:
  //     "Photographs of Christmas celebrations, New Year programs, thanksgiving gatherings, anniversaries, and other special occasions.",
  //   images: [],
  // },
];

function PhotoAlbums() {
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const openAlbum = (album) => {
    setActiveAlbum(album);
    setSelectedImage(null);
  };

  const closeAlbum = () => {
    setActiveAlbum(null);
    setSelectedImage(null);
  };

  return (
    <div className="visual-gallery">
      {!activeAlbum ? (
        <>
          <div className="visual-gallery-heading">
            <span>OUR PHOTOGRAPHS</span>
            <h2>Our Photo Gallery Categories</h2>
            <p>
              Explore photographs from our ministry activities, outreach
              programs and special gatherings.
            </p>
          </div>

          {/* Combined slideshow of all available photographs */}
          <div className="visual-gallery-featured">
            <CombinedMinistryImages />
          </div>

          <div className="visual-gallery-heading visual-gallery-album-heading">
            <span>EXPLORE OUR COLLECTION</span>
            <h2>Browse by Ministry Category</h2>
          </div>

          {/* All 10 category folders */}
          <div className="visual-gallery-albums">
            {albums.map((album, index) => (
              <button
                type="button"
                className="visual-gallery-album"
                key={album.id}
                onClick={() => openAlbum(album)}
              >
                <div className="visual-gallery-album-image">
                  <img
                    src={
                      album.images.length > 0
                        ? album.images[0].src
                        : galleryCover
                    }
                    alt={album.title}
                  />
                  <span className="visual-gallery-album-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="visual-gallery-album-content">
                  <h3>{album.title}</h3>
                  <p>{album.description}</p>

                  <div className="visual-gallery-album-footer">
                    {album.images.length > 0 && (
                      <span>
                        <Images size={15} />
                        {album.images.length} Photos
                      </span>
                    )}

                    <span className="visual-gallery-open">View Album →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="visual-gallery-detail">
          <button
            type="button"
            className="visual-gallery-back"
            onClick={closeAlbum}
          >
            <ArrowLeft size={18} />
            Back to All Categories
          </button>

          <div className="visual-gallery-heading">
            <span>PHOTO ALBUM</span>
            <h2>{activeAlbum.title}</h2>
            <p>{activeAlbum.description}</p>
          </div>

          {activeAlbum.images.length > 0 ? (
            <>
              <p className="visual-gallery-photo-count">
                {activeAlbum.images.length} photographs
              </p>

              <div className="visual-gallery-photos">
                {activeAlbum.images.map((photo) => (
                  <button
                    type="button"
                    className="visual-gallery-photo"
                    key={photo.id}
                    onClick={() => setSelectedImage(photo)}
                  >
                    <img src={photo.src} alt={photo.alt} />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="visual-gallery-cover-detail">
              <img src={galleryCover} alt={activeAlbum.title} />
            </div>
          )}
        </div>
      )}

      {/* Full-size image preview */}
      {selectedImage && (
        <div
          className="visual-gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="visual-gallery-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

export default PhotoAlbums;

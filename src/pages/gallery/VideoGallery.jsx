import { useState } from "react";
import {
  Video,
  ShieldCheck,
  PlayCircle,
  Play,
  Smartphone,
  X,
  ExternalLink,
} from "lucide-react";

import youtubeVideoCategories from "../../data/youtubeVideos";
import "../../styles/pages/VideoGallery.css";

const videoCategories = [
  {
    title: "Gospel and Evangelism Videos",
    items: [
      "Gospel Messages",
      "Salvation and Eternal Life",
      "The Love of God",
      "The Life and Teachings of Jesus Christ",
      "Repentance and Forgiveness",
      "The Second Coming of Jesus Christ",
    ],
  },
  {
    title: "Prayer and Worship Videos",
    items: [
      "Online Prayer Meetings",
      "Fasting Prayer Meetings",
      "Family Prayer Programs",
      "Worship and Praise",
      "Special Intercessory Prayer",
      "Thanksgiving and Testimony Programs",
    ],
  },
  {
    title: "Healing and Deliverance Videos",
    items: [
      "Biblical Teaching on Divine Healing",
      "Prayer for the Sick and Suffering",
      "Prayer for Family Peace",
      "Prayer for Spiritual Strength",
      "Biblical Teaching on Deliverance",
    ],
  },
  {
    title: "Baby Blessing and Family Prayer Videos",
    items: [
      "Prayer for Couples Desiring Children",
      "Family Blessing Prayers",
      "Prayer for Marriages",
      "Prayer for Family Peace and Unity",
      "Biblical Encouragement for Parents",
    ],
  },
  {
    title: "Bible Teaching and Discipleship Videos",
    items: [
      "Old Testament Bible Lessons",
      "New Testament Bible Lessons",
      "Bible Character Studies",
      "Christian Doctrines",
      "Spiritual Growth and Discipleship",
      "Christian Character and Holy Living",
    ],
  },
  {
    title: "Children and Youth Videos",
    items: [
      "Bible Stories for Children",
      "Sunday School Lessons",
      "Bible Memory Verses",
      "Christian Values and Moral Lessons",
      "Youth Spiritual Encouragement",
    ],
  },
  {
    title: "Ministry Activities and Special Events",
    items: [
      "Evangelistic Programs",
      "Gospel Outreach Activities",
      "Baptism Programs",
      "Seminars and Spiritual Camps",
      "Christian Conventions",
      "Christmas and New Year Celebrations",
      "Love and Compassion Ministry Activities",
    ],
  },
];

const benefits = [
  "Make Bible-based teachings accessible to more people.",
  "Encourage personal prayer and devotion.",
  "Help believers grow in biblical knowledge.",
  "Share the Gospel with people who may not have access to regular Christian fellowship.",
  "Encourage families to pray and worship together.",
  "Support spiritual growth among children and young people.",
  "Preserve selected recordings of ministry events.",
  "Encourage people to share Christian messages responsibly.",
];

const verses = [
  {
    reference: "Mark 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "Romans 10:17",
    text: "So then faith cometh by hearing, and hearing by the word of God.",
  },
  {
    reference: "2 Timothy 4:2",
    text: "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine.",
  },
  {
    reference: "Habakkuk 2:2",
    text: "And the LORD answered me, and said, Write the vision, and make it plain upon tables, that he may run that readeth it.",
  },
  {
    reference: "Psalm 119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "John 8:32",
    text: "And ye shall know the truth, and the truth shall make you free.",
  },
  {
    reference: "Colossians 3:16",
    text: "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "1 Corinthians 10:31",
    text: "Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God.",
  },
  {
    reference: "Matthew 24:14",
    text: "And this gospel of the kingdom shall be preached in all the world for a witness unto all nations; and then shall the end come.",
  },
  {
    reference: "Philippians 4:8",
    text: "Finally, brethren, whatsoever things are true, whatsoever things are honest, whatsoever things are just, whatsoever things are pure, whatsoever things are lovely, whatsoever things are of good report; if there be any virtue, and if there be any praise, think on these things.",
  },
];

function VideoGallery() {
  const [activeTab, setActiveTab] = useState("videos");
const [activeCategory, setActiveCategory] = useState("all");
const [selectedVideo, setSelectedVideo] = useState(null);
const [visibleCount, setVisibleCount] = useState(12);

const shortsCategoryId = "ownShortsIntroduction";

const filteredCategories = youtubeVideoCategories.filter((category) =>
  activeTab === "shorts"
    ? category.id === shortsCategoryId
    : category.id !== shortsCategoryId
);

const allVideos =
  activeCategory === "all"
    ? filteredCategories.flatMap((category) =>
        category.videos.map((video) => ({
          ...video,
          categoryTitle: category.title,
        }))
      )
    : (
        filteredCategories.find(
          (category) => category.id === activeCategory
        )?.videos || []
      ).map((video) => ({
        ...video,
        categoryTitle: filteredCategories.find(
          (category) => category.id === activeCategory
        ).title,
      }));

const visibleVideos = allVideos.slice(0, visibleCount);

const changeTab = (tab) => {
  setActiveTab(tab);
  setActiveCategory("all");
  setVisibleCount(12);
};

const changeCategory = (categoryId) => {
  setActiveCategory(categoryId);
  setVisibleCount(12);
};
  return (
    <main className="video-gallery-page">
      <section className="video-gallery-hero">
        <div className="container">
          <span>GOD'S FAMILY INDIA</span>
          <h1>Video Gallery</h1>
          <p>
            Videos of Gospel Outreach, Prayer Meetings, Bible Teaching,
            Christian Programs, and Ministry Activities
          </p>
        </div>
      </section>

      <section className="video-gallery-intro section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>OUR VIDEO MINISTRY</span>
            <h2>Welcome to the Video Gallery</h2>
          </div>

          <p>
            Welcome to the Video Gallery of GOD'S FAMILY INDIA – ONLINE PRAYER
            TOWER INDIA.
          </p>
          <p>
            The Video Gallery is dedicated to sharing suitable Christian
            videos, ministry recordings, Gospel messages, prayer programs,
            Bible teachings, testimonies, and other spiritual content that
            encourages people to know Almighty God and grow in their
            relationship with Jesus Christ.
          </p>
          <p>
            Through video ministry, we desire to communicate the Gospel of
            salvation, share biblical truth, encourage prayer and worship, and
            reach people across different regions, languages, and communities.
          </p>
          <p>
            Our Video Gallery may also include selected videos published
            through our official YouTube and other authorised social media
            platforms.
          </p>
        </div>
      </section>

      <section className="video-vision section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>OUR PURPOSE</span>
            <h2>Our Vision</h2>
          </div>

          <div className="video-info-card">
            <PlayCircle size={32} />
            <p>
              Our vision is to use video and digital media as meaningful tools
              for Gospel proclamation, biblical education, spiritual
              encouragement, and Christian fellowship.
            </p>
            <p>
              We desire that people who visit this section may be encouraged to
              read the Holy Bible, seek God through prayer, understand the
              message of salvation, and live according to the teachings of
              Jesus Christ.
            </p>
          </div>
        </div>
      </section>

      <section className="video-mission section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>WHAT WE SEEK TO DO</span>
            <h2>Our Mission</h2>
          </div>

          <p className="video-section-description">
            Through our Video Gallery, we seek to:
          </p>

          <div className="video-mission-grid">
            {[
              "Share Gospel messages and Christian teachings.",
              "Publish Bible-based spiritual encouragement videos.",
              "Share prayer and worship program recordings.",
              "Provide videos for spiritual growth and discipleship.",
              "Share suitable healing and deliverance prayer program recordings.",
              "Encourage family prayer and Christian living.",
              "Share children's Bible teaching and Sunday School content.",
              "Present evangelistic and outreach program videos.",
              "Share ministry activities and special event recordings.",
              "Reach people through digital media and online platforms.",
            ].map((item, index) => (
              <div className="video-mission-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="video-categories section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>EXPLORE OUR CONTENT</span>
            <h2>Categories of Our Video Gallery</h2>
          </div>

          <div className="video-category-grid">
            {videoCategories.map((category, index) => (
              <article className="video-category-card" key={category.title}>
                <div className="video-category-heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Video size={22} />
                </div>
                <h3>{category.title}</h3>
                <ul>
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="video-platforms section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>WATCH OUR VIDEOS</span>
            <h2>Our Official Video Platforms</h2>
          </div>

          <div className="video-platform-card">
            <div className="video-platform-icon">
              <Video size={30} />
            </div>
            <div>
              <h3>YouTube Channels</h3>
              <ul>
                <li>GOD'S FAMILY INDIA</li>
                <li>Pastor P. R. Pani</li>
                <li>Online Prayer Tower India</li>
              </ul>
            </div>
          </div>

          <div className="video-platform-card">
            <div className="video-platform-icon">
              <Video size={30} />
            </div>
            <div>
              <h3>Other Digital Platforms</h3>
              <ul>
                <li>Facebook</li>
                <li>Instagram</li>
                <li>Other authorised social media platforms</li>
              </ul>
            </div>
          </div>

          <p className="video-platform-note">
            Visitors may watch the available videos, share them with friends
            and family, and encourage others to learn about the Gospel of Jesus
            Christ.
          </p>
        </div>
      </section>


<section className="video-library section-padding">
  <div className="container">
    <div className="video-section-heading">
      <span>WATCH OUR MINISTRY</span>
      <h2>Explore Our Videos</h2>
      <p className="video-library-description">
        Watch ministry activities, testimonies, introductions and
        other videos from GOD'S FAMILY INDIA.
      </p>
    </div>

    {/* Videos and Shorts tabs */}
    <div className="video-library-tabs">
      <button
        className={activeTab === "videos" ? "active" : ""}
        onClick={() => changeTab("videos")}
      >
        <Video size={18} />
        Videos
      </button>

      <button
        className={activeTab === "shorts" ? "active" : ""}
        onClick={() => changeTab("shorts")}
      >
        <Smartphone size={18} />
        Shorts
      </button>
    </div>

    {/* Category filters */}
    <div className="video-library-filters">
      <button
        className={activeCategory === "all" ? "active" : ""}
        onClick={() => changeCategory("all")}
      >
        All {activeTab === "shorts" ? "Shorts" : "Videos"}
      </button>

      {filteredCategories.map((category) => (
        <button
          key={category.id}
          className={
            activeCategory === category.id ? "active" : ""
          }
          onClick={() => changeCategory(category.id)}
        >
          {category.title}
        </button>
      ))}
    </div>

    <div className="video-library-count">
      Showing {visibleVideos.length} of {allVideos.length} videos
    </div>

    {/* Video cards */}
    <div className="video-library-grid">
      {visibleVideos.map((video, index) => (
        <article
          className="video-library-card"
          key={`${video.id}-${index}`}
        >
          <button
            className={`video-library-thumbnail ${
              activeTab === "shorts" ? "short-thumbnail" : ""
            }`}
            onClick={() => setSelectedVideo(video)}
            aria-label={`Play ${video.categoryTitle}`}
          >
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.categoryTitle}
              loading="lazy"
            />

            <span className="video-library-play">
              <Play size={23} fill="currentColor" />
            </span>
          </button>

          <div className="video-library-card-content">
            <span className="video-library-category">
              {video.categoryTitle}
            </span>

            {video.note && (
              <span className="video-library-note">
                {video.note}
              </span>
            )}

            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="video-library-link"
            >
              Watch on YouTube
              <ExternalLink size={14} />
            </a>
          </div>
        </article>
      ))}
    </div>

    {allVideos.length === 0 && (
      <p className="video-library-empty">
        No videos available in this category.
      </p>
    )}

    {/* Load more */}
    {visibleCount < allVideos.length && (
      <div className="video-library-load">
        <button
          onClick={() =>
            setVisibleCount((count) => count + 12)
          }
        >
          Load More Videos
        </button>
      </div>
    )}
  </div>
</section>

{/* Video player popup */}
{selectedVideo && (
  <div
    className="video-library-modal"
    onClick={() => setSelectedVideo(null)}
  >
    <div
      className="video-library-modal-content"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="video-library-close"
        onClick={() => setSelectedVideo(null)}
        aria-label="Close video"
      >
        <X size={25} />
      </button>

      <iframe
        src={`https://www.youtube-nocookie.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
        title="GOD'S FAMILY INDIA Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  </div>
)}


      <section className="video-benefits section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>SPIRITUAL ENCOURAGEMENT</span>
            <h2>Benefits of the Video Gallery</h2>
          </div>

          <p className="video-section-description">
            Through this section, we desire to:
          </p>

          <div className="video-benefits-grid">
            {benefits.map((benefit, index) => (
              <div className="video-benefit-item" key={benefit}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="video-verses section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>GOD'S WORD</span>
            <h2>Biblical Foundation – KJV</h2>
          </div>

          <div className="video-verse-grid">
            {verses.map((verse) => (
              <article className="video-verse-card" key={verse.reference}>
                <h3>{verse.reference}</h3>
                <p>"{verse.text}"</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="video-commitment section-padding">
        <div className="container">
          <div className="video-section-heading">
            <span>OUR RESPONSIBILITY</span>
            <h2>Our Commitment</h2>
          </div>

          <div className="video-info-card">
            <ShieldCheck size={32} />
            <p>
              We desire to use digital media responsibly and faithfully for
              the glory of Almighty God.
            </p>
            <p>
              Every video published in our Gallery should seek to communicate
              biblical truth, encourage spiritual growth, and promote
              Christian love, holiness, righteousness, and service.
            </p>
            <p>
              We will endeavour to publish genuine and appropriate content,
              respect copyright and ownership rights, obtain necessary
              permissions, and protect the privacy and dignity of individuals
              appearing in videos.
            </p>
          </div>
        </div>
      </section>

      <section className="video-invitation section-padding">
        <div className="container">
          <div className="video-invitation-content">
            <span>A SPECIAL INVITATION</span>
            <h2>Dear friends, brothers, and sisters in Christ,</h2>
            <p>
              We warmly invite you to visit our Photo Gallery and Video
              Gallery, watch the available ministry videos, and share suitable
              Christian messages with your family members, friends, and fellow
              believers.
            </p>
            <p>
              Let us use every opportunity to proclaim the Gospel, encourage
              one another, strengthen our faith, and serve people with the love
              and compassion of Jesus Christ.
            </p>
            <blockquote>
              "Let your light so shine before men, that they may see your good
              works, and glorify your Father which is in heaven."
              <strong> – Matthew 5:16 (KJV)</strong>
            </blockquote>
            <div className="video-signature">
              <strong>GOD'S FAMILY INDIA</strong>
              <span>ONLINE PRAYER TOWER INDIA</span>
              <span>Serving God by Serving His People</span>
              <strong>Pastor P. R. Pani</strong>
              <span>Founder Cum President</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default VideoGallery;

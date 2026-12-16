import { Link } from "react-router-dom";
import {
  Images,
  Video,
  Eye,
  Target,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import "../../styles/pages/Gallery.css";
import SEO from "../../components/common/SEO";

const galleryCategories = [
  "Evangelism and Village Outreach",
  "Gospel Literature Distribution",
  "Prayer Tower Ministry",
  "Online Prayer Meetings",
  "Fasting Prayer Meetings",
  "Healing and Deliverance Prayer Programs",
  "Baby Blessing and Gift of Child Prayer Meetings",
  "Follow-Up Ministry",
  "House Visits and Cottage Prayer Meetings",
  "Bible Study Groups",
  "Soul-Winning Programs",
  "Baptism Programs",
  "Discipleship Programs",
  "Church Planting Activities",
  "Sunday School Programs",
  "Love and Compassion Ministry",
  "Children Ministry",
  "Seminars and Spiritual Camps",
  "Christian Fellowship Meetings",
  "Special Worship and Thanksgiving Programs",
];

const missionPoints = [
  "Share photographs and videos of ministry activities and programs.",
  "Present memorable moments from prayer meetings and worship gatherings.",
  "Share experiences from Gospel outreach and evangelistic programs.",
  "Highlight activities related to love and compassion ministry.",
  "Present photographs of seminars, camps, conventions, and Christian gatherings.",
  "Share suitable photographs and videos of children's ministry activities.",
  "Encourage prayer partners and supporters through ministry updates.",
  "Preserve important memories of ministry events.",
  "Share testimonies and spiritual experiences with appropriate permission.",
  "Encourage more people to participate in Gospel proclamation and Christian service.",
];

const verses = [
  {
    reference: "Matthew 5:16",
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Psalm 105:1",
    text: "O give thanks unto the LORD; call upon his name: make known his deeds among the people.",
  },
  {
    reference: "Psalm 107:2",
    text: "Let the redeemed of the LORD say so, whom he hath redeemed from the hand of the enemy;",
  },
  {
    reference: "Mark 16:15",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature.",
  },
  {
    reference: "1 Chronicles 16:24",
    text: "Declare his glory among the heathen; his marvellous works among all nations.",
  },
  {
    reference: "Psalm 145:4",
    text: "One generation shall praise thy works to another, and shall declare thy mighty acts.",
  },
  {
    reference: "Psalm 66:16",
    text: "Come and hear, all ye that fear God, and I will declare what he hath done for my soul.",
  },
  {
    reference: "1 Peter 2:9",
    text: "But ye are a chosen generation, a royal priesthood, an holy nation, a peculiar people; that ye should shew forth the praises of him who hath called you out of darkness into his marvellous light:",
  },
];

function Gallery() {
  return (
    <>
      <SEO
        title="Ministry Photo and Video Gallery"
        description="Explore photographs and videos from GOD'S FAMILY INDIA, including Gospel outreach, ministry activities, prayer gatherings and compassion work."
        path="/gallery"
      />
      <main className="gallery-page">
        <section className="gallery-hero">
          <div className="container">
            <span className="gallery-eyebrow">GOD'S FAMILY INDIA</span>
            <h1>Gallery</h1>
            <p>
              Photo Gallery and Video Gallery – A Collection of Ministry
              Activities, Events, Programs, and Testimonies
            </p>
          </div>
        </section>

        <section className="gallery-intro section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>OUR GALLERY</span>
              <h2>Welcome to the Gallery</h2>
            </div>

            <p>
              Welcome to the Gallery of GOD'S FAMILY INDIA – ONLINE PRAYER TOWER
              INDIA.
            </p>
            <p>
              The Gallery is a special section of our website dedicated to
              presenting photographs and videos related to ministry activities,
              prayer meetings, Gospel outreach, Christian fellowship, seminars,
              camps, children's programs, and various other ministry events.
            </p>
            <p>
              Through photographs and videos, we desire to share meaningful
              moments, ministry experiences, spiritual gatherings, and
              activities that reflect our commitment to serving Almighty God and
              His people.
            </p>
            <p>
              Our Gallery will help visitors, prayer partners, members,
              supporters, and well-wishers learn more about the ministry's
              activities and understand its vision, mission, and commitment to
              Gospel proclamation and Christian service.
            </p>
          </div>
        </section>

        <section className="gallery-options section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>EXPLORE OUR GALLERY</span>
              <h2>Photo Gallery & Video Gallery</h2>
            </div>

            <div className="gallery-option-grid">
              <Link to="/gallery/photo-gallery" className="gallery-option-card">
                <div className="gallery-option-icon">
                  <Images size={30} />
                </div>
                <h3>Photo Gallery</h3>
                <p>
                  Photographs of Ministry Activities, Prayer Meetings, Gospel
                  Outreach, Christian Programs, and Special Events
                </p>
                <span>
                  Explore Photos <ArrowRight size={17} />
                </span>
              </Link>

              <Link to="/gallery/video-gallery" className="gallery-option-card">
                <div className="gallery-option-icon">
                  <Video size={30} />
                </div>
                <h3>Video Gallery</h3>
                <p>
                  Videos of Gospel Outreach, Prayer Meetings, Bible Teaching,
                  Christian Programs, and Ministry Activities
                </p>
                <span>
                  Explore Videos <ArrowRight size={17} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="gallery-vision section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>OUR PURPOSE</span>
              <h2>Our Vision</h2>
            </div>

            <div className="gallery-info-card">
              <Eye size={32} />
              <p>
                Our vision is to create a meaningful visual record of ministry
                activities and special occasions so that people can witness,
                remember, and appreciate the work being carried out for the
                glory of Almighty God.
              </p>
              <p>
                We desire that every photograph and video displayed in this
                Gallery should encourage faith, inspire Christian service,
                strengthen fellowship, and glorify the name of our Lord Jesus
                Christ.
              </p>
            </div>
          </div>
        </section>

        <section className="gallery-mission section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>WHAT WE SEEK TO DO</span>
              <h2>Our Mission</h2>
            </div>

            <p className="gallery-section-description">
              Through our Photo Gallery and Video Gallery, we seek to:
            </p>

            <div className="gallery-mission-grid">
              {missionPoints.map((point, index) => (
                <div className="gallery-mission-item" key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gallery-categories section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>MINISTRY ACTIVITIES</span>
              <h2>Categories of Our Gallery</h2>
            </div>

            <p className="gallery-section-description">
              Our Gallery may include photographs and videos from the following
              ministry activities:
            </p>

            <div className="gallery-category-grid">
              {galleryCategories.map((category, index) => (
                <div className="gallery-category-item" key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{category}</p>
                </div>
              ))}
            </div>

            <p className="gallery-genuine-note">
              Only genuine photographs and videos of activities actually
              conducted should be published.
            </p>
          </div>
        </section>

        <section className="gallery-commitment section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>OUR RESPONSIBILITY</span>
              <h2>Our Commitment</h2>
            </div>

            <div className="gallery-info-card">
              <ShieldCheck size={32} />
              <p>
                We desire to maintain our Gallery with honesty, dignity,
                respect, and responsibility.
              </p>
              <p>
                Every photograph and video should represent the ministry
                accurately and respectfully. We will seek appropriate permission
                before publishing identifiable photographs, videos, personal
                testimonies, or other materials involving individuals,
                particularly children and vulnerable people.
              </p>
              <p>
                We do not intend to use photographs or videos in a way that
                humiliates, exploits, misrepresents, or violates the privacy and
                dignity of any person.
              </p>
            </div>
          </div>
        </section>

        <section className="gallery-verses section-padding">
          <div className="container">
            <div className="gallery-section-heading">
              <span>GOD'S WORD</span>
              <h2>Biblical Foundation – KJV</h2>
            </div>

            <div className="gallery-verses-grid">
              {verses.map((verse, index) => (
                <div className="gallery-verse-card" key={index}>
                  <h3>{verse.reference}</h3>
                  <p>"{verse.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Gallery;

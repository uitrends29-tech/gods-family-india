
import { Images, ShieldCheck } from "lucide-react";
import "../../styles/pages/PhotoGallery.css";

const photoCategories = [
  {
    title: "Evangelism and Gospel Outreach Gallery",
    description:
      "Photographs related to Gospel proclamation, village outreach, street evangelism, Gospel literature distribution, and evangelistic gatherings.",
  },
  {
    title: "Prayer and Worship Gallery",
    description:
      "Photographs of prayer meetings, fasting prayer programs, worship gatherings, intercessory prayer, and special prayer events.",
  },
  {
    title: "Follow-Up Ministry Gallery",
    description:
      "Photographs of house visits, cottage prayer meetings, fellowship gatherings, WhatsApp-related ministry activities, and Bible study groups, where suitable and permitted.",
  },
  {
    title: "Soul-Winning and Baptism Gallery",
    description:
      "Photographs of Gospel outreach, baptism programs, and activities encouraging people to follow Jesus Christ.",
  },
  {
    title: "Discipleship Ministry Gallery",
    description:
      "Photographs of Bible teaching, discipleship programs, spiritual training, and Christian leadership development.",
  },
  {
    title: "Church Planting Gallery",
    description:
      "Photographs of church planting activities, prayer fellowships, house churches, Christian gatherings, and church-building initiatives, where applicable.",
  },
  {
    title: "Love and Compassion Ministry Gallery",
    description:
      "Photographs of activities involving care, encouragement, and practical support for poor, needy, suffering, and vulnerable individuals.",
  },
  {
    title: "Children Ministry Gallery",
    description:
      "Photographs of Sunday School programs, Bible teaching, educational activities, children's fellowship, and suitable children's ministry events.",
  },
  {
    title: "Seminars and Camps Gallery",
    description:
      "Photographs of Christian seminars, spiritual camps, revival meetings, conventions, and special ministry programs.",
  },
  {
    title: "Special Events Gallery",
    description:
      "Photographs of Christmas celebrations, New Year programs, thanksgiving gatherings, anniversaries, and other special occasions.",
  },
];

const purposes = [
  "Preserve meaningful memories of ministry activities.",
  "Share information about ministry events and programs.",
  "Encourage prayer partners and supporters.",
  "Inspire people to participate in Gospel outreach.",
  "Highlight Christian love, compassion, and fellowship.",
  "Encourage believers to serve God faithfully.",
  "Provide a visual record of ministry activities.",
  "Share the message of God's love through suitable photographs.",
];

const albums = [
  ["Evangelism Gallery", "Gospel outreach photographs"],
  ["Prayer Gallery", "Prayer and worship meetings"],
  ["Baptism Gallery", "Baptism programs"],
  ["Discipleship Gallery", "Bible teaching and training"],
  ["Church Planting Gallery", "Church and fellowship activities"],
  ["Compassion Gallery", "Love and compassion initiatives"],
  ["Children Gallery", "Sunday School and children's programs"],
  ["Events Gallery", "Seminars, camps, and celebrations"],
];

const verses = [
  {
    reference: "Psalm 96:3",
    text: "Declare his glory among the heathen, his wonders among all people.",
  },
  {
    reference: "Psalm 9:1",
    text: "I will praise thee, O LORD, with my whole heart; I will shew forth all thy marvellous works.",
  },
  {
    reference: "Psalm 66:5",
    text: "Come and see the works of God: he is terrible in his doing toward the children of men.",
  },
  {
    reference: "Psalm 40:5",
    text: "Many, O LORD my God, are thy wonderful works which thou hast done, and thy thoughts which are to us-ward: they cannot be reckoned up in order unto thee: if I would declare and speak of them, they are more than can be numbered.",
  },
  {
    reference: "Psalm 71:18",
    text: "Now also when I am old and greyheaded, O God, forsake me not; until I have shewed thy strength unto this generation, and thy power to every one that is to come.",
  },
  {
    reference: "Psalm 105:2",
    text: "Sing unto him, sing psalms unto him: talk ye of all his wondrous works.",
  },
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "1 Peter 4:10",
    text: "As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.",
  },
];

function PhotoGallery() {
  return (
    <main className="photo-gallery-page">
      <section className="photo-gallery-hero">
        <div className="container">
          <span>GOD'S FAMILY INDIA</span>
          <h1>Photo Gallery</h1>
          <p>
            Photographs of Ministry Activities, Prayer Meetings, Gospel
            Outreach, Christian Programs, and Special Events
          </p>
        </div>
      </section>

      <section className="photo-gallery-intro section-padding">
        <div className="container">
          <div className="photo-section-heading">
            <span>OUR PHOTOGRAPHS</span>
            <h2>Welcome to the Photo Gallery</h2>
          </div>

          <p>
            Welcome to the Photo Gallery of GOD'S FAMILY INDIA – ONLINE PRAYER
            TOWER INDIA.
          </p>
          <p>
            This section is dedicated to sharing photographs that capture
            meaningful moments from our ministry activities, spiritual
            gatherings, outreach programs, and Christian fellowship events.
          </p>
          <p>
            Photographs can preserve precious memories and help communicate
            the love, compassion, dedication, and commitment involved in
            serving Almighty God and His people.
          </p>
          <p>
            Through this Photo Gallery, we desire to share suitable photographs
            that encourage believers, inform visitors, and inspire others to
            participate in Christian service.
          </p>
        </div>
      </section>

      <section className="photo-categories section-padding">
        <div className="container">
          <div className="photo-section-heading">
            <span>EXPLORE OUR COLLECTION</span>
            <h2>Our Photo Gallery Categories</h2>
          </div>

          <div className="photo-category-grid">
            {photoCategories.map((category, index) => (
              <article className="photo-category-card" key={category.title}>
                <div className="photo-category-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="photo-category-icon">
                  <Images size={23} />
                </div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="photo-purpose section-padding">
        <div className="container">
          <div className="photo-section-heading">
            <span>WHY THIS GALLERY</span>
            <h2>Purpose of the Photo Gallery</h2>
          </div>

          <p className="photo-section-description">
            Through this Photo Gallery, we desire to:
          </p>

          <div className="photo-purpose-grid">
            {purposes.map((purpose, index) => (
              <div className="photo-purpose-item" key={purpose}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="photo-albums section-padding">
        <div className="container">
          <div className="photo-section-heading">
            <span>ORGANISED COLLECTION</span>
            <h2>Photo Gallery Display</h2>
          </div>

          <p className="photo-section-description">
            The website may present photographs in an organised album format.
          </p>

          <div className="photo-album-grid">
            {albums.map(([title, description], index) => (
              <div className="photo-album-item" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="photo-album-note">
            Each photograph may include a suitable title, date, location, and
            short description, where appropriate and verified.
          </p>
        </div>
      </section>

      <section className="photo-privacy section-padding">
        <div className="container">
          <div className="photo-section-heading">
            <span>RESPECT AND RESPONSIBILITY</span>
            <h2>Our Commitment to Respect and Privacy</h2>
          </div>

          <div className="photo-privacy-card">
            <ShieldCheck size={32} />
            <p>
              We respect the dignity, privacy, and personal rights of every
              individual.
            </p>
            <ul>
              <li>
                Photographs should be genuine and accurately represented.
              </li>
              <li>
                Appropriate permission should be obtained before publishing
                identifiable individuals.
              </li>
              <li>
                Special care should be taken when publishing photographs of
                children.
              </li>
              <li>
                Personal details and sensitive information should not be
                displayed without proper authorisation.
              </li>
              <li>
                Photographs of people receiving assistance should never be used
                to humiliate or exploit them.
              </li>
              <li>
                Individuals who request removal of an identifiable photograph
                should have their request reviewed appropriately.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="photo-verses section-padding">
        <div className="container">
          <div className="photo-section-heading">
            <span>GOD'S WORD</span>
            <h2>Biblical Foundation – KJV</h2>
          </div>

          <div className="photo-verse-grid">
            {verses.map((verse) => (
              <article className="photo-verse-card" key={verse.reference}>
                <h3>{verse.reference}</h3>
                <p>"{verse.text}"</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default PhotoGallery;

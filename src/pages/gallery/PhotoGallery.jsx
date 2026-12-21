
import "../../styles/pages/PhotoGallery.css";
import PhotoAlbums from "../../components/galleries/PhotoAlbums";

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

      {/* All categories and their photographs */}
      <section className="photo-albums section-padding">
        <div className="container">
          <PhotoAlbums />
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

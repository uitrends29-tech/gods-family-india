import {
  BookOpen,
  Target,
  MapPin,
  Home,
  Languages,
  Users,
  HeartHandshake,
  BookText,
} from "lucide-react";
import "../../styles/pages/GospelLiterature.css";
import PoorChildrenImages from "../../components/galleries/PoorChildrenImages";

const objectives = [
  "To communicate the Gospel of Jesus Christ through printed Christian literature.",
  "To distribute Gospel tracts on streets and in public places where permitted.",
  "To reach people who have limited opportunities to hear Gospel preaching.",
  "To encourage people to read and understand the Holy Bible.",
  "To communicate the message of repentance, forgiveness, salvation, and eternal life.",
  "To distribute Christian booklets and Bible-based spiritual publications.",
  "To encourage individuals and families to develop a personal relationship with Almighty God.",
  "To provide Gospel literature in different Indian languages wherever available.",
  "To encourage readers to participate in prayer meetings and Bible study programmes.",
  "To make Christian literature accessible to interested individuals and communities.",
];

const activities = [
  {
    icon: MapPin,
    title: "A. Gospel Tracts Distribution on Streets",
    paragraphs: [
      "We desire to distribute Gospel tracts to interested individuals in streets, marketplaces, public gathering places, and other appropriate locations, subject to local rules and permissions.",
      "Each tract should communicate a clear and biblical message about God's love, the sacrifice of Jesus Christ, repentance, salvation, and eternal life.",
    ],
  },
  {
    icon: Home,
    title: "B. House-to-House Gospel Literature Distribution",
    paragraphs: [
      "We seek to reach families through respectful personal visits and offer Christian literature to those who are willing to receive it.",
      "This activity provides opportunities to introduce the Gospel, encourage Bible reading, and invite interested families to spiritual fellowship.",
    ],
  },
  {
    icon: BookText,
    title: "C. Distribution of Christian Booklets",
    paragraphs: [
      "We desire to make Christian booklets and Bible-based publications available to people who want to understand the teachings of Jesus Christ, Christian faith, salvation, prayer, holiness, and spiritual growth.",
    ],
  },
  {
    icon: Languages,
    title: "D. Gospel Literature in Different Languages",
    paragraphs: [
      "India is a country of many languages and cultures. Therefore, we desire to distribute Gospel literature in different Indian languages so that people can understand the message of salvation in the language they know best.",
      "Our interest includes literature in English, Hindi, Odia, Tamil, Telugu, Malayalam, Kannada, Bengali, Marathi, and other available languages.",
    ],
  },
  {
    icon: Users,
    title: "E. Christian Literature for Children and Young People",
    paragraphs: [
      "We also desire to encourage children and young people through age-appropriate Christian literature, Bible stories, moral teaching, and publications that promote godly character and spiritual growth.",
    ],
  },
  {
    icon: HeartHandshake,
    title: "F. Follow-Up through Gospel Literature",
    paragraphs: [
      "Interested readers may be encouraged to explore our website, submit prayer requests, participate in Bible study, and join our prayer fellowship programmes.",
    ],
  },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function PrayerContacts() {
  return (
    <section className="literature-prayer">
      <div className="container">
        <div className="literature-prayer-heading">
          <BookOpen size={27} />
          <h2>International Prayer Support</h2>
          <p>
            For prayer line, prayer help and prayer support through WhatsApp.
          </p>
        </div>

        <div className="literature-prayer-numbers">
          {prayerNumbers.map((number) => (
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
              key={number}
            >
              {number}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function GospelLiterature() {
  return (
    <main className="literature-page">
      <section className="literature-hero">
        <div className="container">
          <span className="literature-eyebrow">EVANGELISM</span>

          <h1>Gospel Literature Ministry</h1>

          <p className="literature-hero-subtitle">
            Gospel Tracts Distribution on Streets and Christian Literature
            Outreach
          </p>

          <div className="literature-hero-line" />

          <p className="literature-hero-ministry">
            GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA
          </p>
        </div>
      </section>

      <section className="literature-intro-section">
        <div className="container">
          <div className="literature-intro">
            <span className="literature-label">
              <BookOpen size={17} />
              OUR GOSPEL LITERATURE MINISTRY
            </span>

            <h2>Sharing the Gospel Through Christian Literature</h2>

            <p>
              The Gospel Literature Ministry of GOD'S FAMILY INDIA – ONLINE
              PRAYER TOWER INDIA is dedicated to spreading the message of
              salvation through the distribution of Gospel tracts, Christian
              booklets, Bible-based publications, and other Christian
              literature.
            </p>

            <p>
              We believe that the written Word and printed Gospel messages can
              become valuable instruments for communicating the truth of
              Almighty God to individuals who may not otherwise have an
              opportunity to hear the Gospel.
            </p>

            <p>
              A small Gospel tract placed in someone's hands may encourage that
              person to think about God, understand the seriousness of sin,
              recognise the love of Jesus Christ, and seek the way of salvation.
            </p>

            <p>
              Many people are busy with their daily activities, employment,
              education, business, and family responsibilities. Some may never
              attend a church meeting or Gospel gathering. However, when a
              Gospel tract is distributed on a street, in a marketplace, near a
              bus stand, or in another appropriate public place, it may provide
              an opportunity for them to read and understand the message of
              Jesus Christ.
            </p>

            <p>
              Therefore, we desire to use Christian literature as an effective
              means of evangelism and spiritual encouragement.
            </p>
          </div>
        </div>
      </section>

      <section className="literature-objectives-section">
        <div className="container">
          <div className="literature-section-heading">
            <span className="literature-label">
              <Target size={17} />
              OUR OBJECTIVES
            </span>

            <h2>Our Objectives</h2>

            <p>The objectives of our Gospel Literature Ministry are:</p>
          </div>

          <div className="literature-objectives-grid">
            {objectives.map((objective, index) => (
              <div className="literature-objective-card" key={index}>
                <span className="literature-objective-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="literature-activities-section">
        <div className="container">
          <div className="literature-section-heading">
            <span className="literature-label">
              <HeartHandshake size={17} />
              OUR GOSPEL LITERATURE ACTIVITIES
            </span>

            <h2>Our Gospel Literature Activities</h2>

            <p>
              Communicating the message of salvation through printed Christian
              resources.
            </p>
          </div>

          <div className="literature-activities-list">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article
                  className="literature-activity-card"
                  key={activity.title}
                >
                  <div className="literature-activity-icon">
                    <Icon size={25} />
                  </div>

                  <div className="literature-activity-content">
                    <span className="literature-activity-number">
                      ACTIVITY {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{activity.title}</h3>

                    {activity.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PoorChildrenImages />
      
      <PrayerContacts />

      <section className="literature-closing">
        <div className="container">
          <BookOpen size={34} />
          <h2>Sharing the Gospel Through Every Printed Message</h2>
          <p>
            Making the Message of God's Love and Salvation Accessible Through
            Christian Literature
          </p>
          <span>GOSPEL LITERATURE MINISTRY – GOD'S FAMILY INDIA</span>
        </div>
      </section>
    </main>
  );
}

export default GospelLiterature;

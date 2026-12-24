import {
  HeartHandshake,
  BookOpen,
  Target,
  Cross,
  MessageCircle,
  Phone,
  HandHeart,
  Users,
  Globe,
  ShieldCheck,
} from "lucide-react";
import "../../styles/pages/OnlineFastingPrayerMeeting.css";
import FastingPrayerImages from "../../components/galleries/FastingPrayerImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const purposes = [
  "Encourage believers to seek Almighty God with sincere hearts.",
  "Promote repentance, humility and spiritual dedication.",
  "Encourage a deeper relationship with Almighty God.",
  "Pray for spiritual revival and renewal.",
  "Intercede for the salvation of souls.",
  "Pray for healing, comfort and strength for suffering people.",
  "Pray for family peace, unity and restoration.",
  "Seek God's wisdom and guidance in difficult circumstances.",
  "Pray for churches, pastors, missionaries and Christian ministries.",
  "Intercede for the poor, needy, vulnerable and underprivileged.",
  "Pray for the spread of the Gospel and the growth of God's Kingdom.",
  "Encourage believers to live holy and obedient lives according to God's Word.",
];

const biblicalImportance = [
  {
    title: "For repentance",
    description: "God's people humbled themselves and sought His mercy.",
  },
  {
    title: "For guidance",
    description: "Believers sought God's direction before important decisions.",
  },
  {
    title: "For spiritual dedication",
    description:
      "Fasting was practised as an expression of humility and devotion.",
  },
  {
    title: "For intercession",
    description: "God's people prayed and fasted for others.",
  },
  {
    title: "For ministry",
    description:
      "The early church prayed and fasted while seeking God's direction for ministry.",
  },
];

const specialPrayerAreas = [
  {
    letter: "A",
    title: "Spiritual Revival and Consecration",
    description:
      "Praying for repentance, holiness, obedience, spiritual maturity and a closer relationship with Almighty God.",
  },
  {
    letter: "B",
    title: "Healing and Comfort",
    description:
      "Praying for people who are experiencing sickness, suffering, weakness and difficult circumstances.",
  },
  {
    letter: "C",
    title: "Family Peace and Restoration",
    description:
      "Praying for marriages, husband-and-wife relationships, children, parents, reconciliation and unity within families.",
  },
  {
    letter: "D",
    title: "Children and Family Blessings",
    description:
      "Praying for children's protection, education, spiritual growth, godly character and the well-being of families.",
  },
  {
    letter: "E",
    title: "Deliverance and Freedom from Sin",
    description:
      "Praying for people who desire freedom from sinful habits, destructive behaviour and spiritual struggles, and encouraging them to seek a transformed life through Jesus Christ.",
  },
  {
    letter: "F",
    title: "Churches and Christian Ministries",
    description:
      "Praying for pastors, evangelists, missionaries, church leaders, Christian organisations and the effective spread of the Gospel.",
  },
  {
    letter: "G",
    title: "Nations and Communities",
    description:
      "Praying for peace, justice, wisdom among leaders, the welfare of communities and the salvation of people throughout the world.",
  },
];

const verses = [
  {
    reference: "Matthew 6:16–18",
    text: "Moreover when ye fast, be not, as the hypocrites, of a sad countenance: for they disfigure their faces, that they may appear unto men to fast. Verily I say unto you, They have their reward.\nBut thou, when thou fastest, anoint thine head, and wash thy face;\nThat thou appear not unto men to fast, but unto thy Father which is in secret: and thy Father, which seeth in secret, shall reward thee openly.",
  },
  {
    reference: "Joel 2:12",
    text: "Therefore also now, saith the LORD, turn ye even to me with all your heart, and with fasting, and with weeping, and with mourning:",
  },
  {
    reference: "Ezra 8:23",
    text: "So we fasted and besought our God for this: and he was intreated of us.",
  },
  {
    reference: "Isaiah 58:6",
    text: "Is not this the fast that I have chosen? to loose the bands of wickedness, to undo the heavy burdens, and to let the oppressed go free, and that ye break every yoke?",
  },
  {
    reference: "Acts 13:2–3",
    text: "As they ministered to the Lord, and fasted, the Holy Ghost said, Separate me Barnabas and Saul for the work whereunto I have called them.\nAnd when they had fasted and prayed, and laid their hands on them, they sent them away.",
  },
  {
    reference: "Daniel 9:3",
    text: "And I set my face unto the Lord God, to seek by prayer and supplications, with fasting, and sackcloth, and ashes:",
  },
  // {
  //   reference: "Matthew 17:21",
  //   text: "Howbeit this kind goeth not out but by prayer and fasting.",
  // },
];

function FastingPrayerContacts() {
  return (
    <section className="fasting-contact-box">
      <div className="fasting-contact-heading">
        <MessageCircle size={27} />
        <div>
          <h3>24X7 Prayer Support</h3>
          <p>Contact us through WhatsApp for prayer support.</p>
        </div>
      </div>

      <div className="fasting-contact-grid">
        {phoneNumbers.map((number) => (
          <a
            href={`https://wa.me/${number.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            key={number}
          >
            <Phone size={17} />
            {number}
          </a>
        ))}
      </div>
    </section>
  );
}

function OnlineFastingPrayerMeeting() {
  return (
    <main className="fasting-prayer-page">
      <section className="fasting-prayer-hero">
        <div className="container">
          <span>PRAYER AND COUNSELLING</span>
          <h1>Online Fasting Prayer Meeting</h1>
          <p>
            Seeking Almighty God Through Fasting, Prayer and Spiritual
            Dedication.
          </p>
          <div className="fasting-prayer-hero-icon">
            <HandHeart size={40} />
          </div>
        </div>
      </section>

      <section className="fasting-section">
        <div className="container">
          <div className="fasting-intro">
            <span className="fasting-label">FASTING AND PRAYER</span>
            <h2>Seeking God's Presence Through Prayer and Fasting</h2>

            <p>
              Fasting and prayer are important spiritual disciplines taught in
              the Holy Bible. Throughout Scripture, we find God's people seeking
              Him through prayer and fasting during times of repentance,
              spiritual need, decision-making, intercession and consecration.
            </p>

            <p>
              Fasting is not simply abstaining from food. It is a time of
              humbling ourselves before Almighty God, seeking His presence,
              giving special attention to prayer and focusing our hearts on His
              Word.
            </p>

            <p>
              GOD’S FAMILY INDIA – ONLINE PRAYER TOWER INDIA organises online
              fasting prayer meetings through Zoom and Google Meet to encourage
              believers to unite in prayer, seek God's guidance and intercede
              for the needs of individuals, families, churches and nations.
            </p>

            <p>
              Our desire is to encourage sincere prayer, spiritual dedication,
              repentance, holiness and deeper fellowship with Almighty God.
            </p>
          </div>
        </div>
      </section>

      <section className="fasting-section fasting-soft">
        <div className="container">
          <div className="fasting-heading">
            <Target size={29} />
            <span>OUR OBJECTIVES</span>
            <h2>The Purpose of Fasting and Prayer</h2>
          </div>

          <p className="fasting-description">
            Our online fasting prayer meetings aim to:
          </p>

          <div className="fasting-purpose-grid">
            {purposes.map((purpose, index) => (
              <div className="fasting-purpose-card" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fasting-section">
        <div className="container">
          <div className="fasting-heading">
            <BookOpen size={29} />
            <span>BIBLICAL TEACHINGS</span>
            <h2>Biblical Importance of Fasting and Prayer</h2>
          </div>

          <p className="fasting-description">
            Fasting and prayer are found throughout the Old and New Testaments.
          </p>

          <div className="fasting-importance-grid">
            {biblicalImportance.map((item, index) => (
              <article className="fasting-importance-card" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="fasting-note">
            <ShieldCheck size={25} />
            <p>
              Fasting must come from a sincere heart. It should never be
              practised merely to impress others or to force God to fulfil
              personal desires.
            </p>
          </div>
        </div>
      </section>

      <section className="fasting-section fasting-soft">
        <div className="container">
          <div className="fasting-heading">
            <HeartHandshake size={29} />
            <span>INTERCESSION</span>
            <h2>Areas of Special Fasting Prayer</h2>
          </div>

          <div className="fasting-special-grid">
            {specialPrayerAreas.map((area) => (
              <article className="fasting-special-card" key={area.letter}>
                <span>{area.letter}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fasting-section">
        <div className="container">
          <FastingPrayerContacts />
          <FastingPrayerImages limit={5} />
        </div>
      </section>

    

      <section className="fasting-section fasting-soft">
        <div className="container">
          <div className="fasting-heading">
            <BookOpen size={29} />
            <span>HOLY BIBLE – KJV</span>
            <h2>Our Inspiring Bible Verses</h2>
          </div>

          <div className="fasting-verses-grid">
            {verses.map((verse, index) => (
              <article className="fasting-verse-card" key={verse.reference}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>
        <VideoContainer
        title="Online Fasting Prayer Meeting – Google Meet Videos"
        categories={[requestedVideos.onlineFastingPrayerMeeting]}
        columns={3}
      />

      <section className="fasting-invitation">
        <div className="container">
          <div className="fasting-invitation-icon">
            <Users size={38} />
          </div>
          <span>YOU ARE INVITED</span>
          <h2>Join Us in Fasting and Prayer</h2>

          <div className="fasting-invitation-content">
            <p>Dear brothers and sisters in Christ,</p>

            <p>
              There are moments in life when we need to humble ourselves before
              Almighty God, seek His wisdom and dedicate ourselves more deeply
              to prayer.
            </p>

            <p>
              We warmly invite you to join the Online Fasting Prayer Meetings of
              GOD’S FAMILY INDIA – ONLINE PRAYER TOWER INDIA.
            </p>

            <p>
              Let us come together with humble hearts, sincere faith and a
              desire to follow God's Word. Let us pray for our families,
              churches, communities and nations. Let us intercede for those who
              are suffering, those who are in need and those who have not yet
              experienced the saving love of Jesus Christ.
            </p>

            <p>
              May our fasting and prayer bring us closer to Almighty God and
              help us live lives that glorify His holy name.
            </p>

            <p className="fasting-invitation-highlight">
              Come, let us seek the face of Almighty God together!
            </p>

            <p>
              Meeting dates, timings and Zoom/Google Meet joining details will
              be announced through our official communication channels.
            </p>
          </div>
        </div>
      </section>

      <section className="fasting-closing">
        <div className="container">
          <Cross size={36} />
          <h2>Online Prayer Tower India – GOD’S FAMILY INDIA</h2>
          <p>Serving God by Serving His People</p>
          <p>
            We are committed to preaching the Gospel, praying for the people,
            loving the needy, serving the suffering, making disciples and
            glorifying Almighty God.
          </p>
        </div>
      </section>
    </main>
  );
}

export default OnlineFastingPrayerMeeting;

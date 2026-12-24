import {
  CalendarDays,
  HeartHandshake,
  HandHeart,
  BookOpen,
  Phone,
  Target,
  Users,
  Church,
} from "lucide-react";
import "../../styles/pages/EventsAndPrograms.css";
import BlindPeopleImages from "../../components/galleries/BlindPeopleImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contactNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const missionPoints = [
  "Encourage people to seek Almighty God through prayer and worship.",
  "Proclaim the Gospel of salvation through Jesus Christ.",
  "Strengthen believers through the teaching of the Holy Bible.",
  "Encourage fasting, intercessory prayer, and spiritual devotion.",
  "Provide opportunities for Christian fellowship and mutual encouragement.",
  "Pray for the sick, suffering, distressed, and troubled families.",
  "Encourage spiritual growth, holiness, faith, and obedience to God.",
  "Equip believers and Christian leaders for effective ministry.",
  "Encourage children, young people, women, and families to grow in the knowledge of God.",
  "Prepare individuals and families for the Second Coming of our Lord Jesus Christ.",
];

const meetings = [
  "Regular Prayer Meetings.",
  "24/7 Prayer Ministry Programs.",
  "Fasting Prayer Meetings.",
  "Online Prayer Meetings.",
  "Online Mobile Conference Prayer Meetings.",
  "Healing and Deliverance Prayer Programs.",
  "Baby Blessing and Gift of Child Prayer Meetings.",
  "Family Blessing and Family Restoration Meetings.",
  "Gospel Events and Evangelistic Gatherings.",
  "Christian Seminars.",
  "Revival Meetings.",
  "Gospel Camps.",
  "Discipleship Camps.",
  "Leadership Camps.",
  "Leadership Training Programs.",
  "Bible Study Meetings.",
  "Prayer Fellowships.",
  "Cottage Prayer Meetings.",
  "Wise Women Prayer Group Meetings.",
  "Children's Spiritual and Educational Programs.",
  "Christmas Celebrations.",
  "New Year Spiritual Programs.",
  "Prayer Festivals.",
  "Christian Conventions.",
  "Special Worship and Thanksgiving Gatherings.",
  "Other spiritual and evangelistic programs according to the needs of individuals, families, and communities.",
];

const objectives = [
  "Bring people closer to Almighty God through prayer and His Word.",
  "Encourage a deeper personal relationship with Jesus Christ.",
  "Strengthen families through biblical guidance and prayer.",
  "Help believers develop a consistent spiritual life.",
  "Encourage unity, love, forgiveness, and Christian fellowship.",
  "Provide spiritual encouragement to people facing difficulties.",
  "Inspire believers to share the Gospel and serve others.",
  "Develop spiritually mature believers and committed Christian workers.",
  "Encourage the next generation to know, love, and follow Jesus Christ.",
];

const bibleVerses = [
  {
    reference: "Matthew 18:20 (KJV)",
    verse:
      "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Acts 2:42 (KJV)",
    verse:
      "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Hebrews 10:24–25 (KJV)",
    verse:
      "And let us consider one another to provoke unto love and to good works: Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "Colossians 3:16 (KJV)",
    verse:
      "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "2 Peter 3:18 (KJV)",
    verse:
      "But grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ. To him be glory both now and for ever. Amen.",
  },
  {
    reference: "Psalm 122:1 (KJV)",
    verse:
      "I was glad when they said unto me, Let us go into the house of the LORD.",
  },
  {
    reference: "Matthew 28:19–20 (KJV)",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "1 Thessalonians 5:11 (KJV)",
    verse:
      "Wherefore comfort yourselves together, and edify one another, even as also ye do.",
  },
  {
    reference: "2 Timothy 4:2 (KJV)",
    verse:
      "Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine.",
  },
  {
    reference: "Ephesians 4:3 (KJV)",
    verse: "Endeavouring to keep the unity of the Spirit in the bond of peace.",
  },
];

function ContactNumbers({ title }) {
  return (
    <div className="ep-contact-card">
      <h3>
        <Phone size={19} />
        {title}
      </h3>
      <div className="ep-contact-numbers">
        {contactNumbers.map((number) => (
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
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="ep-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function EventsAndPrograms() {
  return (
    <main className="ep-page">
      <section className="ep-hero">
        <div className="ep-hero-content">
          <span className="ep-hero-label">MEETINGS AND PROGRAMS</span>
          <div className="ep-hero-icon">
            <CalendarDays size={36} />
          </div>
          <h1>Events and Programs</h1>
          <p>
            Organising Prayer Meetings, Gospel Programs, Revival Gatherings,
            Spiritual Camps, and Christian Fellowship Events
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container ep-intro">
          <div className="ep-intro-icon">
            <Church size={48} />
          </div>
          <div>
            <span className="ep-eyebrow">OUR MEETINGS AND PROGRAMS</span>
            <h2>Bringing People Together in the Presence of God</h2>
            <p>
              ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA seeks to organise
              various prayer meetings, spiritual gatherings, evangelistic
              programs, and Christian fellowship events to encourage individuals
              and families to seek Almighty God, grow in faith, understand His
              Word, and experience the blessings of Christian fellowship.
            </p>
            <p>
              Our desire is to bring people together in the presence of God
              through prayer, worship, biblical teaching, spiritual
              encouragement, and fellowship, irrespective of their language,
              community, social background, financial condition, or geographical
              location.
            </p>
          </div>
        </div>
      </section>

      <section className="ep-section ep-soft-section">
        <div className="ep-container">
          <div className="ep-vision-card">
            <div className="ep-feature-icon">
              <HeartHandshake size={32} />
            </div>
            <span className="ep-eyebrow">OUR VISION</span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to create opportunities for people and families to
              seek God sincerely, receive sound biblical teaching, participate
              in prayer and worship, strengthen their faith, and grow in the
              grace and knowledge of our Lord Jesus Christ.
            </p>
            <p>
              We desire to see individuals transformed through the Word of God,
              families strengthened through prayer, believers encouraged in
              their spiritual journey, and communities reached with the
              life-changing Gospel of Jesus Christ.
            </p>
          </div>
        </div>
      </section>

      <section className="ep-contact-section">
        <div className="ep-container">
          <SectionHeading
            eyebrow="24X7 PRAYER SUPPORT"
            title="Prayer and Counselling Contact Numbers"
          />
          <div className="ep-contact-grid">
            <ContactNumbers title="24X7 HOURS PRAYER AND COUNSELLING NUMBER - WHATSAPP NO" />
            <ContactNumbers title="24X7 HOURS PRAYER PHONE NUMBER - WHATSAPP NO" />
          </div>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <SectionHeading
            eyebrow="OUR MISSION"
            title="Our Mission"
            description="Our mission is to conduct and support spiritual meetings and programs that:"
          />
          <div className="ep-numbered-grid">
            {missionPoints.map((point, index) => (
              <article className="ep-numbered-card" key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ep-section ep-soft-section">
        <div className="ep-container">
          <SectionHeading
            eyebrow="SPIRITUAL GATHERINGS"
            title="Our Meetings and Programs"
            description="According to the needs of individuals, families, and communities, and subject to available resources and opportunities, our meetings and programs may include:"
          />
          <div className="ep-meetings-grid">
            {meetings.map((meeting, index) => (
              <article className="ep-meeting-card" key={meeting}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{meeting}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <SectionHeading
            eyebrow="OUR OBJECTIVES"
            title="Our Objectives"
            description="Through these meetings and programs, we seek to:"
          />
          <div className="ep-objectives-list">
            {objectives.map((objective, index) => (
              <div className="ep-objective-item" key={objective}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlindPeopleImages />

      <section className="ep-contact-section">
        <div className="ep-container">
          <div className="ep-contact-grid">
            <ContactNumbers title="24X7 HOURS PRAYER MOBILE NUMBER - WHATSAPP NO" />
            <ContactNumbers title="24X7 HOURS PRAYER WHATSAPP NUMBER - WHATSAPP NO" />
          </div>
        </div>
      </section>

      <section className="ep-section ep-soft-section">
        <div className="ep-container">
          <SectionHeading
            eyebrow="GOD'S WORD"
            title="Biblical Foundation"
            description="Our meetings and programs are founded upon the teachings and commandments of the Holy Bible. We believe that prayer, worship, fellowship, biblical instruction, and spiritual encouragement are essential for the growth and strengthening of Christian believers."
          />
          <div className="ep-verses-grid">
            {bibleVerses.map((item, index) => (
              <article className="ep-verse-card" key={item.reference}>
                <BookOpen size={24} />
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.reference}</h3>
                <p>“{item.verse}”</p>
              </article>
            ))}
          </div>
        </div>
       
      </section>
        <VideoContainer
        title="Events and Programs – Ministry Videos"
        categories={[requestedVideos.eventsAndPrograms]}
        columns={3}
      />

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-purpose-card">
            <div className="ep-feature-icon">
              <Target size={32} />
            </div>
            <span className="ep-eyebrow">OUR PURPOSE</span>
            <h2>Our Purpose</h2>
            <p>
              To proclaim the Gospel, teach the Word of God, strengthen
              believers, equip Christian workers, encourage families, and
              glorify Almighty God through every seminar, camp, and spiritual
              program.
            </p>
          </div>
        </div>
      </section>

      <section className="ep-footer">
        <div className="ep-container">
          <HandHeart size={38} />
          <h2>ONLINE PRAYER TOWER INDIA</h2>
          <h3>GOD’S FAMILY INDIA</h3>
          <p>Serving God by Serving His People</p>
          <div className="ep-footer-divider" />
          <strong>Pastor P. R. Pani</strong>
          <span>Founder Cum President</span>
        </div>
      </section>
     
    </main>
  );
}

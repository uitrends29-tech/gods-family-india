import {
  BookOpen,
  Target,
  Cross,
  HeartHandshake,
  Users,
  GraduationCap,
  Phone,
  MessageCircle,
  Lightbulb,
} from "lucide-react";
import "../../styles/pages/BibleStudyGroups.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const visionItems = [
  "Encourage regular reading and study of the Holy Bible.",
  "Help people understand the Old Testament and New Testament.",
  "Teach the life, ministry and teachings of Jesus Christ.",
  "Strengthen believers in the fundamental doctrines of Christian faith.",
  "Encourage personal prayer and meditation upon Scripture.",
  "Help new believers understand the message of salvation.",
  "Promote holiness, righteousness, love, forgiveness and obedience.",
  "Encourage families to study the Bible together.",
  "Prepare believers to share biblical truth with others.",
  "Develop spiritually mature believers who can encourage and teach others.",
];

const objectives = [
  "Develop a strong foundation in the Word of God.",
  "Study important passages and books of the Bible.",
  "Understand the teachings of Jesus Christ.",
  "Learn about sin, repentance, forgiveness and salvation.",
  "Understand the importance of faith and obedience.",
  "Study prayer, fasting, worship and Christian living.",
  "Learn about the fruit and guidance of the Holy Spirit.",
  "Understand Christian character and godly relationships.",
  "Encourage spiritual discipline and personal devotion.",
  "Help believers identify and avoid teachings that contradict Scripture.",
  "Encourage people to put biblical teachings into practice.",
  "Prepare faithful believers to share the Gospel with others.",
];

const verses = [
  {
    reference: "2 Timothy 3:16–17",
    text: "All scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness: That the man of God may be perfect, throughly furnished unto all good works.",
  },
  {
    reference: "2 Timothy 2:15",
    text: "Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.",
  },
  {
    reference: "Psalm 119:105",
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
  },
  {
    reference: "Joshua 1:8",
    text: "This book of the law shall not depart out of thy mouth; but thou shalt meditate therein day and night, that thou mayest observe to do according to all that is written therein: for then thou shalt make thy way prosperous, and then thou shalt have good success.",
  },
  {
    reference: "Acts 17:11",
    text: "These were more noble than those in Thessalonica, in that they received the word with all readiness of mind, and searched the scriptures daily, whether those things were so.",
  },
  {
    reference: "Romans 10:17",
    text: "So then faith cometh by hearing, and hearing by the word of God.",
  },
  // {
  //   reference: "Psalm 119:11",
  //   text: "Thy word have I hid in mine heart, that I might not sin against thee.",
  // },
];

function PrayerSupportContacts({ title }) {
  return (
    <div className="bible-contact-box">
      <div className="bible-contact-heading">
        <MessageCircle size={21} />
        <h3>{title}</h3>
      </div>

      <div className="bible-contact-list">
        {contacts.map((number) => (
          <a
            key={number}
            href={`https://wa.me/${number.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
          >
            <Phone size={15} />
            {number}
          </a>
        ))}
      </div>
    </div>
  );
}

function NumberedList({ items }) {
  return (
    <ol className="bible-numbered-list">
      {items.map((item, index) => (
        <li key={index}>
          <span className="bible-list-number">{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function BibleStudyGroups() {
  return (
    <main className="bible-study-page">
      <section className="bible-hero">
        <div className="container">
          <span className="bible-eyebrow">FOLLOW-UP MINISTRY</span>

          <div className="bible-hero-icon">
            <BookOpen size={38} />
          </div>

          <h1>Bible Study Groups</h1>
          <p>Learning, Understanding and Living According to the Holy Bible</p>
        </div>
      </section>

      <section className="bible-section">
        <div className="container">
          <div className="bible-intro">
            <p>
              The Holy Bible is the inspired Word of God and the foundation of
              Christian faith, doctrine, spiritual growth and godly living.
            </p>
            <p>
              Every believer needs to read, study, understand, meditate upon and
              obey the Word of God. Prayer is essential in Christian life, but
              believers must also develop a strong understanding of Scripture so
              that they can recognise biblical truth and live according to God's
              commandments.
            </p>
            <p>
              ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA encourages Bible
              Study Groups to help individuals and families grow in their
              knowledge of the Holy Bible and develop a deeper relationship with
              Jesus Christ.
            </p>
            <p>
              Through group Bible studies, believers can read Scripture
              together, understand its teachings, ask questions, discuss
              biblical principles and encourage one another to apply God's Word
              in everyday life.
            </p>
            <p>
              Our desire is to help people become spiritually mature, firmly
              rooted in biblical truth and committed to following the teachings
              of our Lord and Saviour Jesus Christ.
            </p>
          </div>

          <PrayerSupportContacts title="Prayer Support Contact Number" />
          <PrayerSupportContacts title="Prayer Support Phone Number" />
        </div>
      </section>

      <section className="bible-section bible-soft-section">
        <div className="container">
          <div className="bible-section-heading">
            <span>
              <Target size={20} /> Our Vision
            </span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to encourage every believer to become a faithful
              student of God's Word and a committed follower of Jesus Christ.
            </p>
            <h3>We desire to:</h3>
          </div>

          <NumberedList items={visionItems} />
        </div>
      </section>

      <section className="bible-section">
        <div className="container">
          <div className="bible-section-heading">
            <span>
              <GraduationCap size={20} /> Our Objectives
            </span>
            <h2>Objectives of Our Bible Study Groups</h2>
            <p>Our Bible Study Groups aim to:</p>
          </div>

          <NumberedList items={objectives} />
        </div>
      </section>

      <section className="bible-section bible-soft-section">
        <div className="container">
          <PrayerSupportContacts title="Prayer Help Contact Number" />
          <PrayerSupportContacts title="Prayer Line Phone Number" />
          <YouTubeMedia
            categories={youtubeVideoCategories.filter((category) =>
              ["ministryIntroduction"].includes(category.id),
            )}
            title="Our Ministry Videos"
            type="videos"
            limit={3}
          />
        </div>
      </section>

      <section className="bible-verses-section">
        <div className="container">
          <div className="bible-section-heading">
            <span>
              <BookOpen size={20} /> God's Word
            </span>
            <h2>Our Inspiring Bible Verses (KJV)</h2>
          </div>

          <div className="bible-verses-grid">
            {verses.map((verse, index) => (
              <article className="bible-verse-card" key={verse.reference}>
                <span className="bible-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <VideoContainer
        title="Bible Study Group – Ministry Videos"
        categories={[requestedVideos.bibleStudyGroup]}
        columns={3}
      />

      <section className="bible-founder-section">
        <div className="container">
          <div className="bible-founder-icon">
            <HeartHandshake size={32} />
          </div>
          <h2>Pastor P. R. Pani</h2>
          <p>Founder Cum President</p>
          <span>ONLINE PRAYER TOWER INDIA – GOD'S FAMILY INDIA</span>
        </div>
      </section>
    </main>
  );
}

export default BibleStudyGroups;

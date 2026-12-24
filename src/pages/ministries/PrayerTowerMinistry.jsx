import { useState } from "react";
import {
  HeartHandshake,
  HandHeart,
  Target,
  BookOpen,
  Users,
  Phone,
  MessageCircle,
  Church,
  Cross,
  Globe,
  Heart,
  ShieldCheck,
} from "lucide-react";
import "../../styles/pages/PrayerTowerMinistry.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const visionItems = [
  "Encourage every believer to develop a consistent and meaningful prayer life.",
  "Pray for the spiritual, emotional and family needs of people.",
  "Intercede for the sick, suffering, poor, needy, lonely and helpless.",
  "Pray for families experiencing conflict, separation, financial difficulties and other challenges.",
  "Encourage people to trust in Almighty God during difficult seasons of life.",
  "Strengthen churches, pastors, evangelists, missionaries and Christian ministries through prayer.",
  "Organise online prayer meetings and fasting prayer meetings.",
  "Promote unity, love, forgiveness and spiritual growth among believers.",
  "Encourage people to study and follow the teachings of the Holy Bible.",
  "Pray for the salvation of souls and the spread of the Gospel throughout the world.",
];

const missionItems = [
  "Pray for individuals and families facing different challenges.",
  "Provide prayer support to people who request spiritual assistance.",
  "Encourage believers to seek God's wisdom and guidance through prayer.",
  "Conduct regular online prayer meetings through Zoom and Google Meet.",
  "Organise special online fasting prayer meetings.",
  "Pray for healing, deliverance, family peace, spiritual growth and God's guidance.",
  "Encourage people to repent, forgive others and live according to God's Word.",
  "Support people who feel discouraged, rejected, lonely or spiritually weak.",
  "Pray for children, parents, marriages, churches, communities and nations.",
  "Encourage believers to become faithful prayer partners and intercessors.",
];

const prayerActivities = [
  "24/7 Prayer Ministry.",
  "Prayer and Counselling Ministry.",
  "Prayer Tower Ministry.",
  "Personal and Family Prayer.",
  "Intercessory Prayer Ministry.",
  "Online Prayer Meetings.",
  "Online Fasting Prayer Meetings.",
  "Prayer for Healing and Recovery.",
  "Prayer for Family Peace and Unity.",
  "Prayer for Children and Parents.",
  "Prayer for Spiritual Growth.",
  "Prayer for Salvation and Deliverance.",
  "Prayer for Pastors, Churches and Christian Ministries.",
  "Prayer Fellowships and Group Intercession.",
  "Special Prayer Programmes for Individuals and Families.",
];

const prayerAreas = [
  "Salvation and a new life in Jesus Christ.",
  "Spiritual growth and the anointing of the Holy Spirit.",
  "Healing from sickness and infirmities.",
  "Family peace, unity and reconciliation.",
  "Marriage and husband-and-wife relationships.",
  "The blessing of children and family life.",
  "Deliverance from sinful habits and destructive behaviour.",
  "Wisdom, guidance and important life decisions.",
  "Education, employment and livelihood.",
  "Financial difficulties and family responsibilities.",
  "Comfort and strength during suffering and bereavement.",
  "Protection and guidance for children and young people.",
  "Pastors, missionaries, evangelists and church leaders.",
  "Revival, spiritual awakening and the growth of God's Church.",
  "Peace, justice and the welfare of nations.",
];

const bibleVerses = [
  {
    reference: "1 Thessalonians 5:17",
    text: "Pray without ceasing.",
  },
  {
    reference: "Jeremiah 33:3",
    text: "Call unto me, and I will answer thee, and shew thee great and mighty things, which thou knowest not.",
  },
  {
    reference: "Philippians 4:6–7",
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.\nAnd the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
  },
  {
    reference: "James 5:16",
    text: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.",
  },
  {
    reference: "Matthew 7:7–8",
    text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you:\nFor every one that asketh receiveth; and he that seeketh findeth; and to him that knocketh it shall be opened.",
  },
  {
    reference: "Matthew 18:19–20",
    text: "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven.\nFor where two or three are gathered together in my name, there am I in the midst of them.",
  },
  // {
  //   reference: "2 Chronicles 7:14",
  //   text: "If my people, which are called by my name, shall humble themselves, and pray, and seek my face, and turn from their wicked ways; then will I hear from heaven, and will forgive their sin, and will heal their land.",
  // },
];

function PrayerContacts() {
  return (
    <section className="prayer-contact-section">
      <div className="prayer-contact-heading">
        <MessageCircle size={28} />
        <div>
          <h3>24X7 Prayer Support</h3>
          <p>Connect with us through WhatsApp for prayer support.</p>
        </div>
      </div>

      <div className="prayer-contact-grid">
        {phoneNumbers.map((number) => (
          <a
            href={`https://wa.me/${number.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="prayer-contact-link"
            key={number}
          >
            <Phone size={17} />
            <span>{number}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function NumberedList({ items }) {
  return (
    <ol className="prayer-numbered-list">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ol>
  );
}

function PrayerTowerMinistry() {
  return (
    <main className="prayer-tower-page">
      <section className="prayer-tower-hero">
        <div className="container">
          <span className="prayer-tower-eyebrow">PRAYER AND COUNSELLING</span>
          <h1>Prayer Tower Ministry</h1>
          <p className="prayer-tower-subtitle">
            A Ministry of Prayer, Intercession and Spiritual Care.
          </p>
          <div className="prayer-tower-hero-icon">
            <HeartHandshake size={42} />
          </div>
        </div>
      </section>

      <section className="prayer-tower-section">
        <div className="container">
          <div className="prayer-tower-intro">
            <span className="prayer-section-label">OUR MINISTRY</span>
            <h2>A Ministry of Prayer, Intercession and Spiritual Care</h2>

            <p>
              Prayer is one of the most important foundations of Christian life
              and ministry. It is our privilege to approach Almighty God through
              our Lord and Saviour Jesus Christ, bringing before Him our
              thanksgiving, worship, needs, struggles, burdens and
              supplications.
            </p>

            <p>
              GOD’S FAMILY INDIA – ONLINE PRAYER TOWER INDIA is committed to
              praying for individuals, families, churches, communities and
              people throughout India and beyond. Through our Prayer and
              Counselling Ministry, we seek to encourage people to develop a
              personal relationship with Almighty God, grow in faith, experience
              the comfort of His Word and receive spiritual guidance according
              to the Holy Bible.
            </p>

            <p>
              We believe that prayer is not merely asking God for our needs; it
              is also an expression of worship, fellowship, obedience,
              thanksgiving, surrender and complete dependence upon Him.
            </p>

            <p>
              Our desire is to stand with people who are passing through
              difficult circumstances, offering prayerful support, biblical
              encouragement and compassionate spiritual care.
            </p>
          </div>

          <PrayerContacts />
        </div>
      </section>

      <section className="prayer-tower-section prayer-tower-soft">
        <div className="container">
          <div className="prayer-section-heading">
            <div className="prayer-section-icon">
              <Target size={28} />
            </div>
            <span className="prayer-section-label">OUR VISION</span>
            <h2>Our Vision</h2>
          </div>

          <p className="prayer-section-description">
            Our vision is to establish a powerful and united prayer movement
            through which people from different nations, communities, churches
            and backgrounds can come together in the presence of Almighty God.
          </p>

          <h3 className="prayer-list-heading">We desire to:</h3>
          <NumberedList items={visionItems} />
        </div>
      </section>

      <section className="prayer-tower-section">
        <div className="container">
          <div className="prayer-section-heading">
            <div className="prayer-section-icon">
              <HeartHandshake size={28} />
            </div>
            <span className="prayer-section-label">OUR MISSION</span>
            <h2>Our Mission</h2>
          </div>

          <p className="prayer-section-description">
            Our mission is to make prayer an essential part of Christian living
            and to provide spiritual encouragement to people through biblical
            prayer, intercession, counselling and fellowship.
          </p>

          <h3 className="prayer-list-heading">
            Through this ministry, we aim to:
          </h3>
          <div className="prayer-card-grid">
            {missionItems.map((item, index) => (
              <div className="prayer-info-card" key={index}>
                <span className="prayer-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="prayer-tower-section prayer-tower-soft">
        <div className="container">
          <div className="prayer-section-heading">
            <div className="prayer-section-icon">
              <HandHeart size={28} />
            </div>
            <span className="prayer-section-label">PRAYER ACTIVITIES</span>
            <h2>Our Main Prayer Activities</h2>
          </div>

          <p className="prayer-section-description">
            ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA is committed to
            various prayer-related activities, including:
          </p>

          <div className="prayer-activities-grid">
            {prayerActivities.map((activity, index) => (
              <div className="prayer-activity-card" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{activity}</p>
              </div>
            ))}
          </div>

          <p className="prayer-section-note">
            These activities are intended to help people grow in faith,
            experience Christian fellowship and remain rooted in the teachings
            of the Holy Bible.
          </p>
        </div>
      </section>

      <section className="prayer-tower-section">
        <div className="container">
          <div className="prayer-section-heading">
            <div className="prayer-section-icon">
              <Heart size={28} />
            </div>
            <span className="prayer-section-label">INTERCESSION</span>
            <h2>Our Areas of Prayer and Intercession</h2>
          </div>

          <p className="prayer-section-description">
            We welcome prayer requests concerning:
          </p>

          <div className="prayer-areas-grid">
            {prayerAreas.map((area, index) => (
              <div className="prayer-area-item" key={index}>
                <ShieldCheck size={19} />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="prayer-tower-section prayer-tower-soft">
        <div className="container">
          <PrayerContacts />

          <YouTubeMedia
            categories={youtubeVideoCategories.filter((category) =>
              ["googleMeetRecordings"].includes(category.id),
            )}
            title="Our Ministry Videos"
            type="videos"
            limit={3}
          />

         

          <div className="prayer-section-heading prayer-verses-heading">
            <div className="prayer-section-icon">
              <BookOpen size={28} />
            </div>
            <span className="prayer-section-label">HOLY BIBLE – KJV</span>
            <h2>Our Inspiring Bible Verses</h2>
          </div>

          <div className="prayer-verses-grid">
            {bibleVerses.map((verse, index) => (
              <article className="prayer-verse-card" key={verse.reference}>
                <span className="prayer-verse-number">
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
            title="Prayer Tower Ministry – Google Meet Videos"
            categories={[requestedVideos.prayerTowerMinistry]}
            columns={3}
          />

      <section className="prayer-tower-closing">
        <div className="container">
          <Cross size={36} />
          <h2>Let Us Come Together in Prayer</h2>
          <p>
            Standing together in faith, interceding for individuals, families,
            churches and nations through the love and grace of Almighty God.
          </p>
          <span>PRAYER TOWER MINISTRY – GOD’S FAMILY INDIA</span>
        </div>
      </section>
      
    </main>
  );
}

export default PrayerTowerMinistry;

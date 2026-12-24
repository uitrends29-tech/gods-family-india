import {
  BookOpen,
  Church,
  Eye,
  Target,
  Users,
  HeartHandshake,
  MessageCircle,
  Phone,
  Cross,
  Building2,
} from "lucide-react";

import "../../styles/pages/BuildingChurches.css";
import CompassionImages from "../../components/galleries/CompassionImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contactNumbers = ["+918754054789", "+919677486631", "+918124013328"];

const objectives = [
  "To establish small churches in tribal and rural villages.",
  "To start house churches and cottage prayer fellowships.",
  "To establish regular prayer cells in unreached communities.",
  "To reach villages, towns, and cities where the Gospel needs to be shared.",
  "To teach the Holy Bible to new believers and growing Christian families.",
  "To encourage regular worship, prayer, and Christian fellowship.",
  "To conduct Sunday School programs for children.",
  "To identify and train faithful local Christian leaders.",
  "To provide discipleship and spiritual guidance to new believers.",
  "To strengthen newly established congregations through biblical teaching and fellowship.",
  "To encourage believers to participate in evangelism and outreach activities.",
  "To develop Christ-centred communities that demonstrate God's love, mercy, and compassion.",
];

const activities = [
  "Establishing small churches in tribal and rural villages.",
  "Starting house churches and cottage prayer fellowships.",
  "Establishing regular prayer cells in unreached communities.",
  "Conducting Sunday School programs for children.",
  "Organising regular worship and prayer meetings.",
  "Teaching the Holy Bible to new believers and Christian families.",
  "Conducting Bible study and discipleship programs.",
  "Identifying and preparing local Christian leaders.",
  "Encouraging Christian fellowship, unity, and mutual support.",
  "Supporting the spiritual growth of newly established congregations.",
  "Conducting Gospel outreach in villages, towns, and cities.",
  "Encouraging believers to share their faith and serve their communities.",
];

const bibleVerses = [
  {
    reference: "Matthew 16:18",
    title: "Jesus Christ Builds His Church",
    verse:
      "And I say also unto thee, That thou art Peter, and upon this rock I will build my church; and the gates of hell shall not prevail against it.",
  },
  {
    reference: "Matthew 28:19–20",
    title: "The Great Commission",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Acts 2:42",
    title: "The Fellowship of Believers",
    verse:
      "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Acts 2:47",
    title: "The Lord Adds to His Church",
    verse:
      "Praising God, and having favour with all the people. And the Lord added to the church daily such as should be saved.",
  },
  {
    reference: "Acts 14:23",
    title: "Establishing Leadership in Churches",
    verse:
      "And when they had ordained them elders in every church, and had prayed with fasting, they commended them to the Lord, on whom they believed.",
  },
  {
    reference: "1 Corinthians 3:9",
    title: "God's Building",
    verse:
      "For we are labourers together with God: ye are God's husbandry, ye are God's building.",
  },
  {
    reference: "Ephesians 2:19–22",
    title: "God's Household and Spiritual Building",
    verse:
      "Now therefore ye are no more strangers and foreigners, but fellowcitizens with the saints, and of the household of God; And are built upon the foundation of the apostles and prophets, Jesus Christ himself being the chief corner stone; In whom all the building fitly framed together groweth unto an holy temple in the Lord: In whom ye also are builded together for an habitation of God through the Spirit.",
  },
  {
    reference: "Hebrews 10:24–25",
    title: "Encouraging Christian Fellowship",
    verse:
      "And let us consider one another to provoke unto love and to good works:",
  },
];

const churchVisionPoints = [
  "A place where the Gospel of Jesus Christ is preached.",
  "A place where people worship Almighty God.",
  "A place where the Holy Bible is taught faithfully.",
  "A place where believers gather for prayer and fellowship.",
  "A place where new believers receive spiritual guidance.",
  "A place where children receive biblical instruction.",
  "A place where Christian leaders are trained and encouraged.",
  "A place where the suffering and needy receive prayer and compassionate care.",
  "A place where believers are equipped for Christian service.",
];

const churchObjectives = [
  "To establish churches in tribal and rural villages.",
  "To support the development of house churches and prayer fellowships.",
  "To provide opportunities for regular Christian worship and prayer.",
  "To establish places where the Holy Bible can be taught and studied.",
  "To encourage new believers to grow through discipleship and fellowship.",
  "To identify and prepare faithful local leaders.",
  "To encourage children and families to participate in spiritual programs.",
  "To strengthen newly established congregations.",
  "To promote unity, love, peace, and cooperation among believers.",
  "To encourage churches to participate in evangelism and compassionate service.",
];

function ContactNumbers() {
  return (
    <div className="building-contact-list">
      {contactNumbers.map((number) => (
        <a
          href={`https://wa.me/${number.replace("+", "")}`}
          target="_blank"
          rel="noreferrer"
          className="building-contact-link"
          key={number}
        >
          <MessageCircle size={17} />
          {number}
        </a>
      ))}
    </div>
  );
}

function NumberedList({ items }) {
  return (
    <ol className="building-numbered-list">
      {items.map((item, index) => (
        <li key={index}>
          <span className="building-list-number">{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export default function BuildingChurches() {
  return (
    <main className="building-page">
      <section className="building-hero">
        <div className="building-hero-overlay">
          <div className="container">
            <span className="building-hero-label">CHURCH PLANTING</span>
            <h1>Building Churches</h1>
            <p>
              Establishing Churches, Prayer Fellowships, and Sunday School
              Programs in Unreached Villages and Communities
            </p>
          </div>
        </div>
      </section>

      {/* Church Planting Introduction */}
      <section className="building-section">
        <div className="container">
          <div className="building-intro-grid">
            <div className="building-intro-icon">
              <Church size={42} />
            </div>

            <div className="building-intro-content">
              <span className="building-eyebrow">OUR MINISTRY</span>
              <h2>Church Planting</h2>

              <p>
                Church Planting is one of the important objectives of ONLINE
                PRAYER TOWER INDIA - GOD’S FAMILY INDIA. Our desire is to
                establish and strengthen Christ-centred churches, house
                churches, prayer cells, and Christian fellowships in tribal
                villages, rural villages, towns, and other communities where
                people have limited opportunities to hear the Gospel, study the
                Holy Bible, and participate in Christian fellowship.
              </p>

              <p>
                We believe that the Church is not merely a building made of
                bricks and cement. The Church is a community of believers who
                worship Almighty God, follow Jesus Christ, study His Word, pray
                together, encourage one another, and serve people with love and
                compassion.
              </p>

              <p>
                Through evangelism, prayer meetings, Bible teaching,
                discipleship, and local leadership development, we seek to
                establish and strengthen Christian fellowships among unreached
                and underserved communities.
              </p>

              <p>
                Our desire is to see people from every village, town, city,
                tribe, and community receive the opportunity to hear the Gospel,
                accept Jesus Christ, grow spiritually, and worship God together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="building-section building-soft-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <Eye size={25} />
            </div>
            <span className="building-eyebrow">OUR PURPOSE</span>
            <h2>Our Vision</h2>
          </div>

          <div className="building-text-panel">
            <p>
              Our vision is to establish and strengthen Christ-centred churches,
              house churches, prayer cells, and Christian fellowships throughout
              India and beyond, particularly in unreached villages and
              communities where access to Christian fellowship and biblical
              teaching is limited.
            </p>
            <p>
              We desire to see every local fellowship become a place of worship,
              prayer, biblical teaching, spiritual growth, Christian unity, and
              compassionate service.
            </p>
          </div>
        </div>
      </section>

      <CompassionImages />

      {/* Prayer Contacts */}
      <section className="building-contact-section">
        <div className="container">
          <div className="building-contact-grid">
            <div className="building-contact-card">
              <div className="building-contact-heading">
                <MessageCircle size={22} />
                <h3>Contact Number for Prayer Support</h3>
              </div>
              <ContactNumbers />
            </div>

            <div className="building-contact-card">
              <div className="building-contact-heading">
                <Phone size={22} />
                <h3>Phone Number for Prayer Support</h3>
              </div>
              <ContactNumbers />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="building-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <Target size={25} />
            </div>
            <span className="building-eyebrow">OUR COMMITMENT</span>
            <h2>Our Mission</h2>
          </div>

          <div className="building-mission-panel">
            <p>
              Our mission is to proclaim the Gospel of Jesus Christ, establish
              Christian fellowships, teach the Holy Bible, develop local
              Christian leaders, strengthen believers through discipleship, and
              encourage regular worship, prayer, and fellowship in every
              community we reach.
            </p>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="building-section building-soft-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <Target size={25} />
            </div>
            <span className="building-eyebrow">OUR GOALS</span>
            <h2>Our Objectives</h2>
            <p>Through our Church Planting Ministry, we seek:</p>
          </div>

          <NumberedList items={objectives} />
        </div>
      </section>

      {/* Activities */}
      <section className="building-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <Users size={25} />
            </div>
            <span className="building-eyebrow">OUR OUTREACH</span>
            <h2>Our Church Planting Activities</h2>
            <p>
              Our Church Planting Ministry may include the following activities,
              according to the needs and opportunities of different communities:
            </p>
          </div>

          <NumberedList items={activities} />
        </div>
      </section>
    

      {/* Help Contacts */}
      <section className="building-contact-section">
        <div className="container">
          <div className="building-contact-grid">
            <div className="building-contact-card">
              <div className="building-contact-heading">
                <HeartHandshake size={22} />
                <h3>Contact Number for Help Support</h3>
              </div>
              <ContactNumbers />
            </div>

            <div className="building-contact-card">
              <div className="building-contact-heading">
                <Phone size={22} />
                <h3>Mobile Number for Prayer Support</h3>
              </div>
              <ContactNumbers />
            </div>
          </div>
        </div>
      </section>

      {/* Biblical Foundation */}
      <section className="building-section building-verses-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <BookOpen size={25} />
            </div>
            <span className="building-eyebrow">GOD’S WORD</span>
            <h2>Biblical Foundation of Church Planting – KJV</h2>
          </div>

          <div className="building-verses-grid">
            {bibleVerses.map((item, index) => (
              <article className="building-verse-card" key={item.reference}>
                <span className="building-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.reference}</h3>
                <h4>{item.title}</h4>
                <p>“{item.verse}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Building Churches Section */}
      <section className="building-section building-soft-section">
        <div className="container">
          <div className="building-intro-grid">
            <div className="building-intro-icon">
              <Building2 size={40} />
            </div>

            <div className="building-intro-content">
              <span className="building-eyebrow">PLACES OF WORSHIP</span>
              <h2>
                Establishing Places of Worship, Prayer, Fellowship, and Biblical
                Teaching
              </h2>

              <p>
                A church building can provide a dedicated place where believers
                gather to worship Almighty God, pray together, study the Holy
                Bible, receive spiritual teaching, and encourage one another in
                Christian fellowship.
              </p>

              <p>
                At ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA, we desire to
                establish and strengthen churches, prayer halls, house churches,
                and Christian fellowships, particularly in tribal villages,
                rural villages, and unreached communities where people have
                limited opportunities for regular Christian worship and biblical
                teaching.
              </p>

              <p>
                We believe that every community should have the opportunity to
                hear the Gospel, learn the Word of God, worship Jesus Christ,
                and grow together in faith.
              </p>

              <p>
                Our desire is to encourage the establishment of Christ-centred
                places of worship where individuals and families can seek God,
                receive biblical instruction, grow spiritually, and participate
                in Christian fellowship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision for Building Churches */}
      <section className="building-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <Eye size={25} />
            </div>
            <span className="building-eyebrow">OUR VISION</span>
            <h2>Our Vision for Building Churches</h2>
            <p>
              Our vision is to see churches and Christian fellowships
              established in villages, towns, cities, and remote communities so
              that people from every background can have opportunities to
              worship God and learn His Word.
            </p>
            <p className="building-desire-text">
              We desire to see every church become:
            </p>
          </div>

          <NumberedList items={churchVisionPoints} />
        </div>
      </section>

      {/* Building Church Objectives */}
      <section className="building-section building-soft-section">
        <div className="container">
          <div className="building-section-heading">
            <div className="building-heading-icon">
              <Target size={25} />
            </div>
            <span className="building-eyebrow">OUR GOALS</span>
            <h2>Our Objectives</h2>
          </div>

          <NumberedList items={churchObjectives} />
        </div>
      </section>
        <VideoContainer
        title="Building Churches – Ministry Videos"
        categories={[requestedVideos.buildingChurches]}
        columns={3}
      />
    </main>
  );
}

import {
  HeartHandshake,
  Target,
  House,
  BookOpen,
  Users,
  HandHeart,
  MessageCircle,
  Phone,
  Church,
  Cross,
  CalendarCheck,
} from "lucide-react";
import "../../styles/pages/HouseVisit.css";
import CombinedMinistryImages from "../../components/galleries/CombinedMinistryImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const visionItems = [
  "Maintain regular contact with individuals and families who have heard the Gospel.",
  "Encourage new believers to grow in their faith.",
  "Provide continuous prayer support and spiritual encouragement.",
  "Help people understand and follow the teachings of the Holy Bible.",
  "Encourage regular prayer, Bible reading and Christian fellowship.",
  "Strengthen families through home visits and cottage prayer meetings.",
  "Establish meaningful fellowship through WhatsApp groups.",
  "Conduct Bible study groups for spiritual learning and growth.",
  "Identify people who need further prayer, counselling, discipleship or pastoral care.",
  "Encourage believers to share the Gospel and serve others with love and compassion.",
];

const missionItems = [
  "Follow up with people who have received the message of salvation.",
  "Visit families and encourage them through prayer and God's Word.",
  "Organise cottage prayer meetings in homes.",
  "Create opportunities for believers to fellowship and pray together.",
  "Use WhatsApp groups for spiritual encouragement and communication.",
  "Conduct Bible study groups to help people understand Scripture.",
  "Encourage new believers to develop Christian habits and spiritual discipline.",
  "Pray for people who are facing personal, family or spiritual difficulties.",
  "Guide believers towards regular participation in prayer and fellowship.",
  "Encourage Christian love, unity, forgiveness and mutual support.",
];

const houseVisitObjectives = [
  "To visit individuals and families and encourage them through God's Word.",
  "To pray for families experiencing difficulties and challenges.",
  "To organise prayer meetings in homes and neighbourhoods.",
  "To encourage family members to pray and worship together.",
  "To share the Gospel of Jesus Christ with people who have not yet received it.",
  "To strengthen new believers through regular spiritual encouragement.",
  "To teach families the importance of Bible reading and prayer.",
  "To promote love, forgiveness, unity and understanding within families.",
  "To identify people who need prayer, counselling and further spiritual guidance.",
  "To encourage Christian fellowship among neighbours and communities.",
  "To pray for the sick, elderly, lonely, poor and suffering.",
  "To help establish small prayer fellowships in different localities.",
];

const houseVisitActivities = [
  "Personal visits to individuals and families.",
  "Family prayer and worship.",
  "Cottage prayer meetings.",
  "Reading and sharing the Holy Bible.",
  "Prayer for sick and suffering family members.",
  "Prayer for children, parents and marriages.",
  "Encouragement for new believers.",
  "Sharing the Gospel with family members and neighbours.",
  "Biblical guidance for family relationships.",
  "Prayer for peace, unity and reconciliation.",
  "Encouragement for regular Bible study and Christian fellowship.",
  "Follow-up visits for continued spiritual encouragement.",
];

const meetingProgramme = [
  "Welcome and opening prayer.",
  "Praise and worship.",
  "Reading a passage from the Holy Bible.",
  "Sharing a short biblical message.",
  "Family and personal prayer.",
  "Intercessory prayer for neighbours and the community.",
  "Prayer for sick and suffering people.",
  "Sharing testimonies and thanksgiving, where participants wish to do so.",
  "Closing prayer.",
];

const verses = [
  {
    reference: "Acts 2:46",
    text: "And they, continuing daily with one accord in the temple, and breaking bread from house to house, did eat their meat with gladness and singleness of heart,",
  },
  {
    reference: "Acts 5:42",
    text: "And daily in the temple, and in every house, they ceased not to teach and preach Jesus Christ.",
  },
  {
    reference: "Romans 16:5",
    text: "Likewise greet the church that is in their house. Salute my well-beloved Epaenetus, who is the firstfruits of Achaia unto Christ.",
  },
  {
    reference: "Philemon 1:2",
    text: "And to our beloved Apphia, and Archippus our fellow soldier, and to the church in thy house:",
  },
  {
    reference: "Joshua 24:15",
    text: "And if it seem evil unto you to serve the LORD, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the LORD.",
  },
  {
    reference: "Deuteronomy 6:6–7",
    text: "And these words, which I command thee this day, shall be in thine heart: And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  // {
  //   reference: "Matthew 18:20",
  //   text: "For where two or three are gathered together in my name, there am I in the midst of them.",
  // },
];

function ContactLinks({ title }) {
  return (
    <div className="house-contact">
      <div className="house-contact-heading">
        <MessageCircle size={21} />
        <h3>{title}</h3>
      </div>

      <div className="house-contact-numbers">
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
    <ol className="house-numbered-list">
      {items.map((item, index) => (
        <li key={index}>
          <span className="house-list-number">{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function BulletList({ items }) {
  return (
    <ul className="house-bullet-list">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function HouseVisit() {
  return (
    <main className="house-visit-page">
      <section className="house-hero">
        <div className="container">
          <span className="house-eyebrow">FOLLOW-UP MINISTRY</span>
          <div className="house-hero-icon">
            <House size={36} />
          </div>
          <h1>House Visit</h1>
          <p>
            Continuously Caring for, Encouraging, and Strengthening Those Who
            Have Heard the Gospel
          </p>
          <div className="house-hero-quote">
            “Preach the Gospel, Pray for the People, Love the Needy, Serve the
            Suffering, Make Disciples, and Glorify Almighty God.”
          </div>
        </div>
      </section>

      <section className="house-section">
        <div className="container">
          <div className="house-intro">
            <p>
              Sharing the Gospel is not the end of our responsibility. After
              introducing people to the love, truth and salvation of Jesus
              Christ, it is equally important to continue caring for them,
              encouraging them and helping them grow in their faith.
            </p>
            <p>
              Follow-up is an essential part of Christian ministry. It involves
              maintaining meaningful contact with individuals and families who
              have heard the Gospel, received prayer, participated in ministry
              programmes or expressed a desire to know more about the Lord Jesus
              Christ.
            </p>
            <p>
              ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA is committed to
              providing continuous spiritual encouragement, prayer support,
              biblical guidance and Christian fellowship through personal
              visits, cottage prayer meetings, WhatsApp groups, Bible study
              groups, telephone calls and online communication.
            </p>
            <p>
              Our desire is not simply to reach people with the Gospel, but also
              to walk alongside them as they learn the Word of God, develop a
              regular prayer life, strengthen their relationship with Jesus
              Christ and become faithful followers of Him.
            </p>
          </div>

          <ContactLinks title="Submit Your Prayer Request" />
          <ContactLinks title="Share Your Prayer Request" />
        </div>
      </section>

      <section className="house-section house-soft-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <Target size={20} /> Our Vision
            </span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to establish a caring and spiritually united
              Christian family in which every person receives encouragement,
              prayerful support and opportunities to grow in the knowledge of
              God's Word.
            </p>
            <h3>We desire to:</h3>
          </div>
          <NumberedList items={visionItems} />
        </div>
      </section>

      <section className="house-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <HeartHandshake size={20} /> Our Mission
            </span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to care for, encourage, strengthen and guide people
              continuously so that they may grow in Christ and remain firm in
              their faith.
            </p>
            <h3>Through this ministry, we seek to:</h3>
          </div>
          <BulletList items={missionItems} />
        </div>
      </section>

      <section className="house-section house-soft-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <HandHeart size={20} /> Our Ministry Activities
            </span>
            <h2>Our Main Follow-Up Activities</h2>
            <p>Our Follow-Up Ministry includes three important areas:</p>
          </div>

          <div className="house-activity-grid">
            <article className="house-activity-card">
              <House size={30} />
              <h3>1. House Visits and Cottage Prayer Meetings</h3>
              <p>
                Visiting individuals and families, praying together in their
                homes, sharing God's Word and encouraging Christian fellowship.
              </p>
            </article>

            <article className="house-activity-card">
              <MessageCircle size={30} />
              <h3>2. WhatsApp Groups</h3>
              <p>
                Using WhatsApp groups to share Bible verses, prayer points,
                spiritual messages, meeting information and encouragement.
              </p>
            </article>

            <article className="house-activity-card">
              <BookOpen size={30} />
              <h3>3. Bible Study Groups</h3>
              <p>
                Bringing believers together to study the Holy Bible, understand
                Christian teachings and grow spiritually.
              </p>
            </article>
          </div>

          <p className="house-note">
            These activities are intended to help people remain connected with
            Christian fellowship and continue growing in their relationship with
            Jesus Christ.
          </p>
        </div>
      </section>

      <section className="house-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <Church size={20} /> Cottage Prayer Meetings
            </span>
            <h2>Cottage Prayer Meetings</h2>
          </div>

          <div className="house-intro">
            <p>
              The home is one of the most important places for prayer,
              fellowship, encouragement and spiritual growth. Throughout the
              Holy Bible, we find examples of God's people gathering in homes to
              pray, worship, teach the Word of God and encourage one another.
            </p>
            <p>
              ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA believes that
              visiting families and conducting cottage prayer meetings are
              valuable ways to share God's love and strengthen Christian
              fellowship.
            </p>
            <p>
              Through house visits, we seek to meet individuals and families
              personally, understand their needs, pray with them, share biblical
              encouragement and help them grow in their relationship with Jesus
              Christ.
            </p>
            <p>
              A cottage prayer meeting provides an opportunity for family
              members, neighbours, friends and believers to gather together in a
              home for prayer, Bible reading, worship and fellowship.
            </p>
            <p>
              Our desire is to make every home a place where people can seek
              Almighty God, learn His Word, experience Christian love and
              encourage one another in faith.
            </p>
          </div>
        </div>
      </section>

      <section className="house-section house-soft-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <Target size={20} /> Objectives
            </span>
            <h2>Objectives of House Visits and Cottage Prayer Meetings</h2>
            <p>Our main objectives are:</p>
          </div>
          <NumberedList items={houseVisitObjectives} />
        </div>
      </section>

      <section className="house-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <Users size={20} /> House Visit Activities
            </span>
            <h2>Our House Visit Activities</h2>
            <p>Our house visit ministry may include:</p>
          </div>
          <BulletList items={houseVisitActivities} />
        </div>
      </section>

      <section className="house-section house-soft-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <CalendarCheck size={20} /> Meeting Programme
            </span>
            <h2>Cottage Prayer Meeting Programme</h2>
            <p>
              A cottage prayer meeting may include the following activities:
            </p>
          </div>
          <NumberedList items={meetingProgramme} />
          <p className="house-note">
            The programme can be arranged according to the needs and convenience
            of the host family and participants.
          </p>
        </div>
      </section>

      <section className="house-section">
        <div className="container">
          <ContactLinks title="Send Your Prayer Request" />
          <ContactLinks title="Contact for Prayer Request" />
          <CombinedMinistryImages />
        </div>
      </section>

      <section className="house-verses-section">
        <div className="container">
          <div className="house-section-heading">
            <span>
              <BookOpen size={20} /> God's Word
            </span>
            <h2>Our Inspiring Bible Verses (KJV)</h2>
          </div>

          <div className="house-verses-grid">
            {verses.map((verse, index) => (
              <article className="house-verse-card" key={verse.reference}>
                <div className="house-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <VideoContainer
        title="House Visit – Ministry Videos"
        categories={[requestedVideos.houseVisit]}
        columns={3}
      />

      <section className="house-closing">
        <div className="container">
          <Cross size={34} />
          <h2>Strengthening Families Through Prayer and God's Word</h2>
          <p>
            Caring for Individuals and Families Through House Visits, Cottage
            Prayer Meetings and Continued Spiritual Encouragement
          </p>
          <span>HOUSE VISIT – GOD'S FAMILY INDIA</span>
        </div>
      </section>
    </main>
  );
}

export default HouseVisit;

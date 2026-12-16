
import {
  MessageCircle,
  Target,
  BookOpen,
  Users,
  HeartHandshake,
  ShieldCheck,
  Phone,
  Smartphone,
  Globe,
  HandHeart,
} from "lucide-react";
import "../../styles/pages/WhatsAppGroups.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";

const contacts = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const objectives = [
  "Share daily Bible verses and spiritual messages.",
  "Encourage members to develop a regular prayer life.",
  "Share prayer requests and intercede for one another.",
  "Communicate online prayer meeting information.",
  "Announce fasting prayer meetings and special programmes.",
  "Share Bible teaching and spiritual encouragement.",
  "Strengthen fellowship among believers and prayer partners.",
  "Encourage new believers in their Christian journey.",
  "Share information about ministry activities and outreach programmes.",
  "Promote love, unity, forgiveness and mutual encouragement.",
  "Provide a convenient way to communicate with ministry participants.",
  "Encourage members to share the Gospel and the love of Jesus Christ.",
];

const activities = [
  "Daily Holy Bible verses.",
  "Bible-based spiritual messages.",
  "Morning and evening prayer encouragement.",
  "Prayer requests and intercessory support.",
  "Healing and family prayer information.",
  "Baby blessing and family prayer information.",
  "Online prayer meeting announcements.",
  "Online fasting prayer meeting announcements.",
  "Bible study materials.",
  "Christian teachings and spiritual guidance.",
  "Ministry news and programme updates.",
  "Encouraging testimonies shared with permission.",
  "Christian fellowship and mutual encouragement.",
];

const groupTypes = [
  {
    letter: "A",
    title: "General Christian Fellowship Group",
    description:
      "For sharing Bible verses, spiritual encouragement, ministry information and Christian fellowship.",
  },
  {
    letter: "B",
    title: "Prayer Request Group",
    description:
      "For sharing prayer requests and encouraging members to pray for individuals and families.",
  },
  {
    letter: "C",
    title: "Online Prayer Meeting Group",
    description:
      "For communicating prayer meeting schedules, joining links and relevant announcements.",
  },
  {
    letter: "D",
    title: "Fasting Prayer Group",
    description:
      "For sharing fasting prayer information, biblical encouragement and prayer points.",
  },
  {
    letter: "E",
    title: "Bible Study Group",
    description:
      "For sharing Bible study topics, Scripture passages, questions and spiritual learning materials.",
  },
  {
    letter: "F",
    title: "Ministry and Volunteer Group",
    description:
      "For communicating ministry activities, outreach programmes, responsibilities and coordination among authorised volunteers.",
  },
];

const guidelines = [
  "Share messages that are consistent with Christian faith and biblical teachings.",
  "Respect every member regardless of background or personal circumstances.",
  "Avoid arguments, abusive language, personal attacks and unnecessary controversies.",
  "Do not circulate false information, misleading messages or unverified claims.",
  "Avoid posting unrelated advertisements, commercial promotions or spam.",
  "Respect the privacy of other members.",
  "Do not share another person's prayer request, telephone number, photograph or personal information outside the group without permission.",
  "Do not use the group to harass, threaten or embarrass anyone.",
  "Follow the instructions of the group administrators.",
  "Use the group for its intended spiritual and fellowship purposes.",
];

const verses = [
  {
    reference: "Hebrews 10:24–25",
    text: "And let us consider one another to provoke unto love and to good works: Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "Colossians 3:16",
    text: "Let the word of Christ dwell in you richly in all wisdom; teaching and admonishing one another in psalms and hymns and spiritual songs, singing with grace in your hearts to the Lord.",
  },
  {
    reference: "Ephesians 4:29",
    text: "Let no corrupt communication proceed out of your mouth, but that which is good to the use of edifying, that it may minister grace unto the hearers.",
  },
  {
    reference: "1 Thessalonians 5:11",
    text: "Wherefore comfort yourselves together, and edify one another, even as also ye do.",
  },
  {
    reference: "Proverbs 27:17",
    text: "Iron sharpeneth iron; so a man sharpeneth the countenance of his friend.",
  },
  {
    reference: "1 Peter 4:10",
    text: "As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.",
  },
  {
    reference: "Ephesians 4:3",
    text: "Endeavouring to keep the unity of the Spirit in the bond of peace.",
  },
];

function WhatsAppContacts({ title }) {
  return (
    <div className="wa-contact-box">
      <div className="wa-contact-heading">
        <MessageCircle size={21} />
        <h3>{title}</h3>
      </div>

      <div className="wa-contact-list">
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

function WhatsAppGroups() {
  return (
    <main className="whatsapp-groups-page">
      <section className="wa-hero">
        <div className="container">
          <span className="wa-eyebrow">
            FOLLOW-UP MINISTRY
          </span>

          <div className="wa-hero-icon">
            <MessageCircle size={38} />
          </div>

          <h1>WhatsApp Groups</h1>
          <p>
            Sharing God's Word, Prayer Requests and Spiritual Encouragement
          </p>
        </div>
      </section>

      <section className="wa-section">
        <div className="container">
          <div className="wa-intro">
            <p>
              In today's world, digital communication provides valuable
              opportunities to remain connected with people across different
              cities, villages, states and nations.
            </p>
            <p>
              WhatsApp is one of the communication platforms through which
              people can share messages, communicate with groups and remain
              connected regardless of geographical distance.
            </p>
            <p>
              ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA uses WhatsApp
              communication and fellowship groups to encourage believers,
              share the Word of God, communicate prayer information and
              strengthen relationships among prayer partners and members.
            </p>
            <p>
              Our desire is to use digital communication responsibly and
              meaningfully to spread biblical encouragement, promote
              Christian fellowship and help people remain connected with
              the ministry.
            </p>
            <p>
              Through our WhatsApp groups, we seek to encourage people to
              pray regularly, read the Holy Bible, participate in spiritual
              programmes and support one another in Christian love.
            </p>
          </div>

          <WhatsAppContacts title="Prayer Request Contact Number" />
          <WhatsAppContacts title="Prayer Request Phone Number" />
        </div>
      </section>

      <section className="wa-section wa-soft-section">
        <div className="container">
          <div className="wa-section-heading">
            <span><Target size={20} /> Our Objectives</span>
            <h2>Objectives of Our WhatsApp Groups</h2>
            <p>Our WhatsApp groups aim to:</p>
          </div>

          <ol className="wa-numbered-list">
            {objectives.map((item, index) => (
              <li key={index}>
                <span className="wa-number">{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wa-section">
        <div className="container">
          <div className="wa-section-heading">
            <span><Smartphone size={20} /> Group Activities</span>
            <h2>Main Activities in Our WhatsApp Groups</h2>
            <p>Our WhatsApp fellowship groups may be used for:</p>
          </div>

          <div className="wa-activity-grid">
            {activities.map((activity, index) => (
              <div className="wa-activity-item" key={index}>
                <span className="wa-activity-check">✓</span>
                <p>{activity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wa-section wa-soft-section">
        <div className="container">
          <div className="wa-section-heading">
            <span><Users size={20} /> Fellowship Groups</span>
            <h2>Different Types of WhatsApp Fellowship Groups</h2>
            <p>
              Depending on ministry needs, separate groups may be organised for:
            </p>
          </div>

          <div className="wa-group-grid">
            {groupTypes.map((group) => (
              <article className="wa-group-card" key={group.letter}>
                <span className="wa-group-letter">{group.letter}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wa-section">
        <div className="container">
          <div className="wa-section-heading">
            <span><ShieldCheck size={20} /> Group Guidelines</span>
            <h2>Guidelines for WhatsApp Group Members</h2>
            <p>
              To maintain a peaceful, respectful and spiritually encouraging
              environment, all members are requested to follow these guidelines:
            </p>
          </div>

          <ol className="wa-numbered-list">
            {guidelines.map((item, index) => (
              <li key={index}>
                <span className="wa-number">{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>

          <div className="wa-privacy-note">
            <ShieldCheck size={25} />
            <p>
              Participation in a group should be voluntary. Members should be
              informed about the group's purpose and privacy considerations
              before joining.
            </p>
          </div>
        </div>
      </section>

      <section className="wa-section wa-soft-section">
        <div className="container">
          <WhatsAppContacts title="Prayer Request Mobile Number" />
          <WhatsAppContacts title="Prayer Request WhatsApp Number" />

           <YouTubeMedia
          categories={youtubeVideoCategories.filter((category) =>
            ["googleMeetRecordings"].includes(category.id),
          )}
          title="Our Ministry Videos"
          type="videos"
          limit={3}
        />
        </div>
      </section>

      <section className="wa-verses-section">
        <div className="container">
          <div className="wa-section-heading">
            <span><BookOpen size={20} /> God's Word</span>
            <h2>Our Inspiring Bible Verses (KJV)</h2>
          </div>

          <div className="wa-verses-grid">
            {verses.map((verse, index) => (
              <article className="wa-verse-card" key={verse.reference}>
                <span className="wa-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wa-join-section">
        <div className="container">
          <div className="wa-join-icon">
            <HeartHandshake size={34} />
          </div>
          <h2>Join Our WhatsApp Fellowship</h2>
          <p>
            We warmly invite believers, prayer partners, families and people
            who desire to grow spiritually to participate in the WhatsApp
            fellowship activities of GOD’S FAMILY INDIA – ONLINE PRAYER
            TOWER INDIA.
          </p>
          <p>
            Through these groups, let us share God's Word, pray for one
            another, encourage those who are discouraged and strengthen
            our Christian fellowship.
          </p>
          <p>
            Let us use technology as a means of sharing God's Word,
            spreading His love and encouraging people in faith.
          </p>
          <p className="wa-join-note">
            Interested individuals may contact the ministry through its
            official communication channels to enquire about the appropriate
            WhatsApp group and joining procedure.
          </p>
          <div className="wa-join-label">
            ONLINE PRAYER TOWER INDIA – GOD'S FAMILY INDIA
          </div>
        </div>
      </section>
    </main>
  );
}

export default WhatsAppGroups;


import {
  BookOpen,
  Eye,
  HeartHandshake,
  Cross,
  Target,
  Phone,
  Church,
  HandHeart,
  GraduationCap,
  Users,
  Globe,
  Heart,
} from "lucide-react";
import "../../styles/pages/MissionVision.css";
import CombinedMinistryImages from "../../components/galleries/CombinedMinistryImages";

const visionPoints = [
  "The lost receive the message of salvation through Jesus Christ.",
  "People turn away from sin and walk in holiness and righteousness.",
  "The suffering receive prayer, comfort, encouragement, and compassionate support.",
  "The sick and afflicted receive prayer and appropriate care.",
  "Families experience love, unity, peace, restoration, and reconciliation.",
  "Underprivileged children receive educational encouragement and support.",
  "Believers grow in the knowledge and understanding of the Holy Bible.",
  "New believers become faithful disciples of Jesus Christ.",
  "Christian leaders receive spiritual training and guidance.",
  "Churches, house churches, and prayer fellowships be established in unreached communities.",
  "The Gospel reach people from every nation, tribe, language, village, town, and city.",
  "Individuals and families be spiritually prepared for the Second Coming of our Lord Jesus Christ.",
];

const missionPoints = [
  {
    letter: "A",
    title: "Proclaiming the Gospel",
    description:
      "Sharing the Good News of Jesus Christ through personal evangelism, street evangelism, village outreach, tribal ministry, Gospel literature, social media, and other available platforms.",
  },
  {
    letter: "B",
    title: "Prayer and Spiritual Support",
    description:
      "Praying for individuals and families experiencing sickness, suffering, family problems, childlessness, financial difficulties, spiritual struggles, loneliness, rejection, and other challenges of life.",
  },
  {
    letter: "C",
    title: "Biblical Teaching and Discipleship",
    description:
      "Teaching the Holy Bible, strengthening believers, encouraging spiritual growth, developing Christian character, and preparing faithful disciples of Jesus Christ.",
  },
  {
    letter: "D",
    title: "Follow-Up and Spiritual Counselling",
    description:
      "Providing continued spiritual encouragement, biblical guidance, prayer support, fellowship, and follow-up care to those who receive the Gospel and seek spiritual guidance.",
  },
  {
    letter: "E",
    title: "Church Planting",
    description:
      "Establishing churches, house churches, prayer cells, cottage prayer fellowships, and Christian gatherings in unreached and underserved communities.",
  },
  {
    letter: "F",
    title: "Love and Compassion",
    description:
      "Demonstrating the love of God through compassionate service to the poor, sick, blind, persons with disabilities, people affected by leprosy, orphans, widows, beggars, destitute individuals, and other vulnerable communities.",
  },
  {
    letter: "G",
    title: "Children's Educational and Welfare Support",
    description:
      "Supporting underprivileged children through educational assistance, free tuition, learning support, spiritual encouragement, and moral teaching wherever possible.",
  },
  {
    letter: "H",
    title: "Spiritual Meetings and Programmes",
    description:
      "Conducting prayer meetings, fasting prayers, Bible studies, Gospel programmes, revival meetings, healing and deliverance prayer gatherings, discipleship camps, leadership training, and other Christian programmes.",
  },
];

const bibleVerses = [
  {
    reference: "Corinthians 13:13 (KJV)",
    text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity.",
  },
  {
    reference: "Matthew 5:16 (KJV)",
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
  },
  {
    reference: "Colossians 3:23–24 (KJV)",
    text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men; Knowing that of the Lord ye shall receive the reward of the inheritance: for ye serve the Lord Christ.",
  },
  {
    reference: "Galatians 6:9–10 (KJV)",
    text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not. As we have therefore opportunity, let us do good unto all men, especially unto them who are of the household of faith.",
  },
  {
    reference: "Peter 4:10 (KJV)",
    text: "As every man hath received the gift, even so minister the same one to another, as good stewards of the manifold grace of God.",
  },
  {
    reference: "Hebrews 6:10 (KJV)",
    text: "For God is not unrighteous to forget your work and labour of love, which ye have shewed toward his name, in that ye have ministered to the saints, and do minister.",
  },
  {
    reference: "John 3:18 (KJV)",
    text: "My little children, let us not love in word, neither in tongue; but in deed and in truth.",
  },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function PrayerContact() {
  return (
    <section className="mv-contact">
      <div className="mv-contact-icon">
        <Phone size={25} />
      </div>

      <div className="mv-contact-content">
        <span className="mv-section-label">WE ARE HERE TO PRAY WITH YOU</span>
        <h2>24/7 Hours Online Prayer Contact</h2>
        <p>
          You can contact our Prayer Tower through WhatsApp at any time.
        </p>

        <div className="mv-phone-list">
          {prayerNumbers.map((number) => (
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
              key={number}
            >
              <Phone size={15} />
              {number}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function MissionVision() {
  return (
    <main className="mission-vision-page">
      <section className="mv-hero">
        <div className="container">
          <span className="mv-hero-label">
            <BookOpen size={17} />
            ABOUT US
          </span>
          <h1>Mission and Vision</h1>
          <p>
            ONLINE PRAYER TOWER INDIA – GOD'S FAMILY INDIA
          </p>
        </div>
      </section>

      <div className="container mv-container">
        {/* Who We Are */}
        <section className="mv-section mv-who">
          <div className="mv-section-heading">
            <span className="mv-section-icon"><HeartHandshake /></span>
            <div>
              <span className="mv-section-label">ABOUT OUR MINISTRY</span>
              <h2>WHO WE ARE</h2>
            </div>
          </div>

          <p>
            <strong>ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA</strong> is
            a Christian ministry established with a sincere commitment to
            serve Almighty God by proclaiming the Gospel of our Lord Jesus
            Christ and demonstrating His infinite love, truth, power, glory,
            holiness, righteousness, mercy, and compassion to people throughout
            India and beyond.
          </p>

          <p>
            We believe that serving Almighty God is not limited to preaching,
            worship, and prayer alone; it must also be demonstrated through
            practical expressions of love, kindness, mercy, compassion, and
            service to humanity.
          </p>

          <p>
            Our ministry is founded upon the teachings of the Holy Bible and
            the Great Commission of our Lord Jesus Christ. We are committed to
            reaching the unreached, preaching the Gospel to the lost, praying
            for the suffering, encouraging the discouraged, strengthening the
            weak, caring for the neglected, supporting the needy, teaching the
            Word of God, making disciples, and establishing Christian
            fellowships.
          </p>

          <p>
            We desire to become instruments in the hands of Almighty God to
            bring spiritual encouragement, biblical guidance, hope, comfort,
            and the message of eternal salvation to individuals and families.
          </p>

          <p>
            Through our evangelistic activities, prayer ministry, discipleship
            programmes, online spiritual gatherings, Christian fellowship,
            and love and compassion outreach, we seek to fulfil the purpose
            for which God has called His people to serve.
          </p>

          <div className="mv-motto">
            <Heart size={24} />
            <div>
              <span>OUR MINISTRY MOTTO</span>
              <h3>
                PREACH THE GOSPEL, PRAY FOR THE PEOPLE, LOVE THE NEEDY,
                SERVE THE SUFFERING, MAKE DISCIPLES, AND GLORIFY ALMIGHTY GOD.
              </h3>
            </div>
          </div>
        </section>

        {/* Foundation */}
        <section className="mv-section">
          <div className="mv-section-heading">
            <span className="mv-section-icon"><Cross /></span>
            <div>
              <span className="mv-section-label">WHAT GUIDES US</span>
              <h2>2. OUR FOUNDATION AND INSPIRATION</h2>
            </div>
          </div>

          <p>
            The foundation of our ministry is the Holy Bible, the inspired
            Word of God, and the teachings of our Lord and Saviour Jesus Christ.
          </p>

          <p>
            We believe that the Gospel of Jesus Christ is the message of
            salvation, forgiveness, redemption, reconciliation with God, and
            eternal life.
          </p>

          <p>
            Our ministry is inspired by the life, teachings, love, humility,
            holiness, righteousness, mercy, and compassion demonstrated by
            our Lord Jesus Christ.
          </p>

          <p>
            We believe that every person needs to hear the Gospel, understand
            the love of God, turn away from sin, receive forgiveness through
            Jesus Christ, and walk in obedience to the Word of God.
          </p>

          <p>
            Our desire is to share the truth of the Holy Bible with people
            from every nation, tribe, language, community, village, town, and
            city without discrimination based on social background or
            financial condition.
          </p>

          <p>
            We also believe that genuine Christian faith must be expressed
            through love and compassionate service, particularly towards
            those who are poor, sick, helpless, rejected, neglected, and
            suffering.
          </p>
        </section>

        <PrayerContact />

        {/* Vision */}
        <section className="mv-section">
          <div className="mv-section-heading">
            <span className="mv-section-icon"><Eye /></span>
            <div>
              <span className="mv-section-label">OUR PURPOSE</span>
              <h2>3. OUR VISION</h2>
            </div>
          </div>

          <p className="mv-section-intro">
            Our vision is to proclaim the life-changing Gospel of Jesus Christ
            throughout India and the world and to share the love, truth, grace,
            holiness, righteousness, mercy, and saving power of Almighty God
            with every possible individual and family.
          </p>

          <h3 className="mv-subheading">We desire to see:</h3>

          <div className="mv-vision-grid">
            {visionPoints.map((point, index) => (
              <div className="mv-vision-card" key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section className="mv-section">
          <div className="mv-section-heading">
            <span className="mv-section-icon"><Target /></span>
            <div>
              <span className="mv-section-label">OUR COMMITMENT</span>
              <h2>4. OUR MISSION</h2>
            </div>
          </div>

          <p className="mv-section-intro">
            Our mission is to serve Almighty God faithfully through spiritual,
            evangelistic, prayer, discipleship, social outreach, and
            humanitarian activities.
          </p>

          <h3 className="mv-subheading">We are committed to:</h3>

          <div className="mv-mission-list">
            {missionPoints.map((item) => (
              <article className="mv-mission-card" key={item.letter}>
                <span className="mv-mission-letter">{item.letter}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <PrayerContact />

          <CombinedMinistryImages />
        {/* Bible verses */}
        <section className="mv-section mv-bible-section">
          <div className="mv-section-heading">
            <span className="mv-section-icon"><BookOpen /></span>
            <div>
              <span className="mv-section-label">SCRIPTURE THAT INSPIRES US</span>
              <h2>INSPIRATION FROM THE HOLY BIBLE</h2>
            </div>
          </div>

          <div className="mv-verses-grid">
            {bibleVerses.map((verse, index) => (
              <article className="mv-verse-card" key={verse.reference}>
                <span className="mv-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </section>

        {/* Founder */}
        <section className="mv-founder">
          <div className="mv-founder-icon">
            <Church size={32} />
          </div>
          <span>ONLINE PRAYER TOWER INDIA</span>
          <h2>GOD'S FAMILY INDIA</h2>
          <div className="mv-founder-divider" />
          <p>Pastor P. R. Pani</p>
          <strong>Founder Cum President</strong>
        </section>
      </div>
    </main>
  );
}

import {
  HeartHandshake,
  Heart,
  Users,
  BookOpen,
  HandHeart,
  Phone,
} from "lucide-react";
import "../../styles/pages/LoveAndCompassion.css";
import SEO from "../../components/common/SEO";

const contactNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const objectives = [
  "To demonstrate the love of God through practical acts of kindness, mercy, and compassion.",
  "To reach sick and suffering people with prayer, encouragement, and appropriate support.",
  "To extend compassionate care to blind people and persons with physical disabilities.",
  "To encourage and support people affected by leprosy.",
  "To reach beggars, destitute individuals, and people living in extremely difficult circumstances.",
  "To encourage and support widows, orphans, and fatherless children.",
  "To extend educational and welfare support to children from extremely poor families wherever possible.",
  "To encourage poor and needy families who lack basic necessities.",
  "To provide spiritual encouragement to people rejected or neglected by their families and society.",
  "To pray for women and couples longing for the gift of a child.",
  "To promote love, kindness, forgiveness, dignity, and respect for every individual.",
  "To encourage churches, believers, volunteers, and people of goodwill to participate in compassionate service.",
];

const specialConcern = [
  "Sick and suffering people.",
  "Blind people.",
  "Persons with physical disabilities.",
  "People affected by leprosy.",
  "Beggars and destitute individuals.",
  "Widows and women facing difficult circumstances.",
  "Orphans and fatherless children.",
  "Children from extremely poor families.",
  "Women and couples longing for the gift of a child.",
  "People rejected or neglected by their own families and society.",
  "Underprivileged and vulnerable communities.",
  "Poor and needy families who lack basic necessities.",
  "Individuals and families experiencing loneliness, sorrow, hardship, and discouragement.",
];

const activities = [
  "Visiting sick and suffering people and praying for them.",
  "Encouraging blind people and persons with disabilities.",
  "Extending compassionate support to people affected by leprosy.",
  "Helping beggars and destitute individuals wherever possible.",
  "Encouraging widows, orphans, and fatherless children.",
  "Supporting the education and welfare of underprivileged children.",
  "Extending assistance to poor and needy families according to available resources.",
  "Providing spiritual encouragement and prayer support to suffering individuals.",
  "Visiting vulnerable communities and understanding their needs.",
  "Encouraging people who are rejected, neglected, or isolated.",
  "Promoting love, unity, kindness, and mutual support within communities.",
  "Encouraging Christian believers to participate in humanitarian and compassionate activities.",
];

const bibleVerses = [
  {
    reference: "Matthew 25:35–36 – Caring for People in Need",
    verse:
      "For I was an hungred, and ye gave me meat: I was thirsty, and ye gave me drink: I was a stranger, and ye took me in: Naked, and ye clothed me: I was sick, and ye visited me: I was in prison, and ye came unto me.",
  },
  {
    reference: "Matthew 25:40 – Serving Others Is Serving Christ",
    verse:
      "And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
  },
  {
    reference: "James 1:27 – Pure Religion",
    verse:
      "Pure religion and undefiled before God and the Father is this, To visit the fatherless and widows in their affliction, and to keep himself unspotted from the world.",
  },
  {
    reference: "Proverbs 19:17 – Lending to the Lord",
    verse:
      "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Proverbs 14:31 – Honouring God by Helping the Poor",
    verse:
      "He that oppresseth the poor reproacheth his Maker: but he that honoureth him hath mercy on the poor.",
  },
  {
    reference: "Isaiah 58:10 – Caring for the Hungry and Afflicted",
    verse:
      "And if thou draw out thy soul to the hungry, and satisfy the afflicted soul; then shall thy light rise in obscurity, and thy darkness be as the noon day:",
  },
];

function ContactNumbers({ title }) {
  return (
    <div className="lac-contact">
      <div className="lac-contact-heading">
        <Phone size={19} />
        <h3>{title}</h3>
      </div>

      <div className="lac-contact-list">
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
    <div className="lac-section-heading">
      {eyebrow && <span>{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function LoveAndCompassion() {
  return (
    <>
      <SEO
        title="Love and Compassion Ministry"
        description="Explore the love and compassion ministry of GOD'S FAMILY INDIA, supporting children, families and people in need through compassionate outreach."
        path="/love-and-compassion"
      />
      <main className="lac-page">
        {/* Hero */}
        <section className="lac-hero">
          <div className="lac-hero-content">
            <span className="lac-hero-label">LOVE AND COMPASSION</span>
            <div className="lac-hero-icon">
              <HeartHandshake size={34} />
            </div>
            <h1>Love and Compassion</h1>
            <p>
              Sharing the Infinite Love, Care, Mercy, and Compassion of Almighty
              God with the Suffering, Needy, Rejected, and Neglected People of
              Society
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="lac-section lac-intro-section">
          <div className="lac-container">
            <div className="lac-intro-layout">
              <div className="lac-intro-icon">
                <HandHeart size={54} />
              </div>

              <div className="lac-intro-content">
                <span className="lac-eyebrow">OUR MINISTRY</span>
                <h2>Love in Action, Compassion in Service</h2>

                <p>
                  This ministry is founded on the biblical truth that genuine
                  Christian faith must be demonstrated not only through words,
                  preaching, and prayer but also through practical acts of love,
                  kindness, mercy, generosity, and compassionate service.
                </p>

                <p>
                  Love and compassion are fundamental expressions of the
                  Christian faith. The Holy Bible teaches us to love God and our
                  neighbours, care for those who are suffering, help the needy,
                  encourage the discouraged, and demonstrate kindness towards
                  people who are neglected, rejected, and deprived of proper
                  care and support.
                </p>

                <p>
                  At ONLINE PRAYER TOWER INDIA - GOD&apos;S FAMILY INDIA, we
                  believe that serving God also means serving His people. Our
                  desire is to demonstrate the love of Almighty God not only
                  through preaching the Gospel and praying for people but also
                  through practical care, kindness, support, and compassionate
                  service.
                </p>

                <p>
                  We desire to reach individuals and families who are suffering
                  physically, emotionally, socially, spiritually, and
                  economically. We especially have a concern for people who are
                  vulnerable, neglected, rejected, or deprived of basic
                  necessities and opportunities.
                </p>

                <p>
                  Our special concern includes sick and suffering people, blind
                  people, persons with physical disabilities, people affected by
                  leprosy, beggars, destitute individuals, widows, orphans,
                  fatherless children, children from extremely poor families,
                  and poor and needy families.
                </p>

                <p>
                  We also desire to encourage women and couples longing for the
                  gift of a child and people who have been rejected or neglected
                  by their families and society.
                </p>

                <p>
                  Through our Compassion Programs and Children&apos;s Ministry,
                  we seek to share God&apos;s love, care, kindness, mercy, and
                  compassion with people and help them experience dignity, hope,
                  encouragement, and a sense of belonging.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="lac-section lac-contact-section">
          <div className="lac-container">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="Charity Contact Information"
            />
            <div className="lac-contact-grid">
              <ContactNumbers title="FOR CHARITY CONTACT NUMBER" />
              <ContactNumbers title="FOR CHARITY MOBILE NUMBER" />
            </div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="lac-section lac-light-section">
          <div className="lac-container">
            <div className="lac-two-column">
              <article className="lac-info-card">
                <div className="lac-card-icon">
                  <Heart size={27} />
                </div>
                <span className="lac-eyebrow">OUR VISION</span>
                <h2>Our Vision</h2>
                <p>
                  Our vision is to demonstrate the infinite love and compassion
                  of Almighty God by reaching suffering, poor, needy,
                  vulnerable, rejected, and neglected people throughout India
                  and beyond.
                </p>
                <p>
                  We desire to see people who are suffering receive
                  encouragement, families in difficulty receive compassionate
                  support, vulnerable children receive educational
                  opportunities, and neglected individuals experience love,
                  dignity, hope, and care.
                </p>
              </article>

              <article className="lac-info-card">
                <div className="lac-card-icon">
                  <HandHeart size={27} />
                </div>
                <span className="lac-eyebrow">OUR MISSION</span>
                <h2>Our Mission</h2>
                <p>
                  Our mission is to serve God by serving His people, especially
                  the poor, sick, blind, disabled, orphaned, widowed, rejected,
                  neglected, and needy communities, through prayer,
                  encouragement, practical assistance, educational support, and
                  compassionate service.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="lac-section">
          <div className="lac-container">
            <SectionHeading
              eyebrow="OUR PURPOSE"
              title="Our Objectives"
              description="Through our Love and Compassion Ministry, we seek:"
            />

            <div className="lac-number-grid">
              {objectives.map((item, index) => (
                <div className="lac-number-card" key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Special Concern */}
        <section className="lac-section lac-light-section">
          <div className="lac-container">
            <SectionHeading
              eyebrow="WHO WE SERVE"
              title="Our Special Concern"
              description="Our ministry desires to reach and encourage the following people and communities:"
            />

            <div className="lac-list-grid">
              {specialConcern.map((item) => (
                <div className="lac-list-item" key={item}>
                  <Heart size={17} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Activities */}
        <section className="lac-section">
          <div className="lac-container">
            <SectionHeading
              eyebrow="SERVING WITH LOVE"
              title="Our Compassionate Activities"
              description="Our compassionate activities may include:"
            />

            <div className="lac-activity-grid">
              {activities.map((item, index) => (
                <div className="lac-activity-card" key={item}>
                  <div className="lac-activity-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compassion Contact */}
        <section className="lac-section lac-contact-section">
          <div className="lac-container">
            <div className="lac-contact-grid">
              <ContactNumbers title="FOR COMPASSION CONTACT NUMBER" />
              <ContactNumbers title="FOR COMPASSION MOBILE NUMBER" />
            </div>
          </div>
        </section>

        {/* Biblical Foundation */}
        <section className="lac-section lac-bible-section">
          <div className="lac-container">
            <SectionHeading
              eyebrow="GOD'S WORD"
              title="Our Biblical Foundation – KJV"
            />

            <div className="lac-bible-grid">
              {bibleVerses.map((item, index) => (
                <article className="lac-verse-card" key={item.reference}>
                  <div className="lac-verse-icon">
                    <BookOpen size={22} />
                  </div>
                  <span className="lac-verse-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.reference}</h3>
                  <p>“{item.verse}”</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="lac-section lac-commitment-section">
          <div className="lac-container">
            <div className="lac-commitment-card">
              <div className="lac-commitment-icon">
                <HeartHandshake size={38} />
              </div>
              <span className="lac-eyebrow">OUR PROMISE</span>
              <h2>Our Commitment</h2>

              <p>
                At ONLINE PRAYER TOWER INDIA - GOD&apos;S FAMILY INDIA, we
                believe that every human being deserves dignity, kindness,
                respect, and compassionate care.
              </p>

              <p>
                We desire to reach people who are suffering, neglected,
                rejected, and deprived of proper care and support. We believe
                that even a small act of genuine kindness can bring
                encouragement and hope to someone experiencing hardship.
              </p>

              <p>
                We therefore encourage believers, churches, Christian
                organisations, volunteers, and people of goodwill to join hands
                in serving vulnerable communities and demonstrating the love of
                Jesus Christ.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default LoveAndCompassion;

import {
  HeartHandshake,
  GraduationCap,
  BookOpen,
  Heart,
  Users,
  Phone,
  School,
} from "lucide-react";
import "../../styles/pages/ChildrenMinistry.css";
import PoorChildrenImages from "../../components/galleries/PoorChildrenImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contactNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const specialConcern = [
  "Children from extremely poor families.",
  "Children from tribal and rural communities.",
  "Orphans and fatherless children.",
  "Children of widows and destitute families.",
  "Children of beggars.",
  "Children from families affected by leprosy.",
  "Children from economically disadvantaged communities.",
  "Children who lack proper educational resources.",
  "Children who need educational encouragement and spiritual guidance.",
  "Vulnerable children who require additional care and support.",
];

const activities = [
  {
    title: "1. Free Tuition and Educational Support",
    description:
      "We desire to provide educational encouragement and free tuition support wherever possible, especially for children who cannot afford additional educational assistance.",
    items: [
      "Providing free tuition and learning support.",
      "Helping children understand their school lessons.",
      "Supporting children who need additional academic guidance.",
      "Encouraging regular study habits.",
      "Helping children improve their academic performance.",
    ],
  },
  {
    title: "2. Basic Learning and Academic Development",
    description:
      "We desire to help children improve their basic learning abilities and develop confidence in their education.",
    items: [
      "Reading and writing practice.",
      "Basic mathematics learning.",
      "Language development.",
      "General knowledge activities.",
      "Homework assistance.",
      "Educational games and learning activities.",
      "Encouraging curiosity and independent learning.",
    ],
  },
  {
    title: "3. Encouraging School Attendance and Continued Education",
    description:
      "Education is important for the development and future opportunities of every child. We desire to encourage children and their families to understand the importance of regular school attendance and continued education.",
    items: [
      "Encouraging children to attend school regularly.",
      "Motivating children to continue their studies.",
      "Encouraging parents to support their children's education.",
      "Helping identify educational difficulties.",
      "Guiding families towards available educational opportunities.",
    ],
  },
  {
    title: "4. Educational Resources and Learning Materials",
    description:
      "Some children lack the basic educational resources needed for their studies. Where resources are available, we desire to support children through:",
    items: [
      "Notebooks and writing materials.",
      "Pens, pencils, and other stationery.",
      "Educational books.",
      "Learning materials.",
      "Other essential educational resources.",
    ],
  },
  {
    title: "5. Spiritual and Moral Teaching",
    description:
      "Along with education, children need guidance to develop good character, moral values, and spiritual understanding.",
    items: [
      "Teaching Bible stories.",
      "Introducing children to the love of Jesus Christ.",
      "Teaching honesty and truthfulness.",
      "Encouraging respect and obedience.",
      "Teaching kindness and compassion.",
      "Encouraging prayer and thanksgiving.",
      "Teaching forgiveness and patience.",
      "Developing discipline and responsibility.",
    ],
  },
  {
    title: "6. Children's Prayer and Worship Programs",
    description:
      "We desire to encourage children to develop a meaningful relationship with Almighty God from an early age.",
    items: [
      "Children's prayer meetings.",
      "Praise and worship songs.",
      "Bible memory verses.",
      "Bible storytelling.",
      "Thanksgiving prayers.",
      "Prayer for families and friends.",
      "Children's spiritual gatherings.",
    ],
  },
  {
    title: "7. Developing Good Character and Confidence",
    description:
      "We desire to help children develop positive attitudes and qualities that will benefit them throughout their lives.",
    items: [
      "Encouraging self-confidence.",
      "Teaching discipline and responsibility.",
      "Developing communication skills.",
      "Encouraging teamwork and cooperation.",
      "Teaching respect for parents, teachers, and elders.",
      "Encouraging kindness towards others.",
      "Helping children discover and develop their abilities.",
    ],
  },
  {
    title: "8. Special Support for Vulnerable Children",
    description:
      "We desire to extend compassionate support to children from particularly vulnerable families, including children of beggars and people affected by leprosy, wherever possible. Our concern is to encourage these children, support their educational development, and help them experience dignity, acceptance, hope, and belonging.",
    items: [],
  },
  {
    title: "9. Children's Educational and Spiritual Programs in Villages",
    description:
      "We desire to encourage children's educational and spiritual activities in tribal villages, rural villages, and small towns.",
    items: [
      "Children's learning activities.",
      "Basic educational support.",
      "Bible stories and moral lessons.",
      "Prayer and worship.",
      "Educational encouragement.",
      "Good character development.",
      "Activities that promote confidence and creativity.",
    ],
  },
];

const bibleVerses = [
  {
    reference: "Proverbs 22:6 – Guide Children in the Right Way",
    verse:
      "Train up a child in the way he should go: and when he is old, he will not depart from it.",
  },
  {
    reference: "Mark 10:14 – Jesus Welcomes Children",
    verse:
      "But when Jesus saw it, he was much displeased, and said unto them, Suffer the little children to come unto me, and forbid them not: for of such is the kingdom of God.",
  },
  {
    reference: "Matthew 19:14 – The Importance of Children",
    verse:
      "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
  },
  {
    reference: "Psalm 127:3 – Children Are God's Heritage",
    verse:
      "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "Deuteronomy 6:6–7 – Teach God's Word to Children",
    verse:
      "And these words, which I command thee this day, shall be in thine heart: And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  {
    reference: "2 Timothy 3:15 – Knowing the Scriptures from Childhood",
    verse:
      "And that from a child thou hast known the holy scriptures, which are able to make thee wise unto salvation through faith which is in Christ Jesus.",
  },
];

function ContactNumbers({ title }) {
  return (
    <div className="cm-contact-card">
      <h3>
        <Phone size={19} /> {title}
      </h3>
      <div className="cm-contact-numbers">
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
    <div className="cm-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function ChildrenMinistry() {
  return (
    <main className="cm-page">
      <section className="cm-hero">
        <div className="cm-hero-content">
          <span className="cm-hero-label">LOVE AND COMPASSION</span>
          <div className="cm-hero-icon">
            <HeartHandshake size={36} />
          </div>
          <h1>Children Ministry</h1>
          <p>
            Supporting Underprivileged Children Through Education, Spiritual
            Teaching, Moral Guidance, and Compassionate Care
          </p>
        </div>
      </section>

      <section className="cm-section">
        <div className="cm-container cm-intro">
          <div className="cm-intro-icon">
            <GraduationCap size={50} />
          </div>
          <div>
            <span className="cm-eyebrow">OUR MINISTRY</span>
            <h2>Supporting and Encouraging Children</h2>
            <p>
              Children are precious gifts from Almighty God and an important
              part of every family, church, and society. Every child deserves
              love, care, protection, education, encouragement, and
              opportunities to develop their abilities.
            </p>
            <p>
              However, many children from poor, rural, tribal, and economically
              disadvantaged families face difficulties in receiving proper
              educational opportunities and resources. Some children grow up in
              extremely difficult circumstances without adequate support,
              guidance, or encouragement.
            </p>
            <p>
              At GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA, we desire to
              extend special care and support to underprivileged and
              economically disadvantaged children, particularly those from
              extremely poor families.
            </p>
            <p>
              Our Children's Ministry seeks to support children through
              educational encouragement, free tuition and learning support where
              possible, spiritual and moral teaching, and compassionate
              assistance.
            </p>
            <p>
              We especially desire to encourage children from vulnerable
              families, including children of beggars and people affected by
              leprosy, wherever possible.
            </p>
            <p>
              Our prayer is that every child may receive opportunities to learn,
              grow, develop their abilities, build good character, and prepare
              for a better future.
            </p>
          </div>
        </div>
      </section>

      <section className="cm-contact-section">
        <div className="cm-container">
          <div className="cm-contact-grid">
            <ContactNumbers title="CHARITY FOR POOR CHILDREN CONTACT NUMBER" />
            <ContactNumbers title="COMPASSION FOR POOR CHILDREN CONTACT NUMBER" />
          </div>
        </div>
      </section>

      <section className="cm-section cm-soft-section">
        <div className="cm-container cm-vision-grid">
          <article className="cm-info-card">
            <Heart size={30} />
            <span className="cm-eyebrow">OUR VISION</span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to see underprivileged and vulnerable children
              receive opportunities for education, spiritual growth, moral
              development, and a better future.
            </p>
            <p>
              We desire to encourage children to become educated, responsible,
              confident, disciplined, compassionate, and God-fearing individuals
              who can contribute positively to their families and society.
            </p>
          </article>
          <article className="cm-info-card">
            <School size={30} />
            <span className="cm-eyebrow">OUR MISSION</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to support underprivileged children through
              educational assistance, free tuition where possible, spiritual and
              moral teaching, encouragement, and compassionate care, helping
              them learn, grow, and develop their abilities.
            </p>
          </article>
        </div>
      </section>

      <section className="cm-section">
        <div className="cm-container">
          <SectionHeading
            eyebrow="WHO WE CARE FOR"
            title="Our Special Concern"
            description="Our Children's Ministry has a special concern for:"
          />
          <div className="cm-concern-grid">
            {specialConcern.map((item) => (
              <div className="cm-concern-item" key={item}>
                <Heart size={17} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-section cm-soft-section">
        <div className="cm-container">
          <SectionHeading
            eyebrow="EDUCATION, GUIDANCE AND CARE"
            title="Our Children's Ministry Activities"
          />
          <div className="cm-activity-list">
            {activities.map((activity, index) => (
              <article className="cm-activity-card" key={activity.title}>
                <div className="cm-activity-title">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{activity.title.replace(/^\d+\.\s*/, "")}</h3>
                </div>
                <p>{activity.description}</p>
                {activity.items.length > 0 && (
                  <>
                    <h4>Our activities may include:</h4>
                    <ul>
                      {activity.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <PoorChildrenImages />

      <section className="cm-contact-section">
        <div className="cm-container">
          <div className="cm-contact-grid">
            <ContactNumbers title="ONLINE CHARITY MOBILE NUMBER" />
            <ContactNumbers title="ONLINE DONATION MOBILE NUMBER" />
          </div>
        </div>
      </section>

      <section className="cm-section">
        <div className="cm-container">
          <SectionHeading
            eyebrow="GOD'S WORD"
            title="Our Biblical Foundation – KJV"
          />
          <div className="cm-verses-grid">
            {bibleVerses.map((item, index) => (
              <article className="cm-verse-card" key={item.reference}>
                <BookOpen size={24} />
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.reference}</h3>
                <p>“{item.verse}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-footer-section">
        <div className="cm-container cm-footer-content">
          <HeartHandshake size={40} />
          <h2>GOD'S FAMILY INDIA</h2>
          <h3>ONLINE PRAYER TOWER INDIA</h3>
          <p>Serving God by Serving His People.</p>
          <div className="cm-footer-divider" />
          <strong>Pastor P. R. Pani</strong>
          <span>Founder Cum President</span>
        </div>
      </section>

      <VideoContainer
        title="Children Ministry – Videos"
        categories={[requestedVideos.childrenMinistry]}
        columns={3}
      />
    </main>
  );
}

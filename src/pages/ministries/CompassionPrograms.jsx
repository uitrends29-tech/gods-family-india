import {
  HeartHandshake,
  Heart,
  HandHeart,
  BookOpen,
  Phone,
  Users,
} from "lucide-react";
import "../../styles/pages/CompassionPrograms.css";
import CompassionImages from "../../components/galleries/CompassionImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contactNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const programs = [
  {
    title: "1. Ministry Among Sick and Suffering People",
    description:
      "We desire to visit and encourage people who are suffering from sickness, physical weakness, and other difficult circumstances.",
    activities: [
      "Visiting sick and suffering individuals.",
      "Praying for their healing and comfort.",
      "Encouraging patients and their families.",
      "Offering spiritual support during difficult times.",
      "Encouraging appropriate medical care and treatment.",
      "Supporting families facing hardship because of sickness wherever possible.",
    ],
  },
  {
    title: "2. Ministry Among Blind People",
    description:
      "We desire to demonstrate God's love and compassion towards blind people by encouraging them and recognising their dignity, abilities, and individual needs.",
    activities: [
      "Visiting and encouraging blind individuals.",
      "Praying for their comfort, strength, and wellbeing.",
      "Extending compassionate support wherever possible.",
      "Encouraging their participation in community and fellowship activities.",
      "Helping identify educational and welfare opportunities where available.",
    ],
  },
  {
    title: "3. Ministry Among Persons with Physical Disabilities",
    description:
      "We desire to encourage persons with physical disabilities and help them experience dignity, acceptance, love, and belonging.",
    activities: [
      "Visiting and encouraging persons with disabilities.",
      "Praying for them and their families.",
      "Understanding their practical needs.",
      "Encouraging their participation in Christian fellowship.",
      "Providing appropriate assistance wherever possible.",
      "Promoting kindness, respect, and inclusion.",
    ],
  },
  {
    title: "4. Ministry Among People Affected by Leprosy",
    description:
      "People affected by leprosy may experience physical difficulties, social rejection, discrimination, and isolation. We desire to demonstrate the love and compassion of Jesus Christ towards them and encourage them to live with dignity, hope, and confidence.",
    activities: [
      "Visiting people affected by leprosy.",
      "Offering prayer and spiritual encouragement.",
      "Extending compassionate support wherever possible.",
      "Encouraging their families and children.",
      "Helping them identify available welfare and support opportunities.",
      "Promoting dignity, acceptance, and freedom from discrimination.",
    ],
  },
  {
    title: "5. Ministry Among Beggars and Destitute People",
    description:
      "We desire to reach people who are living without proper shelter, food, clothing, family support, or basic necessities.",
    activities: [
      "Identifying individuals and families living in extreme poverty.",
      "Offering prayer and encouragement.",
      "Providing food, clothing, or essential support wherever resources permit.",
      "Helping needy individuals identify available support services.",
      "Encouraging people with kindness, dignity, and respect.",
      "Supporting vulnerable individuals according to available opportunities.",
    ],
  },
  {
    title: "6. Ministry Among Widows",
    description:
      "Widows may experience loneliness, financial difficulties, family challenges, and emotional suffering. We desire to encourage widows through prayer, spiritual fellowship, compassionate care, and appropriate assistance wherever possible.",
    activities: [
      "Visiting and encouraging widows.",
      "Praying for their comfort and strength.",
      "Offering spiritual fellowship and biblical encouragement.",
      "Identifying families requiring additional support.",
      "Encouraging widows to participate in Christian fellowship.",
      "Extending practical assistance according to available resources.",
    ],
  },
  {
    title: "7. Ministry Among Orphans and Fatherless Children",
    description:
      "Children without parental care and support may face many challenges in education, emotional wellbeing, security, and spiritual development. We desire to demonstrate God's love towards these children through encouragement, spiritual teaching, educational support, and compassionate care wherever possible.",
    activities: [
      "Visiting and encouraging orphaned and fatherless children.",
      "Supporting their spiritual and moral development.",
      "Encouraging access to education.",
      "Helping identify educational and welfare opportunities.",
      "Supporting vulnerable children according to available resources.",
      "Encouraging them to grow with confidence, hope, and good character.",
    ],
  },
  {
    title: "8. Ministry Among Poor and Needy Families",
    description:
      "Many families experience hardship because of poverty, unemployment, sickness, family difficulties, and lack of basic necessities. We desire to encourage these families and extend compassionate assistance according to available resources.",
    activities: [
      "Identifying poor and needy families.",
      "Visiting and praying for suffering families.",
      "Providing food, clothing, or essential items wherever possible.",
      "Encouraging families facing difficult circumstances.",
      "Supporting underprivileged children through educational encouragement.",
      "Helping families identify available welfare opportunities.",
    ],
  },
  {
    title: "9. Ministry Among Rejected and Neglected People",
    description:
      "Some individuals experience rejection, loneliness, discrimination, and neglect from their own families or society. We desire to remind them that they are valuable human beings deserving of dignity, kindness, and respect.",
    activities: [
      "Visiting and encouraging neglected individuals.",
      "Offering prayer and spiritual counselling.",
      "Listening to their difficulties with compassion.",
      "Encouraging them through the Word of God.",
      "Helping them identify appropriate support where possible.",
      "Promoting acceptance, kindness, and fellowship.",
    ],
  },
  {
    title:
      "10. Prayer and Encouragement for Women and Couples Longing for a Child",
    description:
      "We desire to pray for women and couples who are longing for the gift of a child and are experiencing sorrow, disappointment, or emotional difficulties.",
    activities: [
      "Praying for couples longing for a child.",
      "Providing biblical encouragement and spiritual support.",
      "Conducting special prayer programs according to ministry arrangements.",
      "Encouraging couples to seek appropriate medical guidance when needed.",
      "Supporting families with kindness, patience, and compassion.",
    ],
  },
  {
    title: "11. Compassionate Outreach in Tribal and Rural Communities",
    description:
      "We desire to reach vulnerable people and families in tribal villages, rural villages, and other underserved communities.",
    activities: [
      "Identifying vulnerable families and communities.",
      "Visiting villages and understanding local needs.",
      "Sharing the Gospel and offering prayer.",
      "Encouraging poor and underprivileged families.",
      "Supporting vulnerable children wherever possible.",
      "Promoting dignity, kindness, and compassionate service.",
    ],
  },
];

const bibleVerses = [
  {
    reference: "Luke 6:36 – Be Merciful",
    verse: "Be ye therefore merciful, as your Father also is merciful.",
  },
  {
    reference: "Ephesians 4:32 – Be Kind and Forgiving",
    verse:
      "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you.",
  },
  {
    reference: "Colossians 3:12 – Put on Compassion and Kindness",
    verse:
      "Put on therefore, as the elect of God, holy and beloved, bowels of mercies, kindness, humbleness of mind, meekness, longsuffering;",
  },
  {
    reference: "1 John 4:11 – Love One Another",
    verse: "Beloved, if God so loved us, we ought also to love one another.",
  },
  {
    reference: "Proverbs 22:9 – Blessing the Generous",
    verse:
      "He that hath a bountiful eye shall be blessed; for he giveth of his bread to the poor.",
  },
  {
    reference: "Psalm 82:3–4 – Defend the Poor and Needy",
    verse:
      "Defend the poor and fatherless: do justice to the afflicted and needy. Deliver the poor and needy: rid them out of the hand of the wicked.",
  },
];

function ContactNumbers({ title }) {
  return (
    <div className="cp-contact-card">
      <h3>
        <Phone size={19} /> {title}
      </h3>
      <div className="cp-contact-numbers">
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
    <div className="cp-section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function CompassionPrograms() {
  return (
    <main className="cp-page">
      <section className="cp-hero">
        <div className="cp-hero-content">
          <span className="cp-hero-label">LOVE AND COMPASSION</span>
          <div className="cp-hero-icon">
            <HeartHandshake size={36} />
          </div>
          <h1>Compassion Programs</h1>
          <p>
            Demonstrating the Love of Jesus Christ Through Practical Care,
            Kindness, Mercy, and Support
          </p>
        </div>
      </section>

      <section className="cp-section">
        <div className="cp-container cp-intro">
          <div className="cp-intro-icon">
            <HandHeart size={48} />
          </div>
          <div>
            <span className="cp-eyebrow">OUR LOVE AND COMPASSION MISSION</span>
            <h2>Serving God by Serving His People</h2>
            <p>
              To serve God by serving His people, especially the poor, sick,
              blind, disabled, orphaned, widowed, rejected, neglected, and needy
              communities.
            </p>
            <p>
              The love of Almighty God is infinite, unconditional, and
              everlasting. As followers of Jesus Christ, we are called to
              demonstrate that love through our words, actions, attitudes, and
              service to others.
            </p>
            <p>
              Compassion means recognising the suffering of others,
              understanding their difficulties, and responding with sincere
              love, kindness, mercy, and practical support.
            </p>
            <p>
              At GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA, we desire to
              reach suffering, poor, needy, rejected, and neglected individuals
              and families through various Compassion Programs.
            </p>
            <p>
              We believe that the ministry of the Gospel should be accompanied
              by genuine love and concern for people who are facing difficult
              circumstances. Therefore, we desire to encourage those who are
              sick, support those who are weak, comfort those who are sorrowful,
              help those who are needy, and stand with people who have been
              rejected or neglected by society.
            </p>
            <p>
              Our Compassion Programs are intended to express the love of God
              through prayer, encouragement, personal care, humanitarian
              assistance, and support according to available resources and
              opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="cp-contact-section">
        <div className="cp-container">
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title="Donation Contact Information"
          />
          <div className="cp-contact-grid">
            <ContactNumbers title="DONATION FOR ORPHANS CONTACT NUMBER" />
            <ContactNumbers title="DONATION FOR POOR AND NEEDY CONTACT NUMBER" />
          </div>
        </div>
      </section>

      <section className="cp-section cp-soft-section">
        <div className="cp-container cp-vision-grid">
          <article className="cp-info-card">
            <Heart size={30} />
            <span className="cp-eyebrow">OUR VISION</span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to see suffering, vulnerable, poor, and neglected
              people experience the love, mercy, kindness, and compassion of
              Almighty God.
            </p>
            <p>
              We desire to reach individuals and families who are living in
              difficult circumstances and help them experience hope, dignity,
              encouragement, and a sense of belonging.
            </p>
          </article>
          <article className="cp-info-card">
            <HandHeart size={30} />
            <span className="cp-eyebrow">OUR MISSION</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to demonstrate the love of Jesus Christ through
              compassionate service, prayer, encouragement, practical
              assistance, and support for suffering, rejected, neglected, and
              needy individuals and communities.
            </p>
          </article>
        </div>
      </section>

      <section className="cp-section">
        <div className="cp-container">
          <SectionHeading
            eyebrow="PRACTICAL COMPASSION"
            title="Our Compassion Programs"
            description="Our ministry seeks to serve people and communities through the following programs:"
          />
          <div className="cp-program-list">
            {programs.map((program, index) => (
              <article className="cp-program-card" key={program.title}>
                <div className="cp-program-heading">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{program.title.replace(/^\d+\.\s*/, "")}</h3>
                </div>
                <p>{program.description}</p>
                <h4>Our activities may include:</h4>
                <ul>
                  {program.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CompassionImages />

      <section className="cp-contact-section">
        <div className="cp-container">
          <div className="cp-contact-grid">
            <ContactNumbers title="DONATION FOR CHARITY CONTACT NUMBER" />
            <ContactNumbers title="DONATION FOR HELPLESS AND NEEDY CONTACT NUMBER" />
          </div>
        </div>
      </section>

      <section className="cp-section cp-soft-section">
        <div className="cp-container">
          <SectionHeading
            eyebrow="GOD'S WORD"
            title="Our Biblical Foundation – KJV"
          />
          <div className="cp-verses-grid">
            {bibleVerses.map((item, index) => (
              <article className="cp-verse-card" key={item.reference}>
                <BookOpen size={24} />
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.reference}</h3>
                <p>“{item.verse}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-section">
        <div className="cp-container">
          <div className="cp-commitment">
            <Users size={38} />
            <span className="cp-eyebrow">OUR COMMITMENT</span>
            <h2>Serving with Genuine Compassion</h2>
            <p>
              We believe that genuine compassion is demonstrated through sincere
              love, practical kindness, and a willingness to stand beside people
              who are suffering.
            </p>
            <p>
              At ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA, we desire to
              encourage churches, Christian organisations, believers,
              volunteers, and people of goodwill to participate in compassionate
              service.
            </p>
            <p>
              We do not want people to feel forgotten, rejected, or neglected.
              Our desire is to encourage them through prayer, the Word of God,
              personal care, and practical support wherever possible.
            </p>
            <h3>OUR COMPASSION MISSION</h3>
            <p>
              To share the love, mercy, kindness, and compassion of Almighty God
              with the suffering, poor, needy, rejected, neglected, and
              vulnerable people of society.
            </p>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Ministry Videos"
        categories={[requestedVideos.compassionPrograms]}
        columns={3}
      />
    </main>
  );
}

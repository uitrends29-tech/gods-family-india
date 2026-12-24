import {
  BookOpen,
  Heart,
  GraduationCap,
  Music,
  Users,
  HandHeart,
  MessageCircle,
} from "lucide-react";
import "../../styles/pages/SundaySchoolPrograms.css";
import PoorChildrenImages from "../../components/galleries/PoorChildrenImages";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contactNumbers = ["+918754054789", "+919677486631", "+918124013328"];

const objectives = [
  "To teach children the Word of God in a simple and understandable manner.",
  "To introduce children to Almighty God and the life and teachings of Jesus Christ.",
  "To teach important Bible stories and biblical principles.",
  "To encourage children to develop the habit of prayer and Bible reading.",
  "To help children understand God's love, mercy, grace, and forgiveness.",
  "To develop Christian character, honesty, kindness, humility, and obedience.",
  "To teach children the importance of loving God and respecting others.",
  "To encourage children to worship God through songs, prayers, and thanksgiving.",
  "To help children understand the importance of truthfulness, discipline, and good behaviour.",
  "To encourage children to become responsible and compassionate individuals.",
  "To provide spiritual and moral teaching appropriate to children's ages.",
  "To encourage children from underprivileged families to participate in biblical and educational programs.",
];

const verses = [
  {
    reference: "Proverbs 22:6",
    title: "Train Children in the Right Way",
    text: "Train up a child in the way he should go: and when he is old, he will not depart from it.",
  },
  {
    reference: "Mark 10:14",
    title: "Jesus Welcomes Children",
    text: "But when Jesus saw it, he was much displeased, and said unto them, Suffer the little children to come unto me, and forbid them not: for of such is the kingdom of God.",
  },
  {
    reference: "Matthew 19:14",
    title: "The Kingdom of Heaven Belongs to Such as These",
    text: "But Jesus said, Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven.",
  },
  {
    reference: "Deuteronomy 6:6–7",
    title: "Teach God's Word to Children",
    text: "And these words, which I command thee this day, shall be in thine heart: And thou shalt teach them diligently unto thy children, and shalt talk of them when thou sittest in thine house, and when thou walkest by the way, and when thou liest down, and when thou risest up.",
  },
  {
    reference: "Ephesians 6:1–2",
    title: "Children Should Honour Their Parents",
    text: "Children, obey your parents in the Lord: for this is right. Honour thy father and mother; which is the first commandment with promise;",
  },
  {
    reference: "2 Timothy 3:15",
    title: "Knowing the Holy Scriptures from Childhood",
    text: "And that from a child thou hast known the holy scriptures, which are able to make thee wise unto salvation through faith which is in Christ Jesus.",
  },
  {
    reference: "Psalm 127:3",
    title: "Children Are God's Heritage",
    text: "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
  },
  {
    reference: "Psalm 34:11",
    title: "Teaching Children the Fear of the Lord",
    text: "Come, ye children, hearken unto me: I will teach you the fear of the LORD.",
  },
];

function ContactSupport({ title }) {
  return (
    <section className="ssp-contact">
      <div className="ssp-contact-icon">
        <MessageCircle size={23} />
      </div>

      <div className="ssp-contact-content">
        <h3>{title}</h3>
        <p>WhatsApp Contact Numbers</p>

        <div className="ssp-contact-numbers">
          {contactNumbers.map((number) => (
            <a
              key={number}
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              {number}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SundaySchoolPrograms() {
  return (
    <main className="ssp-page">
      <section className="ssp-hero">
        <div className="ssp-container">
          <span className="ssp-label">CHURCH PLANTING</span>
          <h1>Sunday School Programs</h1>
          <p>
            Teaching Children the Word of God and Guiding Them in the Way of the
            Lord
          </p>
        </div>
      </section>

      <div className="ssp-container ssp-content">
        <section className="ssp-intro">
          <div className="ssp-section-icon">
            <BookOpen size={27} />
          </div>

          <h2>Sunday School Ministry</h2>

          <p>
            Children are precious gifts from Almighty God. They are an important
            part of the Church and the future generation of Christian families
            and communities.
          </p>

          <p>
            Sunday School is a valuable ministry through which children can
            learn the Holy Bible, understand the love of God, know Jesus Christ,
            develop good character, and grow in Christian faith from an early
            age.
          </p>

          <p>
            At ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA, we desire to
            encourage Sunday School programs in churches, rural villages, tribal
            communities, and other places where children may have limited
            opportunities to receive regular biblical teaching.
          </p>

          <p>
            Our desire is to help children understand God's Word through
            age-appropriate Bible lessons, Bible stories, prayer, worship,
            songs, activities, and moral instruction.
          </p>

          <p>
            We believe that teaching children the Word of God from an early age
            can help them develop a strong spiritual foundation and encourage
            them to live a life of love, honesty, kindness, obedience,
            faithfulness, and respect for others.
          </p>
        </section>

        <PoorChildrenImages />

        <ContactSupport title="Phone Call Prayer Help Contact Number" />
        <ContactSupport title="Phone Call Prayer Help Support Number" />

        <section className="ssp-section">
          <div className="ssp-heading">
            <span className="ssp-section-icon">
              <Heart size={25} />
            </span>
            <div>
              <span className="ssp-eyebrow">OUR PURPOSE</span>
              <h2>Our Vision</h2>
            </div>
          </div>

          <p>
            Our vision is to see children from every village, town, city, and
            community grow in the knowledge of Almighty God and become faithful
            followers of Jesus Christ.
          </p>

          <p>
            We desire to provide children with opportunities to learn biblical
            truths, develop Christian values, understand the importance of
            prayer, and grow in a personal relationship with God.
          </p>

          <p>
            We especially desire to encourage children from poor, rural, tribal,
            and underprivileged communities to receive spiritual teaching and
            encouragement.
          </p>
        </section>

        <section className="ssp-section">
          <div className="ssp-heading">
            <span className="ssp-section-icon">
              <HandHeart size={25} />
            </span>
            <div>
              <span className="ssp-eyebrow">OUR COMMITMENT</span>
              <h2>Our Mission</h2>
            </div>
          </div>

          <p>
            Our mission is to teach children the Holy Bible, introduce them to
            the love and teachings of Jesus Christ, develop godly character,
            encourage prayer and worship, and guide them towards a life of
            faith, obedience, love, and service to God and others.
          </p>
        </section>

        <section className="ssp-section">
          <div className="ssp-heading">
            <span className="ssp-section-icon">
              <GraduationCap size={25} />
            </span>
            <div>
              <span className="ssp-eyebrow">WHAT WE SEEK TO ACHIEVE</span>
              <h2>Our Objectives</h2>
            </div>
          </div>

          <p>Through our Sunday School Programs, we seek:</p>

          <div className="ssp-objectives">
            {objectives.map((objective, index) => (
              <div className="ssp-objective" key={objective}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </section>

        <ContactSupport title="Phone Call Prayer Line Contact Number" />
        <ContactSupport title="Phone Call Prayer Help WhatsApp Number" />

        <section className="ssp-section">
          <div className="ssp-heading">
            <span className="ssp-section-icon">
              <BookOpen size={25} />
            </span>
            <div>
              <span className="ssp-eyebrow">KING JAMES VERSION</span>
              <h2>Important Bible Verses for Sunday School Programs</h2>
            </div>
          </div>

          <div className="ssp-verses">
            {verses.map((verse, index) => (
              <article className="ssp-verse" key={verse.reference}>
                <span className="ssp-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{verse.reference}</h3>
                <h4>{verse.title}</h4>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </section>

        <section className="ssp-section ssp-programme">
          <div className="ssp-heading">
            <span className="ssp-section-icon">
              <Music size={25} />
            </span>
            <div>
              <span className="ssp-eyebrow">SUNDAY SCHOOL</span>
              <h2>A Suggested Sunday School Programme</h2>
            </div>
          </div>

          <p>
            The following is a suggested structure that can be adapted according
            to the age of children, available time, and local arrangements.
          </p>
        </section>

        <section className="ssp-section">
          <div className="ssp-heading">
            <span className="ssp-section-icon">
              <Users size={25} />
            </span>
            <div>
              <span className="ssp-eyebrow">CHILDREN'S OUTREACH</span>
              <h2>Our Special Concern for Underprivileged Children</h2>
            </div>
          </div>

          <p>
            We believe that every child deserves love, care, encouragement, and
            opportunities to learn and grow.
          </p>

          <p>
            Therefore, we desire to extend our Sunday School and children's
            outreach activities to children from poor and underprivileged
            families, particularly those living in tribal villages, rural
            communities, and economically disadvantaged areas.
          </p>

          <p>
            Wherever possible, we also desire to encourage children who lack
            educational resources, including children from vulnerable families,
            through educational guidance, tuition support, spiritual teaching,
            and compassionate care.
          </p>

          <p>
            Our desire is to help children grow not only in knowledge but also
            in wisdom, good character, confidence, kindness, and faith in
            Almighty God.
          </p>
        </section>

        <section className="ssp-commitment">
          <span className="ssp-eyebrow">OUR COMMITMENT</span>
          <h2>Guiding Children Towards God</h2>

          <p>
            At ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA, we believe that
            children should be guided towards God from their early years.
          </p>

          <p>
            We desire to encourage churches, parents, Sunday School teachers,
            Christian workers, and volunteers to work together in teaching
            children the Holy Bible and helping them develop a strong foundation
            in Christian faith.
          </p>

          <p>
            Our prayer is that every child may grow in the knowledge of God's
            Word, experience the love of Jesus Christ, develop good character,
            and become a blessing to their family, church, community, and
            society.
          </p>

          <div className="ssp-mission-statement">
            <strong>Our Sunday School Mission:</strong>
            <p>
              To teach children the Word of God, guide them in the way of Jesus
              Christ, develop godly character, and prepare them to become
              faithful followers of Almighty God.
            </p>
          </div>
        </section>

        <section className="ssp-ultimate">
          <span className="ssp-eyebrow">OUR ULTIMATE DESIRE</span>
          <h2>Strengthening Churches and Guiding the Next Generation</h2>

          <p>
            Through our Church Planting Ministry, we desire to see churches,
            prayer cells, house churches, and Sunday School programs established
            and strengthened in unreached and underserved communities.
          </p>

          <p>
            We pray that every church will become a centre of biblical teaching,
            prayer, worship, discipleship, Christian fellowship, and
            compassionate service.
          </p>

          <p>
            May children grow in the knowledge of God's Word, families be
            strengthened in faith, new believers become faithful disciples, and
            local Christian leaders be equipped to serve God and His people.
          </p>

          <div className="ssp-signature">
            <strong>ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA</strong>
            <span>Pastor P. R. Pani, Founder Cum President</span>
          </div>
        </section>
        <VideoContainer
          title="Sunday School Programs – Ministry Videos"
          categories={[requestedVideos.sundaySchool]}
          columns={3}
        />
      </div>
    </main>
  );
}

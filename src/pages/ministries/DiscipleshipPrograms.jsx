import {
  BookOpen,
  Cross,
  Eye,
  Target,
  Users,
  GraduationCap,
  HeartHandshake,
  HandHeart,
  Quote,
} from "lucide-react";

import "../../styles/pages/DiscipleshipPrograms.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const objectives = [
  "To help new believers understand the meaning and importance of following Jesus Christ.",
  "To teach the Holy Bible and the fundamental doctrines of the Christian faith.",
  "To encourage regular personal prayer, Bible reading, worship, and fellowship with God.",
  "To help believers understand the life, teachings, character, and ministry of Jesus Christ.",
  "To teach Christian character, holiness, righteousness, love, forgiveness, humility, and obedience to God.",
  "To encourage believers to overcome sinful habits and live according to God's Word.",
  "To strengthen believers during spiritual struggles, trials, temptations, and difficult circumstances.",
  "To encourage Christians to share their faith and become witnesses for Jesus Christ.",
  "To provide spiritual guidance and pastoral encouragement.",
  "To conduct discipleship camps, Bible teaching programs, and leadership development activities.",
  "To identify and prepare faithful believers for ministry responsibilities and leadership roles.",
  "To equip believers to serve in churches, prayer fellowships, evangelism, and other Christian ministry activities.",
  "To encourage mature believers to guide, teach, and strengthen new believers.",
  "To prepare faithful servants of God who will help others grow in Christ.",
];

const bibleVerses = [
  {
    reference: "Matthew 28:19–20",
    title: "The Great Commission",
    verse:
      "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost: Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen.",
  },
  {
    reference: "Matthew 4:19",
    title: "The Call to Follow Jesus",
    verse:
      "And he saith unto them, Follow me, and I will make you fishers of men.",
  },
  {
    reference: "John 8:31–32",
    title: "Continuing in the Word",
    verse:
      "Then said Jesus to those Jews which believed on him, If ye continue in my word, then are ye my disciples indeed; And ye shall know the truth, and the truth shall make you free.",
  },
  {
    reference: "Luke 9:23",
    title: "The Cost of Discipleship",
    verse:
      "And he said to them all, If any man will come after me, let him deny himself, and take up his cross daily, and follow me.",
  },
  {
    reference: "John 15:5",
    title: "Abiding in Christ",
    verse:
      "I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.",
  },
  {
    reference: "2 Timothy 2:2",
    title: "Teaching Faithful People",
    verse:
      "And the things that thou hast heard of me among many witnesses, the same commit thou to faithful men, who shall be able to teach others also.",
  },
  {
    reference: "Colossians 2:6–7",
    title: "Walking in Christ",
    verse:
      "As ye have therefore received Christ Jesus the Lord, so walk ye in him: Rooted and built up in him, and stablished in the faith, as ye have been taught, abounding therein with thanksgiving.",
  },
  {
    reference: "2 Peter 3:18",
    title: "Growing in Grace",
    verse:
      "But grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ. To him be glory both now and for ever. Amen.",
  },
  {
    reference: "Ephesians 4:13–14",
    title: "Becoming Spiritually Mature",
    verse:
      "Till we all come in the unity of the faith, and of the knowledge of the Son of God, unto a perfect man, unto the measure of the stature of the fulness of Christ: That we henceforth be no more children, tossed to and fro, and carried about with every wind of doctrine, by the sleight of men, and cunning craftiness, whereby they lie in wait to deceive;",
  },
  {
    reference: "1 Peter 2:2",
    title: "Desiring the Word of God",
    verse:
      "As newborn babes, desire the sincere milk of the word, that ye may grow thereby:",
  },
];

function NumberedList({ items }) {
  return (
    <ol className="discipleship-numbered-list">
      {items.map((item, index) => (
        <li key={index}>
          <span className="discipleship-list-number">{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export default function DiscipleshipPrograms() {
  return (
    <main className="discipleship-page">
      <section className="discipleship-hero">
        <div className="discipleship-hero-overlay">
          <div className="container">
            <span className="discipleship-hero-label">DISCIPLESHIP</span>

            <h1>Discipleship Programs</h1>

            <p>
              Teaching the Word of God, Strengthening Believers, and Preparing
              Faithful Disciples and Leaders
            </p>
          </div>
        </div>
      </section>

      {/* Discipleship Ministry Introduction */}
      <section className="discipleship-section">
        <div className="container">
          <div className="discipleship-intro-grid">
            <div className="discipleship-intro-icon">
              <Cross size={40} />
            </div>

            <div className="discipleship-intro-content">
              <span className="discipleship-eyebrow">OUR MINISTRY</span>
              <h2>Discipleship</h2>

              <p>
                Discipleship is one of the most important responsibilities of
                the Church and every Christian ministry. It is the process of
                helping people grow in their relationship with our Lord and
                Saviour Jesus Christ, understand the Holy Bible, develop
                Christ-like character, and become mature, faithful, and
                committed followers of Him.
              </p>

              <p>
                At ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA, we believe
                that our responsibility does not end when a person hears the
                Gospel or receives Jesus Christ as their personal Saviour. We
                also desire to help new believers and other Christians grow
                spiritually, become firmly established in the Word of God, and
                live a life that pleases Almighty God.
              </p>

              <p>
                Through Bible teaching, spiritual guidance, discipleship
                programs, prayer, fellowship, and leadership development, we
                seek to strengthen believers and equip them for effective
                Christian service.
              </p>

              <p>
                Our desire is to see every believer become a faithful disciple
                who not only follows Jesus Christ but also encourages and helps
                others to follow Him.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="discipleship-section discipleship-soft-section">
        <div className="container">
          <div className="discipleship-section-heading">
            <div className="discipleship-heading-icon">
              <Eye size={25} />
            </div>
            <span className="discipleship-eyebrow">OUR PURPOSE</span>
            <h2>Our Vision</h2>
          </div>

          <div className="discipleship-text-panel">
            <p>
              Our vision is to see believers throughout India and the world
              become spiritually mature, responsible, compassionate, and
              fruitful servants of God who are firmly established in the Holy
              Bible and committed to following Jesus Christ.
            </p>

            <p>
              We desire to raise faithful disciples who will share the Gospel,
              demonstrate God's love, serve others, strengthen Christian
              fellowships, and help make more disciples for the glory of God.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="discipleship-section">
        <div className="container">
          <div className="discipleship-section-heading">
            <div className="discipleship-heading-icon">
              <Target size={25} />
            </div>
            <span className="discipleship-eyebrow">OUR COMMITMENT</span>
            <h2>Our Mission</h2>
          </div>

          <div className="discipleship-mission-panel">
            <p>
              Our mission is to make faithful disciples of Jesus Christ, equip
              them with the Word of God, strengthen their spiritual lives,
              develop Christ-like character, and prepare them for effective
              Christian service and leadership.
            </p>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="discipleship-section discipleship-soft-section">
        <div className="container">
          <div className="discipleship-section-heading">
            <div className="discipleship-heading-icon">
              <GraduationCap size={26} />
            </div>
            <span className="discipleship-eyebrow">OUR GOALS</span>
            <h2>Our Objectives</h2>
            <p>Through our Discipleship Ministry, we seek:</p>
          </div>

          <NumberedList items={objectives} />

          <p className="discipleship-note">
            These objectives reflect the discipleship vision and activities
            described in our ministry's website information.
          </p>

          <YouTubeMedia
            categories={youtubeVideoCategories}
            title="Watch Our Shorts"
            type="shorts"
            limit={3}
            columns={3}
          />
        </div>
      </section>

      {/* Biblical Foundation */}
      <section className="discipleship-section discipleship-verses-section">
        <div className="container">
          <div className="discipleship-section-heading">
            <div className="discipleship-heading-icon">
              <BookOpen size={25} />
            </div>
            <span className="discipleship-eyebrow">GOD’S WORD</span>
            <h2>Biblical Foundation of Discipleship – KJV</h2>
          </div>

          <div className="discipleship-verses-grid">
            {bibleVerses.map((item, index) => (
              <article className="discipleship-verse-card" key={item.reference}>
                <span className="discipleship-verse-number">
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

      {/* Our Commitment */}
      <section className="discipleship-section discipleship-soft-section">
        <div className="container">
          <div className="discipleship-commitment">
            <div className="discipleship-heading-icon">
              <HeartHandshake size={26} />
            </div>

            <span className="discipleship-eyebrow">OUR PROMISE</span>
            <h2>Our Commitment</h2>

            <p>
              At ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA, we desire to
              encourage every believer to become a faithful follower of Jesus
              Christ. We are committed to teaching the Word of God,
              strengthening spiritual lives, encouraging Christian fellowship,
              and preparing believers for fruitful service in the Kingdom of
              God.
            </p>

            <p>
              We believe that every Christian should continue growing in faith,
              knowledge, holiness, love, and obedience throughout life.
            </p>

            <p>
              Our desire is not merely to see people become members of a
              Christian fellowship, but to see them become committed disciples
              of Jesus Christ who live according to His teachings and bring
              glory to His name.
            </p>

            <div className="discipleship-mission-statement">
              <strong>Our Discipleship Mission:</strong> To make faithful
              disciples of Jesus Christ, equip them with the Word of God, and
              prepare them for effective Christian service and leadership.
            </div>
          </div>
        </div>
      </section>

      {/* Discipleship Programs */}
      <section className="discipleship-programs-section">
        <div className="container">
          <span className="discipleship-program-label">
            2. DISCIPLESHIP PROGRAMS
          </span>

          <h2>
            Equipping Believers Through Biblical Teaching, Spiritual Growth, and
            Christian Leadership Training
          </h2>

          <div className="discipleship-program-intro">
            <div className="discipleship-program-icon">
              <Users size={34} />
            </div>
            <h3>Introduction</h3>

            <p>
              Discipleship Programs are designed to help believers develop a
              strong spiritual foundation and grow into mature followers of our
              Lord Jesus Christ.
            </p>

            <p>
              Receiving the message of salvation is the beginning of a new life
              in Christ. Every believer needs continuous spiritual nourishment,
              biblical instruction, prayer, fellowship, guidance, and
              encouragement to grow in faith and become fruitful in Christian
              life.
            </p>

            <p>
              At GOD’S FAMILY INDIA – ONLINE PRAYER TOWER INDIA, we desire to
              conduct various discipleship and spiritual development programs
              for new believers, growing Christians, committed prayer partners,
              and those who desire to serve God.
            </p>

            <p>
              Through these programs, we seek to teach the Holy Bible,
              strengthen Christian character, develop spiritual discipline,
              encourage faithful service, and prepare believers for ministry
              responsibilities.
            </p>
          </div>
        </div>
      </section>

      {/* Invitation */}
      <section className="discipleship-section">
        <div className="container">
          <div className="discipleship-invitation">
            <div className="discipleship-heading-icon">
              <HandHeart size={27} />
            </div>

            <span className="discipleship-eyebrow">
              GROW TOGETHER IN CHRIST
            </span>
            <h2>An Invitation to Grow in Christ</h2>

            <p className="discipleship-dear-text">
              Dear Brothers and Sisters in Christ,
            </p>

            <p>
              God desires every believer to grow spiritually and become a
              faithful follower of Jesus Christ. Our Christian journey should
              not remain limited to hearing the Gospel; it should lead us
              towards a transformed life, spiritual maturity, faithful service,
              and obedience to God's Word.
            </p>

            <p>
              We warmly encourage new believers, young Christians, prayer
              partners, and all those who desire to grow spiritually to
              participate in our Bible teaching, discipleship, spiritual growth,
              and leadership development programs.
            </p>

            <p>
              Let us learn God's Word, grow together in faith, encourage one
              another in love, and faithfully serve our Lord Jesus Christ.
            </p>

            <div className="discipleship-remember">
              <Quote size={23} />
              <p>
                Remember: A true disciple does not merely hear the Word of God
                but also learns to obey it, live by it, and help others follow
                Jesus Christ.
              </p>
            </div>
          </div>
        </div>
      </section>
      <VideoContainer
        title="Discipleship Program – Ministry Videos"
        categories={[requestedVideos.discipleshipProgram]}
        columns={3}
      />
      {/* Final Commitment and Founder */}
      <section className="discipleship-final-section">
        <div className="container">
          <span className="discipleship-eyebrow">
            OUR DISCIPLESHIP COMMITMENT
          </span>

          <h2>Growing Together in Faith and Service</h2>

          <p>
            GOD’S FAMILY INDIA – ONLINE PRAYER TOWER INDIA is committed to
            teaching the Word of God, strengthening believers, encouraging
            spiritual growth, developing Christ-like character, and preparing
            faithful disciples and leaders for the service of Almighty God.
          </p>

          <p>
            Our ultimate desire is to see believers become spiritually mature,
            fruitful, faithful, and obedient servants of Jesus Christ, bringing
            glory, honour, praise, and majesty to His Holy Name.
          </p>

          <div className="discipleship-service-motto">
            “SERVING GOD BY SERVING HIS PEOPLE.”
          </div>

          <div className="discipleship-founder-divider" />

          <p className="discipleship-organization">
            ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA
          </p>

          <p className="discipleship-founder-name">Pastor P. R. Pani</p>
          <p className="discipleship-founder-role">Founder Cum President</p>
        </div>
      </section>
    </main>
  );
}

import { Link } from "react-router-dom";
import {
  HeartHandshake,
  BookOpen,
  Globe,
  HandHeart,
  Users,
  ArrowRight,
} from "lucide-react";

import "../../styles/pages/AboutUs.css";
import SEO from "../../components/common/SEO";

const commitments = [
  {
    icon: Globe,
    title: "Proclaim the Gospel",
    description:
      "Share the message of Jesus Christ and make the Gospel known among people and communities.",
  },
  {
    icon: HeartHandshake,
    title: "Prayer and Counselling",
    description:
      "Stand with individuals and families through prayer, encouragement and spiritual support.",
  },
  {
    icon: BookOpen,
    title: "Teach and Make Disciples",
    description:
      "Encourage Bible learning, spiritual growth, fellowship and discipleship.",
  },
  {
    icon: HandHeart,
    title: "Love and Compassion",
    description:
      "Extend care and practical support to people facing hardship and difficult circumstances.",
  },
];

function AboutUs() {
  return (
    <>
      <SEO
        title="About Our Ministry"
        description="Learn about GOD'S FAMILY INDIA, our ministry, vision, mission and commitment to prayer, Gospel outreach and serving communities."
        path="/about-us"
      />
      <main className="about-page">
        {/* PAGE BANNER */}
        <section className="about-banner">
          <div className="container">
            <span>GET TO KNOW OUR MINISTRY</span>
            <h1>About God's Family India</h1>
            <p>
              Praying for the families of the world without any distinction of
              caste, creed, colour, faith and religion.
            </p>
            <div className="about-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>About Us</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section about-introduction">
          <div className="container about-intro-grid">
            <div className="about-intro-visual">
              <div className="about-intro-art">
                <HeartHandshake size={76} strokeWidth={1.3} />
                <span>GOD'S FAMILY INDIA</span>
                <small>Prayer • Faith • Hope • Compassion</small>
              </div>
              <div className="about-intro-caption">
                Serving God by Serving His People
              </div>
            </div>

            <div className="about-intro-content">
              <span className="about-eyebrow">WHO WE ARE</span>
              <h2>A Ministry of Prayer, Hope and Compassion</h2>

              <p className="about-lead">
                God's Family India is a Christian ministry committed to
                proclaiming the Gospel of Jesus Christ and sharing God's love
                and compassion with people and families.
              </p>

              <p>
                Our purpose is to serve Almighty God by serving His people. We
                seek to reach individuals, families and communities through
                prayer, evangelism, counselling, Bible teaching, discipleship
                and compassionate service.
              </p>

              <p>
                We welcome people from every background without distinction of
                caste, creed, colour, faith or religion. Our desire is to
                encourage people with the hope of the Gospel and support those
                who need prayer, guidance and care.
              </p>

              <Link to="/prayer-request" className="about-button">
                Share Your Prayer Request <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* CENTRAL PURPOSE */}
        <section className="about-purpose">
          <div className="container">
            <span>OUR CENTRAL PURPOSE</span>
            <h2>TO SERVE GOD BY SERVING HIS PEOPLE</h2>
            <p>
              Preach the Gospel. Pray for the People. Love the Needy. Serve the
              Suffering. Make Disciples. Glorify Almighty God.
            </p>
          </div>
        </section>

        {/* COMMITMENTS */}
        <section className="section about-commitments">
          <div className="container">
            <div className="about-section-heading">
              <span className="about-eyebrow">OUR COMMITMENT</span>
              <h2>How We Serve</h2>
              <p>
                Our ministry activities are centred on sharing the Gospel,
                strengthening faith and caring for people.
              </p>
            </div>

            <div className="about-commitment-grid">
              {commitments.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="about-commitment-card" key={item.title}>
                    <div className="about-commitment-icon">
                      <Icon size={30} strokeWidth={1.7} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* PEOPLE WE SERVE */}
        <section className="section about-service">
          <div className="container about-service-grid">
            <div>
              <span className="about-eyebrow">OUR HEART FOR PEOPLE</span>
              <h2>Sharing God's Love Through Compassion</h2>
              <p>
                We seek to extend love, prayer and practical care to people who
                need encouragement and support, including:
              </p>
            </div>

            <div className="about-service-list">
              <div>
                <HandHeart size={19} /> Poor and underprivileged people
              </div>
              <div>
                <HeartHandshake size={19} /> Sick and suffering people
              </div>
              <div>
                <Users size={19} /> Widows, orphans and fatherless children
              </div>
              <div>
                <BookOpen size={19} /> Children needing educational support
              </div>
              <div>
                <Globe size={19} /> Rural and vulnerable communities
              </div>
            </div>
          </div>
        </section>

        {/* FOUNDER PREVIEW */}
        <section className="section about-founder-preview">
          <div className="container about-founder-box">
            <div>
              <span className="about-eyebrow">FOUNDER CUM PRESIDENT</span>
              <h2>Pastor P. R. Pani</h2>
              <p>
                Learn more about the founder and the testimony behind God's
                Family India.
              </p>
            </div>

            <Link to="/about-us/founder-testimony" className="about-button">
              Read Founder’s Testimony <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="about-cta">
          <div className="container">
            <h2>Be Part of the Mission</h2>
            <p>
              Join us in prayer, Gospel outreach, discipleship and compassionate
              service.
            </p>
            <Link to="/contact" className="about-button about-button-light">
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default AboutUs;

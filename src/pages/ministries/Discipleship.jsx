import { BookOpen, GraduationCap, Heart, Users } from "lucide-react";

import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/Discipleship.css";
import SEO from "../../components/common/SEO";

const discipleshipActivities = [
  {
    icon: BookOpen,
    title: "Bible Teaching",
    description:
      "Helping believers understand the Holy Bible and the teachings of Jesus Christ.",
  },
  {
    icon: GraduationCap,
    title: "Discipleship Programmes",
    description:
      "Encouraging believers to grow in their faith and Christian maturity.",
  },
  {
    icon: Heart,
    title: "Spiritual Guidance",
    description:
      "Guiding believers towards a life of prayer, holiness, righteousness, and obedience.",
  },
  {
    icon: Users,
    title: "Leadership Development",
    description:
      "Preparing believers to serve God faithfully and help others grow in Christ.",
  },
];

export default function Discipleship() {
  return (
    <>
      <SEO
        title="Christian Discipleship Ministry"
        description="Explore Christian discipleship, Biblical teaching and spiritual growth through the discipleship ministry of GOD'S FAMILY INDIA."
        path="/discipleship"
      />
      <main className="ministry-page discipleship-page">
        <section className="ministry-hero">
          <div className="container">
            <span className="ministry-eyebrow">OUR MINISTRY</span>
            <h1>DISCIPLESHIP MINISTRY</h1>
            <p>
              Teaching the Word of God and Preparing Faithful Disciples of Jesus
              Christ
            </p>
          </div>
        </section>

        <section className="ministry-content section">
          <div className="container">
            <div className="ministry-intro">
              <div className="ministry-icon">
                <BookOpen size={38} />
              </div>

              <h2>Our Discipleship Ministry</h2>

              <p>
                Discipleship is essential for spiritual growth and Christian
                maturity.
              </p>

              <p>
                We conduct Bible teaching programmes, discipleship programmes,
                spiritual guidance, and leadership development activities to
                help believers understand the Holy Bible and follow the
                teachings of Jesus Christ.
              </p>

              <p>
                We encourage every believer to develop a life of prayer, Bible
                study, holiness, righteousness, obedience, forgiveness, love,
                and faithful Christian service.
              </p>

              <p>
                Our vision is to prepare spiritually mature believers who can
                serve God faithfully and help others grow in Christ.
              </p>
            </div>

            <div className="discipleship-activities">
              <div className="ministry-section-heading">
                <span className="ministry-eyebrow">GROWING IN CHRIST</span>
                <h2>Our Discipleship Activities</h2>
              </div>

              <div className="discipleship-grid">
                {discipleshipActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <article className="discipleship-card" key={activity.title}>
                      <div className="discipleship-card-icon">
                        <Icon size={28} />
                      </div>

                      <h3>{activity.title}</h3>
                      <p>{activity.description}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

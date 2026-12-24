import { Church, Users, BookOpen, Handshake } from "lucide-react";

import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/ChurchPlanting.css";
import SEO from "../../components/common/SEO";

const churchPlantingActivities = [
  {
    icon: Church,
    title: "Churches and House Churches",
    description:
      "Establishing churches and house churches in communities where Christian fellowship is limited.",
  },
  {
    icon: Users,
    title: "Prayer Cells and Fellowships",
    description:
      "Bringing individuals and families together through prayer and Christian fellowship.",
  },
  {
    icon: BookOpen,
    title: "Bible Teaching and Discipleship",
    description:
      "Strengthening believers through biblical teaching and discipleship programmes.",
  },
  {
    icon: Handshake,
    title: "Local Leadership Development",
    description:
      "Encouraging and developing local leaders to strengthen Christ-centred fellowships.",
  },
];

export default function ChurchPlanting() {
  return (
    <>
      <SEO
        title="Church Planting Ministry"
        description="Learn about the church planting ministry of GOD'S FAMILY INDIA and its work in supporting Christian communities and Gospel outreach."
        path="/church-planting"
      />
      <main className="ministry-page church-planting-page">
        <section className="ministry-hero">
          <div className="container">
            <span className="ministry-eyebrow">OUR MINISTRY</span>
            <h1>CHURCH PLANTING MINISTRY</h1>
            <p>
              Establishing Churches, House Churches, and Prayer Fellowships in
              Unreached Communities
            </p>
          </div>
        </section>

        <section className="ministry-content section">
          <div className="container">
            <div className="ministry-intro">
              <div className="ministry-icon">
                <Church size={38} />
              </div>

              <h2>Our Church Planting Ministry</h2>

              <p>
                We desire to establish and strengthen churches, house churches,
                prayer cells, and Christian fellowships, particularly in tribal
                villages, rural villages, and communities where access to
                Christian fellowship and biblical teaching is limited.
              </p>

              <p>
                Through evangelism, prayer meetings, Bible teaching, Sunday
                School programmes, discipleship, and local leadership
                development, we seek to establish Christ-centred fellowships and
                strengthen the spiritual lives of individuals and families.
              </p>

              <p>
                Our ultimate desire is to see the Gospel reach every community
                and people worship Almighty God together in faith, love, and
                unity.
              </p>
            </div>

            <div className="church-planting-activities">
              <div className="ministry-section-heading">
                <span className="ministry-eyebrow">BUILDING FELLOWSHIPS</span>
                <h2>Our Church Planting Activities</h2>
              </div>

              <div className="church-planting-grid">
                {churchPlantingActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <article
                      className="church-planting-card"
                      key={activity.title}
                    >
                      <div className="church-planting-card-icon">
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

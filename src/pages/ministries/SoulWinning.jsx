import { HandHeart, Cross, BookOpen, HeartHandshake } from "lucide-react";
import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/SoulWinning.css";
import SEO from "../../components/common/SEO";

const soulWinningActivities = [
  {
    icon: BookOpen,
    title: "Evangelism",
    description: "Sharing the message of salvation through Jesus Christ.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Witnessing",
    description:
      "Personally reaching people with the Good News of Jesus Christ.",
  },
  {
    icon: HandHeart,
    title: "Gospel Outreach",
    description:
      "Reaching individuals and communities through Gospel outreach.",
  },
  {
    icon: Cross,
    title: "Prayer and Baptism",
    description: "Encouraging people to begin a new life in Christ.",
  },
];

export default function SoulWinning() {
  return (
    <>
      <SEO
        title="Soul Winning Ministry"
        description="Learn about the soul winning ministry of GOD'S FAMILY INDIA and our commitment to sharing the Gospel of Jesus Christ."
        path="/soul-winning"
      />
      <main className="ministry-page soul-winning-page">
        <section className="ministry-hero">
          <div className="container">
            <span className="ministry-eyebrow">OUR MINISTRY</span>
            <h1>SOUL-WINNING MINISTRY</h1>
            <p>
              Reaching Lost Souls with the Life-Changing Message of Salvation
              and Eternal Life
            </p>
          </div>
        </section>

        <section className="ministry-content section">
          <div className="container">
            <div className="ministry-intro">
              <div className="ministry-icon">
                <HandHeart size={38} />
              </div>

              <h2>Our Soul-Winning Ministry</h2>

              <p>
                Soul winning is a vital part of fulfilling the Great Commission
                of our Lord Jesus Christ.
              </p>

              <p>
                We desire to reach people who have not yet heard or understood
                the message of salvation and encourage them to turn away from
                sin and receive forgiveness, redemption, and eternal life
                through faith in Jesus Christ.
              </p>

              <p>
                Through evangelism, personal witnessing, Gospel outreach,
                prayer, and baptism programmes, we seek to help people begin a
                new life in Christ and grow in their relationship with Almighty
                God.
              </p>
            </div>

            <div className="soul-winning-activities">
              <div className="ministry-section-heading">
                <span className="ministry-eyebrow">
                  FULFILLING THE GREAT COMMISSION
                </span>
                <h2>Our Soul-Winning Activities</h2>
              </div>

              <div className="soul-winning-grid">
                {soulWinningActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <article className="soul-winning-card" key={activity.title}>
                      <div className="soul-winning-card-icon">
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

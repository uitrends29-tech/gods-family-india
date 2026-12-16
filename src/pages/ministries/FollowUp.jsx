import { Users, Heart, BookOpen, MessageCircle } from "lucide-react";
import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/FollowUp.css";
import SEO from "../../components/common/SEO";

const followUpActivities = [
  {
    icon: Heart,
    title: "Personal Visits",
    description: "Personal care and encouragement through visits.",
  },
  {
    icon: Users,
    title: "Cottage Prayer Meetings",
    description: "Building fellowship through prayer gatherings.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Groups",
    description: "Maintaining regular communication and encouragement.",
  },
  {
    icon: BookOpen,
    title: "Bible Study Groups",
    description: "Encouraging believers to understand and grow in God's Word.",
  },
];

export default function FollowUp() {
  return (
    <>
      <SEO
        title="Follow-Up Ministry"
        description="Discover the follow-up ministry of GOD'S FAMILY INDIA, encouraging believers through continued prayer, spiritual support and fellowship."
        path="/follow-up"
      />
      <main className="ministry-page follow-up-page">
        <section className="ministry-hero">
          <div className="container">
            <span className="ministry-eyebrow">OUR MINISTRY</span>
            <h1>FOLLOW-UP MINISTRY</h1>
            <p>
              Continuously Caring for, Encouraging, and Strengthening Believers
            </p>
          </div>
        </section>

        <section className="ministry-content section">
          <div className="container">
            <div className="ministry-intro">
              <div className="ministry-icon">
                <Users size={38} />
              </div>

              <h2>Our Follow-Up Ministry</h2>

              <p>
                We believe that sharing the Gospel is not the end of our
                responsibility. It is also important to encourage, guide,
                strengthen, and support those who have received the message of
                Jesus Christ.
              </p>

              <p>
                Through personal visits, cottage prayer meetings, WhatsApp
                groups, online communication, Bible study groups, and regular
                fellowship, we seek to help believers grow spiritually and
                remain firm in their faith.
              </p>

              <p>
                Our desire is to build meaningful spiritual relationships,
                provide continued prayer support, encourage regular Bible
                reading, and guide new believers towards a deeper understanding
                of God's Word.
              </p>
            </div>

            <div className="follow-up-activities">
              <div className="ministry-section-heading">
                <span className="ministry-eyebrow">GROWING TOGETHER</span>
                <h2>How We Support Believers</h2>
              </div>

              <div className="follow-up-grid">
                {followUpActivities.map((activity) => {
                  const Icon = activity.icon;

                  return (
                    <article className="follow-up-card" key={activity.title}>
                      <div className="follow-up-card-icon">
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

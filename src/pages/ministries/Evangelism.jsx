import { Globe } from "lucide-react";
import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/Evangelism.css";
import SEO from "../../components/common/SEO";

export default function Evangelism() {
  return (
    <>
      <SEO
        title="Evangelism and Gospel Outreach"
        description="Explore the evangelism and Gospel outreach ministry of GOD'S FAMILY INDIA, sharing the message of Jesus Christ and reaching communities."
        path="/evangelism"
      />
      <main className="ministry-page evangelism-page">
        <section className="ministry-hero">
          <div className="container">
            <span className="ministry-eyebrow">OUR MINISTRY</span>
            <h1>EVANGELISM MINISTRY</h1>
            <p>
              Sharing the Message of Salvation through Jesus Christ with the
              Whole World
            </p>
          </div>
        </section>

        <section className="ministry-content section">
          <div className="container">
            <div className="ministry-intro">
              <div className="ministry-icon">
                <Globe size={38} />
              </div>

              <h2>Our Evangelism Ministry</h2>

              <p>
                Evangelism is one of the central responsibilities of our
                ministry. We are committed to proclaiming the Good News of Jesus
                Christ to individuals, families, villages, towns, cities, and
                nations.
              </p>

              <p>
                Through personal evangelism, street evangelism, village
                outreach, tribal ministry, Gospel campaigns, Christian
                literature distribution, social media, YouTube, Facebook, and
                other online platforms, we seek to make the message of salvation
                known to everyone.
              </p>

              <p>
                Our desire is to reach spiritually lost, unreached, neglected,
                and discouraged people and encourage them to receive
                forgiveness, salvation, and eternal life through faith in Jesus
                Christ.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

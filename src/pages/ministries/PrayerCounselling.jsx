import { HeartHandshake, CheckCircle2 } from "lucide-react";
import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/PrayerCounselling.css";
import SEO from "../../components/common/SEO";

const prayerFocus = [
  "Divine Healing from sicknesses, diseases, and infirmities.",
  "Baby Blessing and the Gift of a Child.",
  "Deliverance from spiritual bondage and oppression.",
  "Anointing and Guidance of the Holy Spirit.",
  "Divine Intervention and Miracles according to God's will.",
  "Peace in Personal Life and Family.",
  "Family Blessings, Restoration, and Reconciliation.",
  "Divine Protection and Comfort.",
  "Spiritual Growth, Salvation, and Eternal Life.",
  "Employment, Financial Strength, and Guidance in Life.",
];

export default function PrayerCounselling() {
  return (
    <>
      <SEO
        title="Prayer and Counselling Ministry"
        description="Connect with GOD'S FAMILY INDIA for prayer support, spiritual encouragement and Christian counselling."
        path="/prayer-counselling"
      />
      <main className="ministry-page prayer-counselling-page">
        <section className="ministry-hero">
          <div className="container">
            <span className="ministry-eyebrow">OUR MINISTRY</span>
            <h1>PRAYER AND COUNSELLING MINISTRY</h1>
            <p>
              Standing with Suffering Individuals and Families through Prayer
              and Biblical Encouragement
            </p>
          </div>
        </section>

        <section className="ministry-content section">
          <div className="container">
            <div className="ministry-intro">
              <div className="ministry-icon">
                <HeartHandshake size={38} />
              </div>

              <h2>Our Prayer and Counselling Ministry</h2>

              <p>
                Prayer is one of the most important foundations of our ministry.
                We earnestly pray for people and families who are experiencing
                various physical, spiritual, emotional, social, and financial
                difficulties.
              </p>

              <p>
                Through our Prayer Tower Ministry, online prayer meetings,
                fasting prayer meetings, personal prayer support, and biblical
                counselling, we seek to encourage people to trust Almighty God
                and experience His comfort, peace, strength, wisdom, and
                guidance.
              </p>
            </div>

            <div className="prayer-focus-section">
              <div className="ministry-section-heading">
                <span className="ministry-eyebrow">HOW WE PRAY</span>
                <h2>Our Prayer Ministry Particularly Focuses On</h2>
              </div>

              <div className="prayer-focus-grid">
                {prayerFocus.map((item, index) => (
                  <article className="prayer-focus-card" key={item}>
                    <span className="prayer-focus-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <CheckCircle2 size={21} className="prayer-focus-check" />
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="prayer-invitation">
              <HeartHandshake size={32} />
              <p>
                We warmly invite individuals and families to submit their prayer
                requests and join us in seeking Almighty God through prayer.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

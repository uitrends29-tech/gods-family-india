import {
  HeartHandshake,
  HandHeart,
  BookOpen,
  Church,
  Users,
  Globe,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/pages/Donations.css";
import SEO from "../../components/common/SEO";

const donationPurposes = [
  {
    icon: BookOpen,
    title: "Gospel Proclamation",
    description: "Support Gospel proclamation and evangelistic outreach.",
  },
  {
    icon: HeartHandshake,
    title: "Prayer and Counselling",
    description: "Strengthen prayer and counselling ministries.",
  },
  {
    icon: Users,
    title: "Bible Teaching and Discipleship",
    description: "Encourage Bible teaching and discipleship programs.",
  },
  {
    icon: Globe,
    title: "Gospel Literature and Media",
    description: "Support Gospel literature and Christian media outreach.",
  },
  {
    icon: Church,
    title: "Church Planting",
    description:
      "Encourage church planting and the strengthening of Christian fellowships.",
  },
  {
    icon: HandHeart,
    title: "Love and Compassion",
    description: "Extend love and compassion to poor and needy families.",
  },
];

const donationLinks = [
  {
    title: "General Donation",
    description:
      "Learn about supporting the ministry through voluntary giving, traditional payment methods, and ministry partnership.",
    path: "/donations/general-donation",
  },
  {
    title: "Online Donation",
    description:
      "Explore online banking, mobile banking, and authorised electronic payment methods.",
    path: "/donations/online-donation",
  },
  {
    title: "Membership Form",
    description: "Become a member and prayer partner of GOD'S FAMILY INDIA.",
    path: "/membership",
  },
  {
    title: "Donation Form",
    description:
      "Complete the donation form and select the contribution you wish to support.",
    path: "/donation-form",
  },
  {
    title: "Contact Form",
    description:
      "Get in touch with the ministry for donation-related enquiries and assistance.",
    path: "/contact",
  },
];

function Donations() {
  return (
    <>
      <SEO
        title="Support Our Ministry"
        description="Support GOD'S FAMILY INDIA and its prayer, Gospel outreach and compassion ministries. Learn how you can contribute to the ministry."
        path="/donations"
      />
      <main className="donations-page">
        {/* HERO */}
        <section className="donations-hero">
          <div className="container">
            <span className="donations-hero-label">
              <HeartHandshake size={17} />
              GOD'S FAMILY INDIA
            </span>
            <h1>Donations</h1>
            <p>
              Supporting the Work of God Through Giving, Partnership, and
              Christian Service
            </p>
          </div>
        </section>

        <div className="container donations-content">
          
          {/* INTRODUCTION */}
          <section className="donations-intro">
            <span className="donations-eyebrow">SUPPORT THE MINISTRY</span>
            <h2>Be a Partner in the Work of God's Kingdom</h2>

            <p>
              ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA believes that
              giving is an expression of love, gratitude, faith, and willingness
              to serve Almighty God.
            </p>

            <p>
              Through the generous support of willing individuals, families,
              churches, and well-wishers, we desire to strengthen the work of
              the Gospel and extend love and compassion to people who are
              suffering, poor, needy, neglected, and vulnerable.
            </p>

            <p>
              Your voluntary contribution can help support various ministry
              activities, including evangelism, prayer ministry, Gospel
              literature distribution, discipleship, church planting, children's
              ministry, and love and compassion initiatives, subject to
              available resources and applicable requirements.
            </p>

            <p>
              We sincerely appreciate every person who remembers this ministry
              in prayer and every individual who willingly supports its work.
            </p>
          </section>

          {/* PURPOSES */}
          <section className="donations-purpose-section">
            <div className="donations-section-heading">
              <span className="donations-eyebrow">OUR MISSION</span>
              <h2>How Your Support Helps</h2>
              <p>
                Through voluntary donations and ministry partnerships, we seek
                to support the following activities.
              </p>
            </div>

            <div className="donations-purpose-grid">
              {donationPurposes.map((item) => {
                const Icon = item.icon;

                return (
                  <article className="donations-purpose-card" key={item.title}>
                    <span className="donations-purpose-icon">
                      <Icon size={24} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>

            <p className="donations-additional-mission">
              We also seek to encourage educational support for underprivileged
              children wherever possible, assist vulnerable individuals and
              communities according to available resources, support suitable
              ministry programs, camps, seminars, and spiritual gatherings, and
              continue serving God by serving His people.
            </p>
          </section>

          {/* WHY SUPPORT MATTERS */}
          <section className="donations-why-section">
            <div className="donations-why-content">
              <span className="donations-eyebrow">YOUR SUPPORT MATTERS</span>
              <h2>Every Contribution Can Make a Difference</h2>

              <p>
                Your voluntary support can become a meaningful contribution
                towards the work of Christian ministry.
              </p>

              <p>
                Through your partnership, we desire to extend the message of
                God's love and compassion to:
              </p>

              <ul>
                <li>People who have not yet heard the Gospel.</li>
                <li>Poor and needy families.</li>
                <li>Blind and physically challenged individuals.</li>
                <li>
                  People affected by leprosy and other difficult circumstances.
                </li>
                <li>Widows, orphans, and destitute people.</li>
                <li>Children from underprivileged families.</li>
                <li>People who are suffering, rejected, or neglected.</li>
                <li>
                  Families facing difficult circumstances and needing spiritual
                  encouragement.
                </li>
              </ul>
            </div>

            <div className="donations-voluntary-note">
              <ShieldCheck size={30} />
              <h3>Voluntary Giving</h3>
              <p>
                Every contribution should be given willingly and according to
                one's ability. We do not wish to place pressure or compulsion on
                anyone to donate.
              </p>
            </div>
          </section>

          {/* PAYMENT METHODS */}
          <section className="donations-payment-section">
            <span className="donations-eyebrow">WAYS TO CONTRIBUTE</span>
            <h2>Support the Ministry</h2>

            <p>
              We welcome voluntary financial support from individuals, families,
              churches, and well-wishers who desire to partner with ONLINE
              PRAYER TOWER INDIA - GOD'S FAMILY INDIA in its ministry
              activities.
            </p>

            <div className="donations-payment-methods">
              <div>
                <HandHeart size={25} />
                <h3>Traditional Payment Methods</h3>
                <p>
                  Those who wish to support the ministry through traditional
                  payment methods may use a cheque, demand draft, or money
                  order, subject to applicable banking and postal regulations.
                </p>
              </div>

              <div>
                <Globe size={25} />
                <h3>Online Payment</h3>
                <p>
                  Supporters can explore available online banking and mobile
                  banking options through our Online Donation page.
                </p>
              </div>
            </div>
          </section>

          {/* SUBMENU LINKS */}
          <section className="donations-links-section">
            <div className="donations-section-heading">
              <span className="donations-eyebrow">EXPLORE DONATIONS</span>
              <h2>Ways to Connect and Support</h2>
            </div>

            <div className="donations-links-grid">
              {donationLinks.map((item) => (
                <article className="donations-link-card" key={item.path}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to={item.path}>
                    Explore More <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* CLOSING */}
          <section className="donations-closing">
            <HeartHandshake size={30} />
            <h2>Thank You for Remembering Us in Your Prayers</h2>
            <p>
              We sincerely appreciate your prayers, encouragement, and voluntary
              support for the ministry.
            </p>
          </section>
        </div>
      </main>
    </>
  );
}

export default Donations;

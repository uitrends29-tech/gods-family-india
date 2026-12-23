
import { HeartHandshake } from "lucide-react";
import MembershipForm from "./donations/MembershipForm";
import MembershipAdditionalContent from "./donations/MembershipAdditionalContent";
import "../styles/pages/Membership.css";
import UpiQrPayment from "../components/common/UpiQrPayment";
import onlineDonationQr from "../assets/online-donation-upi.jpeg";
import onlineDonationQr2 from "../assets/online-donation-upi-2.jpeg";
import logo from "../assets/logo.png";
import SEO from "../components/common/SEO";

export default function Membership() {
  const handleSuccess = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
    <SEO
  title="Membership Form"
  description="Become a member of GOD'S FAMILY INDIA. Join our worldwide prayer fellowship and support our ministry of prayer, evangelism, love and compassion."
  path="/donations/membership-form"
  image={logo}
/>
    <main className="membership-page">
      <section className="membership-hero">
        <div className="container">
          <span className="membership-hero-label">
            <HeartHandshake size={17} />
            GOD'S FAMILY INDIA
          </span>

          <h1>Membership</h1>

          <p>
            To Become A Member of GOD'S FAMILY (The Universal Family)
            Right Now Kindly Fill This Online Membership Form and Submit;
            and Get Life Time Prayer Support.
          </p>
        </div>
      </section>

      <section className="membership-section">
        <div className="container">
          <div className="membership-intro">
            <span className="membership-eyebrow">JOIN OUR FAMILY</span>
            <h2>Become a Member of GOD'S FAMILY</h2>
            <p>
              Choose your residency category and complete the
              membership form.
            </p>
          </div>

          <MembershipForm onSubmitSuccess={handleSuccess} />
           <UpiQrPayment
                  accounts={[
                    {
                      id: "online-prayer-tower-upi",
                      title: "ONLINE PRAYER TOWER INDIA",
                      image: onlineDonationQr,
                      upiId: "godsfamily2000-1@oksbi",
                      mobileNumber: "8754054789",
                    },
                    {
                      id: "other-payment-qr",
                      title: "GOD'S FAMILY INDIA",
                      image: onlineDonationQr2,
                      upiId: "godsfamily2000-1@oksbi",
                      mobileNumber: "9677486631",
                    },
                  ]}
                />
          <MembershipAdditionalContent />

          <section className="membership-verses">
            <h2>INSPIRATION FROM THE HOLY BIBLE</h2>

            <div className="membership-verse-card">
              <h3>2 Corinthians 9:6</h3>
              <p>
                But this I say: He who sows sparingly will also reap
                sparingly, and he who sows bountifully will also reap
                bountifully.
              </p>
            </div>

            <div className="membership-verse-card">
              <h3>Proverbs 19:17</h3>
              <p>
                He who has pity on the poor lends to the Lord, and He
                will pay back what he has given.
              </p>
            </div>
          </section>

          <section className="membership-support">
            <HeartHandshake size={32} />
            <h2>SUPPORT GOD'S FAMILY MINISTRY</h2>
            <p>
              We humbly request your generous prayers and financial
              support for GOD'S FAMILY MINISTRY. Your cheerful donations
              help us spread the Gospel of Jesus Christ, win souls,
              support poor and needy families, care for orphans, widows,
              blind, disabled and destitute people, and extend God's love
              and compassion to the suffering. Every contribution,
              however small, makes a meaningful difference. Become a
              blessing to someone in need. May God abundantly bless you
              and your family.
            </p>
            <strong>
              Thank you for your love, prayers and generous support!
            </strong>
          </section>
        </div>
      </section>
    </main>
    </>
  );
}

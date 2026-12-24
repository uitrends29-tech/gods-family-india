import { HeartHandshake } from "lucide-react";
import MembershipForm from "./donations/MembershipForm";
import MembershipAdditionalContent from "./donations/MembershipAdditionalContent";
import "../styles/pages/Membership.css";
import UpiQrPayment from "../components/common/UpiQrPayment";
import onlineDonationQr from "../assets/online-donation-upi.jpeg";
import onlineDonationQr2 from "../assets/online-donation-upi-2.jpeg";
import SEO from "../components/common/SEO";
import VideoContainer from "../components/common/VideoContainer";
import requestedVideos from "../data/youtubeVideos/requestedVideos";

export default function Membership() {
  const handleSuccess = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <SEO
        title="Membership Form For NRI"
        description="Become a member of GOD'S FAMILY INDIA. Join our worldwide prayer fellowship and receive lifetime prayer support."
        path="/donations/membership-form"
        image="/images/membership-og.png"
      />

      <main className="membership-page">
        <section className="membership-section">
          <div className="container">
            <div className="membership-layout">
              {/* LEFT: Membership information */}
              <div className="membership-left-column">
                <aside className="membership-info">
                  <div className="membership-info-content">
                    <span className="membership-hero-label">
                      <HeartHandshake size={17} />
                      GOD'S FAMILY INDIA
                    </span>

                    <h1>Become a Member of GOD'S FAMILY</h1>

                    <p className="membership-info-lead">
                      Join GOD'S FAMILY (The Universal Family) and become part
                      of our worldwide prayer fellowship.
                    </p>

                    <div className="membership-info-divider" />

                    <h2>JOIN OUR FAMILY</h2>

                    <p>
                      Kindly join with us to share GOD'S truth, power, glory,
                      holiness, righteousness, love, care and compassion, and
                      the message of salvation and eternal hope with people and
                      families around the world.
                    </p>

                    <p>
                      Together, let us extend God's love to the sick, blind,
                      orphaned, widowed, poor, needy, helpless and
                      broken-hearted.
                    </p>

                    <div className="membership-info-bottom">
                      <HeartHandshake size={24} />
                      <div>
                        <strong>Lifetime Prayer Support</strong>
                        <span>
                          Complete the membership form to join our worldwide
                          prayer fellowship.
                        </span>
                      </div>
                    </div>
                  </div>
                </aside>

                <VideoContainer
                  title="Our Ministry – Videos"
                  categories={[requestedVideos.membershipDonationFormVideos]}
                  columns={2}
                  className="membership-video-container"
                />
              </div>

              {/* RIGHT: Membership form */}
              <div className="membership-form-column">
                <div className="membership-mobile-intro">
                  <span className="membership-mobile-label">
                    <HeartHandshake size={16} />
                    GOD'S FAMILY INDIA
                  </span>

                  <p>
                    KINDLY JOIN WITH US to share GOD'S truth, power, glory,
                    holiness, righteousness, love, care and compassion, and the
                    message of salvation and eternal hope with people around the
                    world.
                  </p>

                  <h2>KINDLY FILL THIS MEMBERSHIP FORM</h2>
                </div>

                <MembershipForm onSubmitSuccess={handleSuccess} />
              </div>
            </div>

            {/* Payment and additional content */}
            <div className="membership-below-content">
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
                    He who has pity on the poor lends to the Lord, and He will
                    pay back what he has given.
                  </p>
                </div>
              </section>

              <section className="membership-support">
                <HeartHandshake size={32} />

                <h2>SUPPORT GOD'S FAMILY MINISTRY</h2>

                <p>
                  We humbly request your generous prayers and financial support
                  for GOD'S FAMILY MINISTRY. Your cheerful donations help us
                  spread the Gospel of Jesus Christ, win souls, support poor and
                  needy families, care for orphans, widows, blind, disabled and
                  destitute people, and extend God's love and compassion to the
                  suffering. Every contribution, however small, makes a
                  meaningful difference. Become a blessing to someone in need.
                  May God abundantly bless you and your family.
                </p>

                <strong>
                  Thank you for your love, prayers and generous support!
                </strong>
              </section>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

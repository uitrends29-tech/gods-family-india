
import { useState } from "react";
import { HeartHandshake, CheckCircle2 } from "lucide-react";
import MembershipForm from "./donations/MembershipForm";
import MembershipAdditionalContent from "./donations/MembershipAdditionalContent";
import "../styles/pages/Membership.css";

export default function Membership() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSuccess = () => {
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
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
          {isSubmitted ? (
            <section className="membership-acknowledgement">
              <CheckCircle2 size={45} />
              <h2>Acknowledgement</h2>
              <p>
                Thank you very much for your Subscription/Donation and
                prayer request. May the Almighty GOD be with you always
                and bless you more. Amen
              </p>
            </section>
          ) : (
            <>
              <div className="membership-intro">
                <span className="membership-eyebrow">JOIN OUR FAMILY</span>
                <h2>Become a Member of GOD'S FAMILY</h2>
                <p>
                  Choose your residency category and complete the
                  membership form.
                </p>
              </div>

              <MembershipForm onSubmitSuccess={handleSuccess} />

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
            </>
          )}
        </div>
      </section>
    </main>
  );
}

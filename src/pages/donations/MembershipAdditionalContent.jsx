import "../../styles/pages/MembershipAdditionalContent.css";

const membershipTypes = [
  {
    title: "Prayer Partner Membership",
    description:
      "For individuals who desire to support the ministry through prayer, encouragement, and spiritual fellowship.",
  },
  {
    title: "Monthly Ministry Supporter Membership",
    description:
      "For individuals who voluntarily wish to contribute a chosen amount regularly towards the ministry's activities.",
  },
  {
    title: "Lifetime Membership",
    description:
      "For individuals who wish to maintain a long-term association with the ministry according to its approved membership terms.",
  },
  {
    title: "General Membership",
    description:
      "For individuals who wish to associate with the ministry, receive updates, and participate in suitable ministry activities.",
  },
];

function MembershipAdditionalContent() {
  return (
    <div className="membership-additional-content">
      {/* MEMBERSHIP INTRODUCTION */}
      <section className="membership-extra-section">
        <span className="membership-extra-eyebrow">GOD'S FAMILY INDIA</span>

        <h2>Become a Member and Ministry Partner of GOD'S FAMILY INDIA</h2>

        <p>
          We warmly invite individuals who believe in the ministry's vision and
          mission to become members and prayer partners of ONLINE PRAYER TOWER
          INDIA - GOD'S FAMILY INDIA.
        </p>

        <p>
          Membership provides an opportunity to remain connected with the
          ministry, participate in prayer and fellowship opportunities, receive
          ministry updates, and support the work of evangelism, discipleship,
          and love and compassion.
        </p>

        <p>
          Our desire is to build a global Christian family united in prayer,
          faith, love, and service to Almighty God.
        </p>
      </section>

      {/* TYPES OF MEMBERSHIP */}
      <section className="membership-extra-section">
        <h2>Types of Membership</h2>

        <p>
          The following membership categories may be offered, subject to the
          ministry's approved membership policy:
        </p>

        <div className="membership-types-grid">
          {membershipTypes.map((item, index) => (
            <article className="membership-type-card" key={item.title}>
              <span className="membership-type-number">
                {String.fromCharCode(65 + index)}
              </span>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <p className="membership-policy-note">
          Membership fees, contribution amounts, benefits, duration, and
          renewal conditions should be clearly stated in the final approved
          membership policy before the form is published.
        </p>
      </section>

      {/* ACKNOWLEDGEMENT */}
      {/* <section className="membership-acknowledgement">
        <h2>Acknowledgement</h2>

        <p>
          Thank you very much for your Subscription/Donation and prayer
          request. May the Almighty GOD be with you always and bless you more.
          Amen
        </p>
      </section> */}

      {/* BIBLE VERSES */}
      <section className="membership-verses">
        <h2>Words of Encouragement</h2>

        <div className="membership-verse-card">
          <p>
            "But this I say: He who sows sparingly will also reap sparingly,
            and he who sows bountifully will also reap bountifully."
          </p>
          <strong>2 Corinthians 9:6</strong>
        </div>

        <div className="membership-verse-card">
          <p>
            "He who has pity on the poor lends to the LORD, and He will pay
            back what he has given."
          </p>
          <strong>Proverbs 19:17</strong>
        </div>
      </section>

      {/* ONLINE PAYMENT INSTRUCTION */}
      <section className="membership-extra-payment">
        <h2>Online Payment</h2>

        <p>
          Send your Tithe, Offering, Donation through ONLINE (Net Banking,
          Gpay, PhonePe, Paytym, UPI etc. 08754054789, 09677486631)
        </p>
      </section>
    </div>
  );
}

export default MembershipAdditionalContent;
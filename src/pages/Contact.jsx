import {
  Mail,
  Phone,
  MapPin,
  HeartHandshake,
  Landmark,
  Globe,
  Smartphone,
} from "lucide-react";
// import ContactForm from "../component/forms/ContactForm";
import "../styles/pages/Contact.css";
import ContactForm from "../components/forms/ContactForm";
import SEO from "../components/common/SEO";

function BankCard({ name, account, mobile }) {
  return (
    <>
      <SEO
        title="Contact God's Family India"
        description="Contact GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA for ministry information, prayer support, enquiries and communication."
        path="/contact"
      />
      <div className="bank-detail-card">
        <h3>{name}</h3>
        <div className="bank-detail-list">
          <p>
            <strong>Bank:</strong> State Bank of India
          </p>
          <p>
            <strong>Account Number:</strong> {account}
          </p>
          <p>
            <strong>IFSC:</strong> SBIN0013074
          </p>
          <p>
            <strong>SWIFT Code:</strong> SBININBB473
          </p>
          <p>
            <strong>Branch Code:</strong> 13074
          </p>
          <p>
            <strong>MICR:</strong> 632002100
          </p>
          <p>
            <strong>Branch:</strong> Katpadi Branch, Vellore, Tamil Nadu, India
          </p>
          <p>
            <strong>Mobile:</strong> {mobile}
          </p>
        </div>
      </div>
    </>
  );
}

function TransferCard({ name, mobile, spouse = false }) {
  return (
    <div className="bank-detail-card transfer-card">
      <h3>{name}</h3>
      {spouse && <p>W/O - Pranaya Ranjan Pani</p>}
      <div className="bank-detail-list">
        <p>No. 18, 3rd Main Road, Bharathinagar,</p>
        <p>3rd Cross, Dharapadavedu, Katpadi,</p>
        <p>Vellore - 632007, Tamil Nadu State, India.</p>
        <p>
          <strong>Mobile:</strong> {mobile}
        </p>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <main className="contact-page">
      {/* Hero */}

      {/* Contact and Form */}

      {/* Contact and Form */}
      <section className="section contact-form-section">
        <div className="container">
          <div className="contact-grid">
            {/* LEFT SIDE - HERO CONTENT */}
            <div className="contact-info">
              <span className="contact-eyebrow">GOD'S FAMILY INDIA</span>

              <h2>We Are Here to Pray With You</h2>

              <p className="contact-hero-description">
                We warmly invite you to connect with GOD'S FAMILY MINISTRY for
                prayer, spiritual guidance, counselling, fellowship, ministry
                partnership and support.
              </p>

              <p className="contact-hero-description">
                Whether you need prayer, desire to grow spiritually, wish to
                serve God, or want to partner with us in reaching the needy and
                spreading the Gospel, we are here to connect with you.
              </p>

              <div className="contact-address-box">
                <div className="contact-address-icon">
                  <MapPin size={24} />
                </div>

                <div>
                  <h3>ADDRESS</h3>
                  <p>
                    <strong>ONLINE PRAYER TOWER INDIA</strong>
                    <br />
                    At – Indira Super Specialty Hospital, Gandhinagar Near Silk
                    Mill Bus Stop, Katpadi Road, Vellore - 632006, Tamilnadu
                    State, India.
                  </p>
                </div>
              </div>
              <h3 className="contact-serving-message">
                Serving God by Serving His People.
              </h3>

              <div className="contact-info-divider" />

              <div className="contact-info-item">
                <Phone />
                <div>
                  <h3>Phone / WhatsApp</h3>
                  <p>+91 87540 54789</p>
                  <p>+91 96774 86631</p>
                </div>
              </div>

              <div className="contact-info-item">
                <Mail />
                <div>
                  <h3>Email Address</h3>
                  <p>godsfamily2001@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <MapPin />
                <div>
                  <h3>Ministry</h3>
                  <p>ONLINE PRAYER TOWER INDIA</p>
                  <p>GOD'S FAMILY INDIA</p>
                  <p>Pastor P. R. Pani</p>
                  <p>Founder Cum President</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - CONTACT FORM */}
            <div className="contact-form-wrapper">
              <div className="contact-form-intro">
                <span className="contact-eyebrow">GET IN TOUCH</span>
                <h2>Contact Us</h2>
                <p>
                  Kindly fill out this online contact form and submit to connect
                  with our ministry and receive prayer support.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Donation Information */}
      <section className="section contact-donation-section">
        <div className="container">
          <div className="contact-section-heading">
            <span className="contact-eyebrow">BE A BLESSING</span>
            <h2>Support God's Family Ministry</h2>
            <p>
              We humbly request your generous prayers and financial support for
              GOD'S FAMILY MINISTRY. Your cheerful donations help us spread the
              Gospel of Jesus Christ, support poor and needy families, care for
              vulnerable people, and extend God's love and compassion to the
              suffering.
            </p>
          </div>

          {/* UPI Donation */}
          <div className="upi-donation-card">
            <div className="upi-card-icon">
              <Smartphone size={30} />
            </div>

            <div className="upi-card-content">
              <span className="donation-card-label">QUICK DONATION</span>
              <h3>Donate Through UPI</h3>
              <p>GPay / PhonePe / Paytm</p>

              <div className="upi-number-list">
                <a href="tel:+918754054789">
                  <Phone size={17} />
                  +91 87540 54789
                </a>
                <a href="tel:+919677486631">
                  <Phone size={17} />
                  +91 96774 86631
                </a>
              </div>
            </div>
          </div>

          {/* Bank Transfer */}
          <div className="donation-section-title">
            <span className="contact-eyebrow">BANKING DETAILS</span>
            <h2>Direct Bank Transfer</h2>
            <p>Select the recipient's account for bank transfers.</p>
          </div>

          <div className="donation-account-grid">
            <div className="donation-account-card">
              <div className="account-card-top">
                <div className="account-icon">
                  <Landmark size={23} />
                </div>
                <span className="account-type">BANK ACCOUNT 01</span>
              </div>

              <h3>Pranaya Ranjan Pani P</h3>

              <div className="account-number-box">
                <span>ACCOUNT NUMBER</span>
                <strong>33321029851</strong>
              </div>

              <div className="account-info-grid">
                <div>
                  <span>IFSC CODE</span>
                  <strong>SBIN0013074</strong>
                </div>
                <div>
                  <span>SWIFT CODE</span>
                  <strong>SBININBB473</strong>
                </div>
                <div>
                  <span>BRANCH CODE</span>
                  <strong>13074</strong>
                </div>
                <div>
                  <span>MICR</span>
                  <strong>632002100</strong>
                </div>
              </div>

              <div className="account-branch">
                <MapPin size={17} />
                <span>Katpadi Branch, Vellore, Tamil Nadu, India</span>
              </div>

              <a href="tel:+918754054789" className="account-contact">
                <Phone size={16} /> +91 87540 54789
              </a>
            </div>

            <div className="donation-account-card">
              <div className="account-card-top">
                <div className="account-icon">
                  <Landmark size={23} />
                </div>
                <span className="account-type">BANK ACCOUNT 02</span>
              </div>

              <h3>Christadasi Pani</h3>

              <div className="account-number-box">
                <span>ACCOUNT NUMBER</span>
                <strong>20270942294</strong>
              </div>

              <div className="account-info-grid">
                <div>
                  <span>IFSC CODE</span>
                  <strong>SBIN0013074</strong>
                </div>
                <div>
                  <span>SWIFT CODE</span>
                  <strong>SBININBB473</strong>
                </div>
                <div>
                  <span>BRANCH CODE</span>
                  <strong>13074</strong>
                </div>
                <div>
                  <span>MICR</span>
                  <strong>632002100</strong>
                </div>
              </div>

              <div className="account-branch">
                <MapPin size={17} />
                <span>Katpadi Branch, Vellore, Tamil Nadu, India</span>
              </div>

              <a href="tel:+919677486631" className="account-contact">
                <Phone size={16} /> +91 96774 86631
              </a>
            </div>
          </div>

          {/* International Transfer */}
          <div className="donation-section-title international-title">
            <span className="contact-eyebrow">INTERNATIONAL DONATIONS</span>
            <h2>Western Union & MoneyGram</h2>
            <p>Recipient details for international money transfers.</p>
          </div>

          <div className="donation-transfer-grid">
            <div className="transfer-detail-card">
              <div className="transfer-icon">
                <Globe size={24} />
              </div>
              <span className="donation-card-label">TRANSFER RECIPIENT 01</span>
              <h3>Pranaya Ranjan Pani</h3>

              <div className="transfer-address">
                <MapPin size={18} />
                <p>
                  No. 18, 3rd Main Road, Bharathinagar, 3rd Cross,
                  Dharapadavedu, Katpadi, Vellore - 632007, Tamil Nadu State,
                  India.
                </p>
              </div>

              <a href="tel:+918754054789" className="account-contact">
                <Phone size={16} /> +91 87540 54789
              </a>
            </div>

            <div className="transfer-detail-card">
              <div className="transfer-icon">
                <Globe size={24} />
              </div>
              <span className="donation-card-label">TRANSFER RECIPIENT 02</span>
              <h3>
                Christadasi Pani{" "}
                <span className="transfer-relation">
                  (W/O - Pranaya Ranjan Pani)
                </span>
              </h3>

              <div className="transfer-address">
                <MapPin size={18} />
                <p>
                  No. 18, 3rd Main Road, Bharathinagar, 3rd Cross,
                  Dharapadavedu, Katpadi, Vellore - 632007, Tamil Nadu State,
                  India.
                </p>
              </div>

              <a href="tel:+919677486631" className="account-contact">
                <Phone size={16} /> +91 96774 86631
              </a>
            </div>
          </div>

          {/* Closing Message */}
          <div className="donation-thankyou">
            <HeartHandshake size={34} />
            <h3>Thank You for Your Love, Prayers and Generous Support!</h3>
            <p>
              May the Almighty GOD be with you always and bless you more. Amen.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

import { useState } from "react";
import {
  HeartHandshake,
  UserRound,
  Landmark,
  Globe,
  Smartphone,
  CheckCircle2,
} from "lucide-react";
import "../../styles/pages/DonationForm.css";
import UpiQrPayment from "../../components/common/UpiQrPayment";
import onlineDonationQr from "../../assets/online-donation-upi.jpeg";
import onlineDonationQr2 from "../../assets/online-donation-upi-2.jpeg";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const indianOptions = [
  "Monthly 300/- Rupees",
  "Monthly 500/- Rupees",
  "Monthly 1,000/- Rupees",
  "Quarterly 1,500/- Rupees",
  "Quarterly 3,000/- Rupees",
  "Yearly 6,000/- Rupees",
  "Yearly 12,000/- Rupees",
  "Prayer Tower Building 10,000/- Rs.",
  "Church Building 10,000/- Rs.",
  "Missionary Support 5000/- Rs.",
  "Gospel Preaching 3,000/- Rupees",
  "Support Poor Children 5000/- Rs.",
];

const internationalOptions = [
  "Baby Blessing (Gift of Child) Monthly $50",
  "Children Blessing - Monthly $50",
  "Family Blessing - Monthly $100",
  "General Donation - Monthly $50",
  "General Donation - Quarterly $150",
  "General Donation - Yearly $600",
  "Thanks Giving Offering - $100",
  "Prayer Tower Building - $500",
  "Church Building - $500",
  "Missionary Support Monthly - $100",
  "Gospel Preaching Monthly - $100",
  "Support Orphan Children Monthly - $100",
  "Support Disabled Children Monthly - $100",
  "Support Lepers Family Monthly - $100",
];

const initialForm = {
  fullName: "",
  fatherName: "",
  spouseName: "",
  age: "",
  occupation: "",
  stateCountry: "",
  permanentAddress: "",
  mobile: "",
  email: "",
  prayerRequest: "",
};

const bankAccounts = [
  {
    name: "Pranaya Ranjan Pani P",
    account: "33321029851",
    mobile: "+918754054789",
    westernName: "Pranaya Ranjan Pani",
    westernAddress: [
      "No. 18, 3rd Main Road Bharathinagar",
      "3rd Cross, Dharapadavedu, Katpadi,",
      "Vellore-632007, Tamilnadu State,",
      "India.",
    ],
  },
  {
    name: "CHRISTADASI PANI",
    account: "20270942294",
    mobile: "+919677486631",
    westernName: "CHRISTADASI PANI",
    relation: "W/O - Pranaya Ranjan Pani",
    westernAddress: [
      "No. 18, 3rd Main Road Bharathinagar",
      "3rd Cross, Dharapadavedu, Katpadi,",
      "Vellore-632007, Tamilnadu State, India.",
    ],
  },
];

function BankDetails() {
  return (
    <section className="donation-bank-section">
      <div className="donation-section-heading">
        <span className="donation-section-icon">
          <Landmark size={21} />
        </span>
        <div>
          <span className="donation-eyebrow">DIRECT BANK TRANSFER</span>
          <h2>Bank Details for Direct Transaction</h2>
        </div>
      </div>

      <div className="donation-bank-grid">
        {bankAccounts.map((account) => (
          <article className="donation-bank-card" key={account.account}>
            <h3>{account.name}</h3>

            <div className="donation-bank-row">
              <span>SBI A/C No.</span>
              <strong>{account.account}</strong>
            </div>
            <div className="donation-bank-row">
              <span>IFSC</span>
              <strong>SBIN0013074</strong>
            </div>
            <div className="donation-bank-row">
              <span>SWIFT Code</span>
              <strong>SBININBB473</strong>
            </div>
            <div className="donation-bank-row">
              <span>Branch Code</span>
              <strong>13074</strong>
            </div>
            <div className="donation-bank-row">
              <span>MICR</span>
              <strong>632002100</strong>
            </div>
            <div className="donation-bank-row">
              <span>CIF No.</span>
              <strong>86955694425</strong>
            </div>
            <div className="donation-bank-row">
              <span>Branch Name</span>
              <strong>Katpadi Branch, Vellore, Tamilnadu State, India</strong>
            </div>
            <div className="donation-bank-row">
              <span>Mobile No.</span>
              <strong>{account.mobile}</strong>
            </div>
          </article>
        ))}
      </div>

      <div className="donation-western-grid">
        {bankAccounts.map((account) => (
          <article className="donation-western-card" key={account.account}>
            <div className="donation-western-heading">
              <Globe size={20} />
              <h3>Western Union Money and MoneyGram Details</h3>
            </div>

            <strong>{account.westernName}</strong>
            {account.relation && <p>{account.relation}</p>}

            {account.westernAddress.map((line) => (
              <p key={line}>{line}</p>
            ))}

            <p>
              <strong>Mobile No.: {account.mobile}</strong>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function DonationForm() {
  const [countryType, setCountryType] = useState("india");
  const [formData, setFormData] = useState(initialForm);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const options =
    countryType === "india" ? indianOptions : internationalOptions;

  const handleCountryChange = (type) => {
    setCountryType(type);
    setFormData({ ...initialForm });
    setSelectedOptions([]);
    setSuccessMessage("");
    setSubmitError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccessMessage("");
    setSubmitError("");
  };

  const handleOptionChange = (option) => {
    setSelectedOptions((previous) =>
      previous.includes(option)
        ? previous.filter((item) => item !== option)
        : [...previous, option],
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (selectedOptions.length === 0) {
      setSubmitError("Please select at least one donation option.");
      return;
    }

    setIsSending(true);
    setSubmitError("");
    setSuccessMessage("");

    try {
      const response = await fetch("/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "donation",
          countryType,
          ...formData,
          selectedOptions,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your donation form.",
        );
      }

      // Clear the form after successful submission
      setFormData({ ...initialForm });
      setSelectedOptions([]);

      // Show acknowledgement without hiding the form
      setSuccessMessage(
        "Thank you very much for your Subscription/Donation and prayer request. May the Almighty GOD be with you always and bless you more. Amen",
      );
    } catch (error) {
      console.error("Donation form submission error:", error);
      setSubmitError(
        error.message ||
          "Unable to submit your donation form. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="donation-form-page">
      {/* HERO */}
      {/* <section className="donation-hero">
        <div className="container">
          <span className="donation-hero-label">
            <HeartHandshake size={17} />
            DONATIONS
          </span>
          <h1>Donation Form</h1>
          <p>Your Voluntary Contribution Can Help Support the Work of God</p>
        </div>
      </section> */}

      <section className="donation-form-section">
        <div className="container">
          <div className="donation-layout">
            {/* LEFT INFORMATION PANEL */}
            {/* LEFT: Donation information and videos */}
            <div className="donation-left-column">
              <aside className="donation-info-panel">
                <div className="donation-info-content">
                  <span className="donation-hero-label">
                    <HeartHandshake size={17} />
                    GOD'S FAMILY INDIA
                  </span>

                  <h1>Support God's Family Ministry</h1>

                  <p className="donation-info-lead">
                    Your voluntary contribution can help support the work of God
                    and extend love, care and compassion to people in need.
                  </p>

                  <div className="donation-info-divider" />

                  <h2>SUPPORT OUR MINISTRY</h2>

                  <p>
                    Thank you for considering a voluntary donation to ONLINE
                    PRAYER TOWER INDIA - GOD'S FAMILY INDIA.
                  </p>

                  <p>
                    We appreciate your willingness to partner with us in prayer
                    and in the work of Gospel proclamation, spiritual
                    encouragement, and love and compassion.
                  </p>

                  <p>
                    Your support helps us reach poor and needy families,
                    children, widows, orphaned people and others who need care
                    and encouragement.
                  </p>

                  <div className="donation-info-bottom">
                    <HeartHandshake size={24} />
                    <div>
                      <strong>Every Contribution Matters</strong>
                      <span>
                        Become a blessing to someone in need through your
                        prayers and voluntary support.
                      </span>
                    </div>
                  </div>
                </div>
              </aside>

              <VideoContainer
                title="GOD'S FAMILY – Ministry Videos"
                categories={[requestedVideos.donationVideos]}
                columns={2}
                className="donation-video-container"
              />
            </div>

            {/* RIGHT DONATION FORM */}
            <div className="donation-form-column">
              <div className="donation-mobile-intro">
                <span className="donation-mobile-label">
                  <HeartHandshake size={16} />
                  GOD'S FAMILY INDIA
                </span>

                <p>
                  KINDLY JOIN WITH US to share GOD'S truth, power, glory,
                  holiness, righteousness, love, care and compassion, and the
                  message of salvation and eternal hope with people and families
                  around the world.
                </p>

                <h2>KINDLY FILL THIS DONATION FORM</h2>
              </div>
              <form className="donation-form" onSubmit={handleSubmit}>
                {/* COUNTRY SELECTOR */}
                <div className="donation-country-selector">
                  <button
                    type="button"
                    className={`donation-country-option ${
                      countryType === "india" ? "active" : ""
                    }`}
                    onClick={() => handleCountryChange("india")}
                  >
                    <Smartphone size={19} />
                    <span>
                      <strong>Indian Residency</strong>
                      <small>Donation Form English INR</small>
                    </span>
                    {countryType === "india" && <CheckCircle2 size={19} />}
                  </button>

                  <button
                    type="button"
                    className={`donation-country-option ${
                      countryType === "international" ? "active" : ""
                    }`}
                    onClick={() => handleCountryChange("international")}
                  >
                    <Globe size={19} />
                    <span>
                      <strong>People Abroad</strong>
                      <small>Donation Form USD</small>
                    </span>
                    {countryType === "international" && (
                      <CheckCircle2 size={19} />
                    )}
                  </button>
                </div>

                {/* PERSONAL DETAILS */}
                <div className="donation-form-block">
                  <h3>Personal Information</h3>

                  <div className="donation-fields-grid">
                    <label className="donation-field">
                      <span>Full Name *</span>
                      <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Write Your Full Name"
                        required
                      />
                    </label>

                    <label className="donation-field">
                      <span>Father Name *</span>
                      <input
                        name="fatherName"
                        value={formData.fatherName}
                        onChange={handleChange}
                        placeholder="Write Your Father Name"
                        required
                      />
                    </label>

                    <label className="donation-field">
                      <span>Spouse Name</span>
                      <input
                        name="spouseName"
                        value={formData.spouseName}
                        onChange={handleChange}
                        placeholder="Your Spouse Name (If Married)"
                      />
                    </label>

                    <label className="donation-field">
                      <span>Age *</span>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Write Your Age"
                        min="1"
                        required
                      />
                    </label>

                    <label className="donation-field">
                      <span>Occupation *</span>
                      <input
                        name="occupation"
                        value={formData.occupation}
                        onChange={handleChange}
                        placeholder="Write Your Occupation"
                        required
                      />
                    </label>

                    <label className="donation-field">
                      <span>State & Country Name *</span>
                      <input
                        name="stateCountry"
                        value={formData.stateCountry}
                        onChange={handleChange}
                        placeholder="Write Your State & Country Name"
                        required
                      />
                    </label>

                    <label className="donation-field donation-field-full">
                      <span>Permanent Address *</span>
                      <textarea
                        name="permanentAddress"
                        value={formData.permanentAddress}
                        onChange={handleChange}
                        placeholder="Write Your Permanent Address"
                        rows="3"
                        required
                      />
                    </label>

                    <label className="donation-field">
                      <span>Mobile Number *</span>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="Write Your Mobile Number"
                        required
                      />
                    </label>

                    <label className="donation-field">
                      <span>
                        Email ID {countryType === "international" && "*"}
                      </span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Write Your Email ID"
                        required={countryType === "international"}
                      />
                    </label>

                    <label className="donation-field donation-field-full">
                      <span>Prayer Request *</span>
                      <textarea
                        name="prayerRequest"
                        value={formData.prayerRequest}
                        onChange={handleChange}
                        placeholder="Write Your Prayer Request in Brief"
                        rows="4"
                        required
                      />
                    </label>
                  </div>
                </div>

                {/* DONATION OPTIONS */}
                <div className="donation-form-block">
                  <div className="donation-options-heading">
                    <div>
                      <h3>Membership Subscription / Donation</h3>
                      <p>Select one or more donation options.</p>
                    </div>
                    <span className="donation-selected-count">
                      {selectedOptions.length} Selected
                    </span>
                  </div>

                  <div className="donation-options-grid">
                    {options.map((option) => (
                      <label className="donation-option" key={option}>
                        <input
                          type="checkbox"
                          checked={selectedOptions.includes(option)}
                          onChange={() => handleOptionChange(option)}
                        />
                        <span className="donation-custom-check">
                          <CheckCircle2 size={17} />
                        </span>
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* PAYMENT INSTRUCTION */}
                {countryType === "india" && (
                  <div className="donation-payment-notice">
                    <Smartphone size={23} />
                    <div>
                      <strong>GPay / PhonePe / Paytm</strong>
                      <p>
                        You may send your donation through GPay/Phone/Paytym No.
                        8754054789 / 9677486631
                      </p>
                    </div>
                  </div>
                )}

                <div className="donation-submit-area">
                  {submitError && (
                    <p className="donation-submit-error" role="alert">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="donation-submit-button"
                    disabled={isSending}
                  >
                    {isSending ? "Submitting..." : "Submit Donation Form"}
                    {!isSending && <HeartHandshake size={18} />}
                  </button>

                  {successMessage && (
                    <p className="donation-acknowledgement" role="status">
                      {successMessage}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>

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

          {/* BIBLE VERSES */}
          <section className="donation-verses">
            <article className="donation-verse-card">
              <p>
                "But this I say: He who sows sparingly will also reap sparingly,
                and he who sows bountifully will also reap bountifully."
              </p>
              <strong>2 Corinthians 9:6</strong>
            </article>

            <article className="donation-verse-card">
              <p>
                "He who has pity on the poor lends to the LORD, and He will pay
                back what he has given."
              </p>
              <strong>Proverbs 19:17</strong>
            </article>
          </section>

          {/* SUPPORT MINISTRY */}
          <section className="donation-support-section">
            <span className="donation-support-icon">
              <HeartHandshake size={28} />
            </span>

            <h2>SUPPORT GOD'S FAMILY MINISTRY</h2>

            <p>
              We humbly request your generous prayers and financial support for
              GOD'S FAMILY MINISTRY. Your cheerful donations help us spread the
              Gospel of Jesus Christ, win souls, support poor and needy
              families, care for orphans, widows, blind, disabled and destitute
              people, and extend God's love and compassion to the suffering.
              Every contribution, however small, makes a meaningful difference.
              Become a blessing to someone in need. May God abundantly bless you
              and your family.
            </p>

            <strong>
              Thank you for your love, prayers and generous support!
            </strong>
          </section>

          {/* BANK DETAILS */}
          <BankDetails />

          {/* WORD DOCUMENT INTRO / GRATITUDE */}
          <section className="donation-gratitude">
            <h2>Our Gratitude to Every Donor</h2>

            <p>
              We sincerely thank every person who supports the ministry through
              voluntary giving, prayer, encouragement, and partnership.
            </p>

            <p>
              May Almighty God guide you, strengthen you, and help you grow in
              His grace. We pray that your life may be filled with His peace and
              that you may continue to be a blessing to others.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}

export default DonationForm;

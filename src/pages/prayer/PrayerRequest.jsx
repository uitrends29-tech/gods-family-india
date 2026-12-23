
import { useMemo, useState } from "react";
import {
  HeartHandshake,
  Send,
  Phone,
  HandHeart,
  Landmark,
  MapPin,
  Globe,
  CheckCircle2,
} from "lucide-react";

import "../../styles/pages/PrayerRequest.css";
import SEO from "../../components/common/SEO";

const initialForm = {
  fullName: "",
  fatherName: "",
  spouseName: "",
  age: "",
  occupation: "",
  stateCountry: "",
  address: "",
  mobile: "",
  email: "",
  prayerRequest: "",
};

const translations = {
  en: {
    eyebrow: "WE ARE HERE TO PRAY WITH YOU",
    heading: "PRAYER REQUEST FORM",
    intro:
      "Send your prayer request to ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA. Kindly complete this form and submit your request so our ministry can pray with you.",
    fullName: "Full Name",
    fullNamePlaceholder: "Write your full name",
    fatherName: "Father Name",
    fatherNamePlaceholder: "Write your father's name",
    spouseName: "Spouse Name",
    spouseNamePlaceholder: "Your spouse name (if married)",
    age: "Age",
    agePlaceholder: "Enter your age",
    occupation: "Occupation",
    occupationPlaceholder: "Write your occupation",
    stateCountry: "State & Country Name",
    stateCountryPlaceholder: "Write your state and country name",
    address: "Permanent Address",
    addressPlaceholder: "Write your permanent address",
    mobile: "Mobile Number",
    mobilePlaceholder: "Write your mobile number",
    email: "Email ID",
    emailPlaceholder: "Write your email address (optional)",
    prayerRequest: "Prayer Request",
    prayerRequestPlaceholder: "Write your prayer request briefly",
    required: "This field is required.",
    invalidEmail: "Please enter a valid email address.",
    invalidMobile: "Please enter a valid mobile number (7 to 15 digits).",
    invalidAge: "Please enter a valid age.",
    submit: "Submit Prayer Request",
    sending: "Sending...",
    success:
      "Thank you very much for your prayer request. We will uphold you in our daily prayers. May Almighty God always be with you and bless you more. Amen.",
    another: "Submit Another Prayer Request",
    sendError: "Unable to submit your prayer request. Please try again.",
  },

  hi: {
    eyebrow: "हम आपके साथ प्रार्थना करने के लिए यहाँ हैं",
    heading: "प्रार्थना अनुरोध फॉर्म",
    intro:
      "कृपया अपना प्रार्थना अनुरोध भेजने के लिए यह फॉर्म भरें और जमा करें। हम आपके लिए प्रार्थना करेंगे।",
    fullName: "पूरा नाम",
    fullNamePlaceholder: "आपका पूरा नाम",
    fatherName: "पिता का नाम",
    fatherNamePlaceholder: "आपके पिता का नाम",
    spouseName: "पति/पत्नी का नाम",
    spouseNamePlaceholder: "अगर आप विवाहित हैं",
    age: "आयु",
    agePlaceholder: "अपनी आयु दर्ज करें",
    occupation: "पेशा/वृत्ति",
    occupationPlaceholder: "आपका पेशा/वृत्ति",
    stateCountry: "राज्य एवं देश का नाम",
    stateCountryPlaceholder: "आपका राज्य एवं देश का नाम",
    address: "स्थायी पता",
    addressPlaceholder: "आपका स्थायी पता",
    mobile: "मोबाइल नंबर",
    mobilePlaceholder: "आपका मोबाइल नंबर",
    email: "ईमेल",
    emailPlaceholder: "आपका ईमेल (वैकल्पिक)",
    prayerRequest: "प्रार्थना अनुरोध",
    prayerRequestPlaceholder: "आपकी प्रार्थना का संक्षिप्त अनुरोध",
    required: "यह जानकारी आवश्यक है।",
    invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
    invalidMobile: "कृपया सही मोबाइल नंबर दर्ज करें (7 से 15 अंक)।",
    invalidAge: "कृपया सही आयु दर्ज करें।",
    submit: "प्रार्थना अनुरोध जमा करें",
    sending: "जमा किया जा रहा है...",
    success:
      "आपके प्रार्थना अनुरोध के लिए बहुत-बहुत धन्यवाद। हम प्रतिदिन आपके लिए प्रार्थना करेंगे। सर्वशक्तिमान ईश्वर हमेशा आपके साथ रहें और आपको और अधिक आशीषें दें। आमीन।",
    another: "एक और प्रार्थना अनुरोध भेजें",
    sendError: "आपका प्रार्थना अनुरोध जमा नहीं हो सका। कृपया पुनः प्रयास करें।",
  },
};

function PrayerRequest() {
  const [language, setLanguage] = useState("en");
  const [formData, setFormData] = useState(initialForm);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const t = translations[language];

  const errors = useMemo(() => {
    const next = {};

    const requiredFields = [
      "fullName",
      "fatherName",
      "age",
      "occupation",
      "stateCountry",
      "address",
      "mobile",
      "prayerRequest",
    ];

    requiredFields.forEach((field) => {
      if (!String(formData[field] || "").trim()) {
        next[field] = t.required;
      }
    });

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      next.email = t.invalidEmail;
    }

    if (formData.mobile.trim()) {
      const digits = formData.mobile.replace(/\D/g, "");

      if (digits.length < 7 || digits.length > 15) {
        next.mobile = t.invalidMobile;
      }
    }

    if (formData.age.trim()) {
      const age = Number(formData.age);

      if (!Number.isInteger(age) || age < 1 || age > 120) {
        next.age = t.invalidAge;
      }
    }

    return next;
  }, [formData, t]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowErrors(true);

    if (Object.keys(errors).length > 0) {
      const firstInvalid = document.querySelector(
        ".prayer-field-error"
      );

      firstInvalid?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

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
          formType: "prayer",
          language,
          ...formData,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || t.sendError);
      }

      setFormData({ ...initialForm });
      setShowErrors(false);
      setSuccessMessage(t.success);
    } catch (error) {
      console.error("Prayer request email error:", error);
      setSubmitError(t.sendError);
    } finally {
      setIsSending(false);
    }
  };

  const fieldError = (name) =>
    showErrors && errors[name] ? (
      <small className="prayer-field-error" role="alert">
        {errors[name]}
      </small>
    ) : null;

  return (
    <>
      <SEO
        title="Prayer Request"
        description="Submit your prayer request to GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA."
        path="/prayer-request"
      />

      <main className="prayer-request-page">
        <section className="prayer-request-section">
          <div className="container">

            {/* Desktop: Left Introduction + Right Form */}
            <div className="prayer-request-layout">

              {/* LEFT SIDE HERO CONTENT */}
              <aside className="prayer-request-info">
                <div className="prayer-info-content">

                  <span className="prayer-request-eyebrow">
                    ONLINE PRAYER TOWER INDIA
                  </span>

                  <div className="prayer-info-icon">
                    <HeartHandshake size={36} />
                  </div>

                  <h1>
                    {language === "hi"
                      ? "प्रार्थना अनुरोध फॉर्म"
                      : "Prayer Request Form"}
                  </h1>

                  <p className="prayer-info-intro">
                    {t.intro}
                  </p>

                  <div className="prayer-info-divider"></div>

                  <h3>
                    WE ARE HERE TO PRAY WITH YOU
                  </h3>

                  <p>
                    Kindly fill out this prayer request form to receive
                    our 24/7 Online Prayer Support for Divine Healing,
                    Baby Blessing, Deliverance from Witchcraft and
                    Black Magic, Divine Comfort, Spiritual Counselling
                    and Guidance, the Message of Salvation and Eternal
                    Hope during difficult circumstances, the Anointing
                    of the Holy Spirit, Miracles, and All Kinds of
                    Heavenly Blessings from the Almighty GOD.
                  </p>

                  <div className="prayer-info-bottom">
                    <HandHeart size={23} />
                    <span>
                      Serving God by Serving His People.
                    </span>
                  </div>

                </div>
              </aside>

              {/* RIGHT SIDE FORM CARD */}
              <div className="prayer-form-card">

                {/* MOBILE INTRODUCTION */}
                <div className="prayer-mobile-intro">
                  <p>PRAYER REQUEST FORM</p>

                  <p>
                    KINDLY FILL OUT THIS PRAYER REQUEST FORM to receive
                    our 24/7 Online Prayer Support for Divine Healing,
                    Baby Blessing, Deliverance from Witchcraft and
                    Black Magic, Divine Comfort, Spiritual Counselling
                    and Guidance, the Message of Salvation and Eternal
                    Hope during difficult circumstances, the Anointing
                    of the Holy Spirit, Miracles, and All Kinds of
                    Heavenly Blessings from the Almighty GOD.
                  </p>

                  <h2>KINDLY FILL THIS PRAYER REQUEST FORM</h2>
                </div>

                {/* FORM HEADING */}
                <div className="prayer-form-heading">
                  <div className="prayer-form-icon">
                    <HeartHandshake size={25} />
                  </div>

                  <div>
                    <span>{t.eyebrow}</span>
                    <h2>{t.heading}</h2>
                  </div>
                </div>

                {/* LANGUAGE SELECTOR */}
                <div
                  className="prayer-language-selector"
                  role="group"
                  aria-label="Choose form language"
                >
                  <button
                    type="button"
                    className={`prayer-language-option ${
                      language === "en" ? "active" : ""
                    }`}
                    onClick={() => setLanguage("en")}
                  >
                    <Globe size={19} />

                    <span>
                      <strong>English</strong>
                      <small>Prayer Request Form</small>
                    </span>

                    {language === "en" && (
                      <CheckCircle2 size={19} />
                    )}
                  </button>

                  <button
                    type="button"
                    className={`prayer-language-option ${
                      language === "hi" ? "active" : ""
                    }`}
                    onClick={() => setLanguage("hi")}
                  >
                    <Globe size={19} />

                    <span>
                      <strong>हिंदी</strong>
                      <small>प्रार्थना अनुरोध फॉर्म</small>
                    </span>

                    {language === "hi" && (
                      <CheckCircle2 size={19} />
                    )}
                  </button>
                </div>

                <p className="prayer-form-intro">
                  {t.intro}
                </p>

                {/* PRAYER REQUEST FORM */}
                <form onSubmit={handleSubmit} noValidate>

                  <div className="prayer-form-grid">

                    <div className="prayer-field">
                      <label htmlFor="fullName">
                        {t.fullName} *
                      </label>

                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder={t.fullNamePlaceholder}
                        value={formData.fullName}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.fullName
                        )}
                      />

                      {fieldError("fullName")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="fatherName">
                        {t.fatherName} *
                      </label>

                      <input
                        id="fatherName"
                        name="fatherName"
                        type="text"
                        placeholder={t.fatherNamePlaceholder}
                        value={formData.fatherName}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.fatherName
                        )}
                      />

                      {fieldError("fatherName")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="spouseName">
                        {t.spouseName}
                      </label>

                      <input
                        id="spouseName"
                        name="spouseName"
                        type="text"
                        placeholder={t.spouseNamePlaceholder}
                        value={formData.spouseName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="age">
                        {t.age} *
                      </label>

                      <input
                        id="age"
                        name="age"
                        type="number"
                        min="1"
                        max="120"
                        inputMode="numeric"
                        placeholder={t.agePlaceholder}
                        value={formData.age}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.age
                        )}
                      />

                      {fieldError("age")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="occupation">
                        {t.occupation} *
                      </label>

                      <input
                        id="occupation"
                        name="occupation"
                        type="text"
                        placeholder={t.occupationPlaceholder}
                        value={formData.occupation}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.occupation
                        )}
                      />

                      {fieldError("occupation")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="stateCountry">
                        {t.stateCountry} *
                      </label>

                      <input
                        id="stateCountry"
                        name="stateCountry"
                        type="text"
                        placeholder={t.stateCountryPlaceholder}
                        value={formData.stateCountry}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.stateCountry
                        )}
                      />

                      {fieldError("stateCountry")}
                    </div>

                    <div className="prayer-field prayer-field-full">
                      <label htmlFor="address">
                        {t.address} *
                      </label>

                      <textarea
                        id="address"
                        name="address"
                        rows="3"
                        placeholder={t.addressPlaceholder}
                        value={formData.address}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.address
                        )}
                      />

                      {fieldError("address")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="mobile">
                        {t.mobile} *
                      </label>

                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        placeholder={t.mobilePlaceholder}
                        value={formData.mobile}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.mobile
                        )}
                      />

                      {fieldError("mobile")}
                    </div>

                    <div className="prayer-field">
                      <label htmlFor="email">
                        {t.email}
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={t.emailPlaceholder}
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.email
                        )}
                      />

                      {fieldError("email")}
                    </div>

                    <div className="prayer-field prayer-field-full">
                      <label htmlFor="prayerRequest">
                        {t.prayerRequest} *
                      </label>

                      <textarea
                        id="prayerRequest"
                        name="prayerRequest"
                        rows="5"
                        placeholder={t.prayerRequestPlaceholder}
                        value={formData.prayerRequest}
                        onChange={handleChange}
                        aria-invalid={Boolean(
                          showErrors && errors.prayerRequest
                        )}
                      />

                      {fieldError("prayerRequest")}
                    </div>

                  </div>

                  {submitError && (
                    <p
                      className="prayer-submit-error"
                      role="alert"
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="prayer-submit-btn"
                    disabled={isSending}
                  >
                    {isSending ? t.sending : t.submit}

                    {!isSending && <Send size={17} />}
                  </button>

                  {successMessage && (
                    <p
                      className="prayer-acknowledgement"
                      role="status"
                    >
                      {successMessage}
                    </p>
                  )}

                </form>
              </div>
            </div>

            {/* MINISTRY SUPPORT SECTION - BELOW BOTH COLUMNS */}
            <section className="prayer-support-section">

              <div className="prayer-support-intro">

                <div className="prayer-support-heading">
                  <div className="prayer-support-icon">
                    <HandHeart size={27} />
                  </div>

                  <div>
                    <span>
                      YOUR SUPPORT MAKES A DIFFERENCE
                    </span>

                    <h2>
                      SUPPORT GOD'S FAMILY MINISTRY
                    </h2>
                  </div>
                </div>

                <p>
                  We humbly request your generous prayers and financial
                  support for GOD'S FAMILY MINISTRY. Your cheerful donations
                  help us spread the Gospel of Jesus Christ, win souls,
                  support poor and needy families, care for orphans, widows,
                  blind, disabled and destitute people, and extend God's love
                  and compassion to the suffering. Every contribution, however
                  small, makes a meaningful difference. Become a blessing to
                  someone in need. May God abundantly bless you and your
                  family.
                </p>

                <strong>
                  Thank you for your love, prayers and generous support!
                </strong>
              </div>

              {/* BANK AND MONEY TRANSFER CARDS */}
              <div className="prayer-bank-grid">

                {/* BANK ACCOUNT 1 */}
                <div className="prayer-bank-card">
                  <div className="prayer-bank-heading">
                    <Landmark size={21} />
                    <h3>Bank Detail for Direct Transaction</h3>
                  </div>

                  <div className="prayer-bank-person">
                    <h4>Pranaya Ranjan Pani P</h4>

                    <p>
                      <b>SBI A/C No.:</b> 33321029851
                    </p>

                    <p>
                      <b>IFSC:</b> SBIN0013074
                    </p>

                    <p>
                      <b>SWIFT Code:</b> SBININBB473
                    </p>

                    <p>
                      <b>Branch Code:</b> 13074
                    </p>

                    <p>
                      <b>MICR:</b> 632002100
                    </p>

                    <p>
                      <b>CIF No:</b> 86955694425
                    </p>

                    <p>
                      <b>Branch Name:</b> Katpadi Branch Vellore,
                      Tamilnadu State, India.
                    </p>

                    <p>
                      <b>Mobile No.:</b> +918754054789
                    </p>
                  </div>
                </div>

                {/* BANK ACCOUNT 2 */}
                <div className="prayer-bank-card">
                  <div className="prayer-bank-heading">
                    <Landmark size={21} />
                    <h3>Bank Detail for Direct Transaction</h3>
                  </div>

                  <div className="prayer-bank-person">
                    <h4>CHRISTADASI PANI</h4>

                    <p>
                      <b>SBI A/C No.:</b> 20270942294
                    </p>

                    <p>
                      <b>IFSC:</b> SBIN0013074
                    </p>

                    <p>
                      <b>SWIFT Code:</b> SBININBB473
                    </p>

                    <p>
                      <b>Branch Code:</b> 13074
                    </p>

                    <p>
                      <b>MICR:</b> 632002100
                    </p>

                    <p>
                      <b>CIF No:</b> 86955694425
                    </p>

                    <p>
                      <b>Branch Name:</b> Katpadi Branch Vellore,
                      Tamilnadu State, India.
                    </p>

                    <p>
                      <b>Mobile No.:</b> +919677486631
                    </p>
                  </div>
                </div>

                {/* WESTERN UNION 1 */}
                <div className="prayer-bank-card">
                  <div className="prayer-bank-heading">
                    <MapPin size={21} />
                    <h3>
                      Western Union Money and Money Graham Details
                    </h3>
                  </div>

                  <div className="prayer-bank-person">
                    <h4>Pranaya Ranjan Pani</h4>

                    <p>No. 18, 3rd Main Road Bharathinagar</p>
                    <p>3rd Cross, Dharapadavedu, Katpadi,</p>
                    <p>Vellore-632007, Tamilnadu State, India.</p>

                    <p>
                      <b>Mobile No.:</b> +918754054789
                    </p>
                  </div>
                </div>

                {/* WESTERN UNION 2 */}
                <div className="prayer-bank-card">
                  <div className="prayer-bank-heading">
                    <MapPin size={21} />
                    <h3>
                      Western Union Money and Money Graham Details
                    </h3>
                  </div>

                  <div className="prayer-bank-person">
                    <h4>CHRISTADASI PANI</h4>

                    <p>W/O - Pranaya Ranjan Pani</p>
                    <p>No. 18, 3rd Main Road Bharathinagar</p>
                    <p>3rd Cross, Dharapadavedu, Katpadi,</p>
                    <p>Vellore-632007, Tamilnadu State, India.</p>

                    <p>
                      <b>Mobile No.:</b> +919677486631
                    </p>
                  </div>
                </div>

              </div>

              {/* URGENT PRAYER CONTACT */}
              <div className="prayer-contact-note">
                <Phone size={21} />

                <p>
                  If your prayer request is very urgent, then you can
                  call us over the phone.
                </p>
              </div>

            </section>
          </div>
        </section>
      </main>
    </>
  );
}

export default PrayerRequest;

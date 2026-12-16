import { useState } from "react";
import {
  UserRound,
  Landmark,
  Globe,
  Smartphone,
  CheckCircle2,
} from "lucide-react";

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

const hindiOptions = {
  "Monthly 300/- Rupees": "मासिक 300/- रुपये",
  "Monthly 500/- Rupees": "मासिक 500/- रुपये",
  "Monthly 1,000/- Rupees": "मासिक 1,000/- रुपये",
  "Quarterly 1,500/- Rupees": "त्रैमासिक 1,500/- रुपये",
  "Quarterly 3,000/- Rupees": "त्रैमासिक 3,000/- रुपये",
  "Yearly 6,000/- Rupees": "वार्षिक 6,000/- रुपये",
  "Yearly 12,000/- Rupees": "वार्षिक 12,000/- रुपये",
  "Prayer Tower Building 10,000/- Rs.": "प्रार्थना टावर निर्माण 10,000/- रुपये",
  "Church Building 10,000/- Rs.": "चर्च निर्माण 10,000/- रुपये",
  "Missionary Support 5000/- Rs.": "मिशनरी सहायता 5,000/- रुपये",
  "Gospel Preaching 3,000/- Rupees": "सुसमाचार प्रचार 3,000/- रुपये",
  "Support Poor Children 5000/- Rs.": "गरीब बच्चों की सहायता 5,000/- रुपये",
  "Baby Blessing (Gift of Child) Monthly $50":
    "शिशु आशीर्वाद (बच्चे का उपहार) मासिक $50",
  "Children Blessing - Monthly $50": "बच्चों के लिए आशीर्वाद - मासिक $50",
  "Family Blessing - Monthly $100": "परिवार के लिए आशीर्वाद - मासिक $100",
  "General Donation - Monthly $50": "सामान्य दान - मासिक $50",
  "General Donation - Quarterly $150": "सामान्य दान - त्रैमासिक $150",
  "General Donation - Yearly $600": "सामान्य दान - वार्षिक $600",
  "Thanks Giving Offering - $100": "धन्यवाद भेंट - $100",
  "Prayer Tower Building - $500": "प्रार्थना टावर निर्माण - $500",
  "Church Building - $500": "चर्च निर्माण - $500",
  "Missionary Support Monthly - $100": "मिशनरी सहायता मासिक - $100",
  "Gospel Preaching Monthly - $100": "सुसमाचार प्रचार मासिक - $100",
  "Support Orphan Children Monthly - $100":
    "अनाथ बच्चों की सहायता मासिक - $100",
  "Support Disabled Children Monthly - $100":
    "दिव्यांग बच्चों की सहायता मासिक - $100",
  "Support Lepers Family Monthly - $100":
    "कुष्ठ रोग से प्रभावित परिवारों की सहायता मासिक - $100",
};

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
    indian: "Indian Residency (INR)",
    international: "International Residency (USD)",
    heading: "Membership Form",
    indianSubheading: "MEMBERSHIP FORM ENGLISH INR (Indian Residency)",
    internationalSubheading: "MEMBERSHIP FORM USD (International Residency)",
    personal: "Personal Information",
    fullName: "Full Name",
    fatherName: "Father Name",
    spouseName: "Spouse Name",
    age: "Age",
    occupation: "Occupation",
    state: "State & Country Name",
    country: "Country Name",
    address: "Permanent Address",
    mobile: "Mobile Number",
    email: "Email ID",
    optional: "(Optional)",
    prayer: "Prayer Request",
    fullNamePlaceholder: "Write Your Full Name",
    fatherPlaceholder: "Write Your Father Name",
    spousePlaceholder: "Write Your Spouse Name",
    agePlaceholder: "Enter Your Age",
    occupationPlaceholder: "Enter Your Occupation",
    statePlaceholder: "State, India",
    countryPlaceholder: "Enter Your Country",
    addressPlaceholder: "Write Your Permanent Address",
    mobilePlaceholder: "Enter Mobile Number",
    emailPlaceholder: "Enter Email Address",
    prayerPlaceholder: "Write Your Prayer Request",
    optionsHeading: "Membership Subscription / Donation",
    optionsDescription: "Select one or more options from the list below.",
    selected: "selected",
    payment: "Payment Information",
    indianPayment: "You may send your donation through GPay/Phone/Paytm No.",
    internationalPayment:
      "You may send your contribution through an international bank transfer.",
    upi: "UPI / Mobile Payment",
    bankTitle: "Bank Detail for Direct Transaction",
    accountHolder: "Account Holder",
    bank: "Bank",
    accountNumber: "Account Number",
    ifsc: "IFSC",
    swift: "SWIFT Code",
    branchCode: "Branch Code",
    micr: "MICR",
    branch: "Branch",
    westernUnion: "Western Union / MoneyGram Recipient Details",
    name: "Name",
    submit: "Submit Membership Form",
    sending: "Submitting...",
    selectOption:
      "Please select at least one Membership Subscription/Donation option.",
    fullNameError: "Please enter your full name.",
    fatherNameError: "Please enter your father's name.",
    nameLength: "Name must contain at least 2 characters.",
    occupationError: "Please enter your occupation.",
    stateError: "Please enter your state or country.",
    addressError: "Please enter your permanent address.",
    prayerError: "Please enter your prayer request.",
    invalidMobile: "Please enter a valid mobile number.",
    invalidAge: "Please enter a valid age between 1 and 120.",
    invalidEmail: "Please enter a valid email address.",
    emailRequired: "Email is required for international members.",
    failed: "Unable to submit your membership form. Please try again.",
  },
  hi: {
    indian: "भारतीय निवासी (INR)",
    international: "अंतरराष्ट्रीय निवासी (USD)",
    heading: "सदस्यता फॉर्म",
    indianSubheading: "सदस्यता फॉर्म (भारतीय निवासी)",
    internationalSubheading: "सदस्यता फॉर्म (अंतरराष्ट्रीय निवासी)",
    personal: "व्यक्तिगत जानकारी",
    fullName: "पूरा नाम",
    fatherName: "पिता का नाम",
    spouseName: "जीवनसाथी का नाम",
    age: "आयु",
    occupation: "व्यवसाय",
    state: "राज्य और देश का नाम",
    country: "देश का नाम",
    address: "स्थायी पता",
    mobile: "मोबाइल नंबर",
    email: "ईमेल आईडी",
    optional: "(वैकल्पिक)",
    prayer: "प्रार्थना अनुरोध",
    fullNamePlaceholder: "अपना पूरा नाम लिखें",
    fatherPlaceholder: "पिता का नाम लिखें",
    spousePlaceholder: "जीवनसाथी का नाम लिखें",
    agePlaceholder: "अपनी आयु दर्ज करें",
    occupationPlaceholder: "अपना व्यवसाय दर्ज करें",
    statePlaceholder: "राज्य, भारत",
    countryPlaceholder: "अपना देश दर्ज करें",
    addressPlaceholder: "अपना स्थायी पता लिखें",
    mobilePlaceholder: "मोबाइल नंबर दर्ज करें",
    emailPlaceholder: "ईमेल पता दर्ज करें",
    prayerPlaceholder: "अपना प्रार्थना अनुरोध लिखें",
    optionsHeading: "सदस्यता / दान",
    optionsDescription: "नीचे दी गई सूची में से एक या अधिक विकल्प चुनें।",
    selected: "चयनित",
    payment: "भुगतान की जानकारी",
    indianPayment:
      "आप GPay / PhonePe / Paytm के माध्यम से अपना दान भेज सकते हैं।",
    internationalPayment:
      "आप अंतरराष्ट्रीय बैंक ट्रांसफर के माध्यम से अपना योगदान भेज सकते हैं।",
    upi: "UPI / मोबाइल भुगतान",
    bankTitle: "सीधे लेन-देन के लिए बैंक विवरण",
    accountHolder: "खाताधारक",
    bank: "बैंक",
    accountNumber: "खाता संख्या",
    ifsc: "IFSC",
    swift: "SWIFT कोड",
    branchCode: "शाखा कोड",
    micr: "MICR",
    branch: "शाखा",
    westernUnion: "Western Union / MoneyGram प्राप्तकर्ता विवरण",
    name: "नाम",
    submit: "सदस्यता फॉर्म जमा करें",
    sending: "जमा किया जा रहा है...",
    selectOption: "कृपया कम से कम एक सदस्यता / दान विकल्प चुनें।",
    fullNameError: "कृपया अपना पूरा नाम दर्ज करें।",
    fatherNameError: "कृपया अपने पिता का नाम दर्ज करें।",
    nameLength: "नाम कम से कम 2 अक्षरों का होना चाहिए।",
    occupationError: "कृपया अपना व्यवसाय दर्ज करें।",
    stateError: "कृपया अपना राज्य या देश दर्ज करें।",
    addressError: "कृपया अपना स्थायी पता दर्ज करें।",
    prayerError: "कृपया अपनी प्रार्थना का अनुरोध दर्ज करें।",
    invalidMobile: "कृपया सही मोबाइल नंबर दर्ज करें।",
    invalidAge: "कृपया 1 से 120 के बीच सही आयु दर्ज करें।",
    invalidEmail: "कृपया सही ईमेल पता दर्ज करें।",
    emailRequired: "अंतरराष्ट्रीय सदस्यों के लिए ईमेल आवश्यक है।",
    failed: "आपका सदस्यता फॉर्म जमा नहीं हो सका। कृपया पुनः प्रयास करें।",
  },
};

function BankDetails({ name, account, mobile, address, t }) {
  return (
    <div className="membership-bank-card">
      <div className="membership-bank-heading">
        <Landmark size={22} />
        <h3>{t.bankTitle}</h3>
      </div>

      <div className="membership-bank-content">
        <p>
          <strong>{t.accountHolder}:</strong> {name}
        </p>
        <p>
          <strong>{t.bank}:</strong> State Bank of India (SBI)
        </p>
        <p>
          <strong>{t.accountNumber}:</strong> {account}
        </p>
        <p>
          <strong>{t.ifsc}:</strong> SBIN0013074
        </p>
        <p>
          <strong>{t.swift}:</strong> SBININBB473
        </p>
        <p>
          <strong>{t.branchCode}:</strong> 13074
        </p>
        <p>
          <strong>{t.micr}:</strong> 632002100
        </p>
        <p>
          <strong>{t.branch}:</strong> Katpadi Branch, Vellore, Tamilnadu State,
          India
        </p>
        <p>
          <strong>{t.mobile}:</strong> {mobile}
        </p>
      </div>

      <div className="membership-transfer-address">
        <h4>{t.westernUnion}</h4>
        <p>
          <strong>{t.name}:</strong> {name}
        </p>
        {address && <p>{address}</p>}
        <p>
          <strong>{t.mobile}:</strong> {mobile}
        </p>
      </div>
    </div>
  );
}

export default function MembershipForm({ onSubmitSuccess }) {
  const [language, setLanguage] = useState("en");
  const [countryType, setCountryType] = useState("indian");
  const [formData, setFormData] = useState(initialForm);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const t = translations[language];
  const isIndian = countryType === "indian";
  const options = isIndian ? indianOptions : internationalOptions;

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t.fullNameError;
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = t.nameLength;
    }

    if (!formData.fatherName.trim()) {
      newErrors.fatherName = t.fatherNameError;
    } else if (formData.fatherName.trim().length < 2) {
      newErrors.fatherName = t.nameLength;
    }

    const age = Number(formData.age);

    if (
      !formData.age.trim() ||
      !Number.isInteger(age) ||
      age < 1 ||
      age > 120
    ) {
      newErrors.age = t.invalidAge;
    }

    if (!formData.occupation.trim()) {
      newErrors.occupation = t.occupationError;
    }

    if (!formData.stateCountry.trim()) {
      newErrors.stateCountry = t.stateError;
    }

    if (!formData.address.trim()) {
      newErrors.address = t.addressError;
    }

    const mobileDigits = formData.mobile.replace(/\D/g, "");

    if (
      !/^[0-9+\s().-]+$/.test(formData.mobile) ||
      mobileDigits.length < 7 ||
      mobileDigits.length > 20
    ) {
      newErrors.mobile = t.invalidMobile;
    }

    if (!isIndian && !formData.email.trim()) {
      newErrors.email = t.emailRequired;
    } else if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = t.invalidEmail;
    }

    if (!formData.prayerRequest.trim()) {
      newErrors.prayerRequest = t.prayerError;
    }

    if (selectedOptions.length === 0) {
      newErrors.selectedOptions = t.selectOption;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCountryChange = (type) => {
    setCountryType(type);
    setFormData(initialForm);
    setSelectedOptions([]);
    setErrors({});
    setSubmitError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitError("");
  };

  const handleOptionChange = (option) => {
    setSelectedOptions((previous) =>
      previous.includes(option)
        ? previous.filter((item) => item !== option)
        : [...previous, option],
    );

    setErrors((previous) => ({
      ...previous,
      selectedOptions: "",
    }));

    setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    if (!validateForm()) {
      return;
    }

    const submissionData = {
      formType: "membership",
      residency: countryType,
      language,
      ...formData,
      selectedOptions,
    };

    try {
      setIsSubmitting(true);

      const response = await fetch("/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || t.failed);
      }

      // Clear the form after successful submission
      setFormData({ ...initialForm });
      setSelectedOptions([]);
      setErrors({});
      setSubmitError("");

      // Show acknowledgement
      setSuccessMessage(
        "Thank you very much for your Subscription/Donation and prayer request. May the Almighty GOD be with you always and bless you more. Amen",
      );

      onSubmitSuccess?.();
    } catch (error) {
      console.error("Membership submission error:", error);
      setSubmitError(t.failed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (field) => (errors[field] ? "membership-invalid" : "");

  return (
    <form className="membership-form" onSubmit={handleSubmit} noValidate>
      {/* Language selector */}
      <div
        className="prayer-language-selector"
        role="group"
        aria-label="Choose form language"
      >
        <button
          type="button"
          className={`prayer-language-option ${language === "en" ? "active" : ""}`}
          onClick={() => {
            setLanguage("en");
            setErrors({});
            setSubmitError("");
          }}
        >
          <Globe size={19} />
          <span>
            <strong>English</strong>
            <small>Membership Form</small>
          </span>
          {language === "en" && <CheckCircle2 size={19} />}
        </button>

        <button
          type="button"
          className={`prayer-language-option ${language === "hi" ? "active" : ""}`}
          onClick={() => {
            setLanguage("hi");
            setErrors({});
            setSubmitError("");
          }}
        >
          <Globe size={19} />
          <span>
            <strong>हिंदी</strong>
            <small>सदस्यता फॉर्म</small>
          </span>
          {language === "hi" && <CheckCircle2 size={19} />}
        </button>
      </div>

      {/* Residency selector */}
      <div className="membership-country-selector">
        <button
          type="button"
          className={`membership-country-option ${isIndian ? "active" : ""}`}
          onClick={() => handleCountryChange("indian")}
        >
          <Smartphone size={19} />
          {t.indian}
        </button>

        <button
          type="button"
          className={`membership-country-option ${!isIndian ? "active" : ""}`}
          onClick={() => handleCountryChange("international")}
        >
          <Globe size={19} />
          {t.international}
        </button>
      </div>

      <div className="membership-form-heading">
        <UserRound size={25} />
        <div>
          <h2>{t.heading}</h2>
          <p>{isIndian ? t.indianSubheading : t.internationalSubheading}</p>
        </div>
      </div>

      {/* Personal information */}
      <section className="membership-form-section">
        <h3>{t.personal}</h3>

        <div className="membership-fields-grid">
          <div className="membership-field">
            <label htmlFor="fullName">{t.fullName} *</label>
            <input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder={t.fullNamePlaceholder}
              className={fieldClass("fullName")}
            />
            {errors.fullName && (
              <small className="membership-error">{errors.fullName}</small>
            )}
          </div>

          <div className="membership-field">
            <label htmlFor="fatherName">{t.fatherName} *</label>
            <input
              id="fatherName"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              placeholder={t.fatherPlaceholder}
              className={fieldClass("fatherName")}
            />
            {errors.fatherName && (
              <small className="membership-error">{errors.fatherName}</small>
            )}
          </div>

          <div className="membership-field">
            <label htmlFor="spouseName">{t.spouseName}</label>
            <input
              id="spouseName"
              name="spouseName"
              value={formData.spouseName}
              onChange={handleChange}
              placeholder={t.spousePlaceholder}
            />
          </div>

          <div className="membership-field">
            <label htmlFor="age">{t.age} *</label>
            <input
              id="age"
              name="age"
              type="number"
              min="1"
              max="120"
              step="1"
              value={formData.age}
              onChange={handleChange}
              placeholder={t.agePlaceholder}
              className={fieldClass("age")}
            />
            {errors.age && (
              <small className="membership-error">{errors.age}</small>
            )}
          </div>

          <div className="membership-field">
            <label htmlFor="occupation">{t.occupation} *</label>
            <input
              id="occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              placeholder={t.occupationPlaceholder}
              className={fieldClass("occupation")}
            />
            {errors.occupation && (
              <small className="membership-error">{errors.occupation}</small>
            )}
          </div>

          <div className="membership-field">
            <label htmlFor="stateCountry">
              {isIndian ? t.state : t.country} *
            </label>
            <input
              id="stateCountry"
              name="stateCountry"
              value={formData.stateCountry}
              onChange={handleChange}
              placeholder={isIndian ? t.statePlaceholder : t.countryPlaceholder}
              className={fieldClass("stateCountry")}
            />
            {errors.stateCountry && (
              <small className="membership-error">{errors.stateCountry}</small>
            )}
          </div>

          <div className="membership-field membership-field-full">
            <label htmlFor="address">{t.address} *</label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              placeholder={t.addressPlaceholder}
              className={fieldClass("address")}
            />
            {errors.address && (
              <small className="membership-error">{errors.address}</small>
            )}
          </div>

          <div className="membership-field">
            <label htmlFor="mobile">{t.mobile} *</label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              placeholder={t.mobilePlaceholder}
              className={fieldClass("mobile")}
            />
            {errors.mobile && (
              <small className="membership-error">{errors.mobile}</small>
            )}
          </div>

          <div className="membership-field">
            <label htmlFor="email">
              {t.email} {isIndian ? t.optional : "*"}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t.emailPlaceholder}
              className={fieldClass("email")}
            />
            {errors.email && (
              <small className="membership-error">{errors.email}</small>
            )}
          </div>

          <div className="membership-field membership-field-full">
            <label htmlFor="prayerRequest">{t.prayer} *</label>
            <textarea
              id="prayerRequest"
              name="prayerRequest"
              rows="4"
              value={formData.prayerRequest}
              onChange={handleChange}
              placeholder={t.prayerPlaceholder}
              className={fieldClass("prayerRequest")}
            />
            {errors.prayerRequest && (
              <small className="membership-error">{errors.prayerRequest}</small>
            )}
          </div>
        </div>
      </section>

      {/* Membership options */}
      <section className="membership-form-section">
        <div className="membership-options-heading">
          <div>
            <h3>{t.optionsHeading} * </h3>
            <p>{t.optionsDescription}</p>
          </div>

          <span className="membership-selected-count">
            {selectedOptions.length} {t.selected}
          </span>
        </div>

        <div className="membership-options-grid">
          {options.map((option) => (
            <label className="membership-option" key={option}>
              <input
                type="checkbox"
                checked={selectedOptions.includes(option)}
                onChange={() => handleOptionChange(option)}
              />
              <span>
                {language === "hi" ? hindiOptions[option] || option : option}
              </span>
            </label>
          ))}
        </div>

        {errors.selectedOptions && (
          <small className="membership-error">{errors.selectedOptions}</small>
        )}
      </section>

     

      {/* Payment information */}
      <section className="membership-payment-section">
        <div className="membership-payment-banner">
          <Landmark size={24} />
          <div>
            <h3>{t.payment}</h3>
            <p>{isIndian ? t.indianPayment : t.internationalPayment}</p>
          </div>
        </div>

        {isIndian ? (
          <div className="membership-payment-details">
            <h4>{t.upi}</h4>
            <p>8754054789 / 9677486631</p>
          </div>
        ) : (
          <div className="membership-bank-grid">
            <BankDetails
              name="Use the recipient name from your supplied bank details"
              account="Enter the international transfer account number"
              mobile="Use the recipient mobile number from your supplied details"
              address="Use the recipient address from your supplied details"
              t={t}
            />
          </div>
        )}
      </section>

      {submitError && (
        <p className="membership-submit-error" role="alert">
          {submitError}
        </p>
      )}

      <div className="membership-submit-area">
        <button
          type="submit"
          className="membership-submit-button"
          disabled={isSubmitting}
        >
          <CheckCircle2 size={19} />
          {isSubmitting ? t.sending : t.submit}
        </button>
      </div>
      {successMessage && (
        <p className="membership-acknowledgement" role="status">
          {successMessage}
        </p>
      )}

      
    </form>
  );
}

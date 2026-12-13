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

function BankDetails({ name, account, mobile, address }) {
  return (
    <div className="membership-bank-card">
      <div className="membership-bank-heading">
        <Landmark size={22} />
        <h3>Bank Detail for Direct Transaction</h3>
      </div>

      <div className="membership-bank-content">
        <p>
          <strong>Account Holder:</strong> {name}
        </p>
        <p>
          <strong>Bank:</strong> State Bank of India (SBI)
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
          <strong>Branch:</strong> Katpadi Branch, Vellore, Tamilnadu State,
          India
        </p>
        <p>
          <strong>Mobile:</strong> {mobile}
        </p>
      </div>

      <div className="membership-transfer-address">
        <h4>Western Union / MoneyGram Recipient Details</h4>
        <p>
          <strong>Name:</strong> {name}
        </p>
        {address && <p>{address}</p>}
        <p>
          <strong>Mobile:</strong> {mobile}
        </p>
      </div>
    </div>
  );
}

export default function MembershipForm({ onSubmitSuccess }) {
  const [countryType, setCountryType] = useState("indian");
  const [formData, setFormData] = useState(initialForm);
  const [selectedOptions, setSelectedOptions] = useState([]);

  const isIndian = countryType === "indian";
  const options = isIndian ? indianOptions : internationalOptions;

  const handleCountryChange = (type) => {
    setCountryType(type);
    setFormData(initialForm);
    setSelectedOptions([]);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleOptionChange = (option) => {
    setSelectedOptions((previous) =>
      previous.includes(option)
        ? previous.filter((item) => item !== option)
        : [...previous, option],
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (selectedOptions.length === 0) {
      alert(
        "Please select at least one Membership Subscription/Donation option.",
      );
      return;
    }

    const submissionData = {
      residency: countryType,
      ...formData,
      selectedOptions,
    };

    console.log("Membership Form Submission:", submissionData);

    onSubmitSuccess?.();
  };

  return (
    <form className="membership-form" onSubmit={handleSubmit}>
      <div className="membership-country-selector">
        <button
          type="button"
          className={`membership-country-option ${isIndian ? "active" : ""}`}
          onClick={() => handleCountryChange("indian")}
        >
          <Smartphone size={19} />
          Indian Residency (INR)
        </button>

        <button
          type="button"
          className={`membership-country-option ${!isIndian ? "active" : ""}`}
          onClick={() => handleCountryChange("international")}
        >
          <Globe size={19} />
          International Residency (USD)
        </button>
      </div>

      <div className="membership-form-heading">
        <UserRound size={25} />
        <div>
          <h2>Membership Form</h2>
          <p>
            {isIndian
              ? "MEMBERSHIP FORM ENGLISH INR (Indian Residency)"
              : "MEMBERSHIP FORM USD (International Residency)"}
          </p>
        </div>
      </div>

      <section className="membership-form-section">
        <h3>Personal Information</h3>

        <div className="membership-fields-grid">
          <div className="membership-field">
            <label htmlFor="fullName">Full Name *</label>
            <input
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Write Your Full Name"
              required
            />
          </div>

          <div className="membership-field">
            <label htmlFor="fatherName">Father Name *</label>
            <input
              id="fatherName"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              placeholder="Write Your Father Name"
              required
            />
          </div>

          <div className="membership-field">
            <label htmlFor="spouseName">Spouse Name</label>
            <input
              id="spouseName"
              name="spouseName"
              value={formData.spouseName}
              onChange={handleChange}
              placeholder="Write Your Spouse Name"
            />
          </div>

          <div className="membership-field">
            <label htmlFor="age">Age *</label>
            <input
              id="age"
              name="age"
              type="number"
              min="1"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter Your Age"
              required
            />
          </div>

          <div className="membership-field">
            <label htmlFor="occupation">Occupation *</label>
            <input
              id="occupation"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              placeholder="Enter Your Occupation"
              required
            />
          </div>

          <div className="membership-field">
            <label htmlFor="stateCountry">
              {isIndian ? "State & Country Name *" : "Country Name *"}
            </label>
            <input
              id="stateCountry"
              name="stateCountry"
              value={formData.stateCountry}
              onChange={handleChange}
              placeholder={isIndian ? "State, India" : "Enter Your Country"}
              required
            />
          </div>

          <div className="membership-field membership-field-full">
            <label htmlFor="address">Permanent Address *</label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              placeholder="Write Your Permanent Address"
              required
            />
          </div>

          <div className="membership-field">
            <label htmlFor="mobile">Mobile Number *</label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              value={formData.mobile}
              onChange={handleChange}
              placeholder="Enter Mobile Number"
              required
            />
          </div>

          <div className="membership-field">
            <label htmlFor="email">
              Email ID {isIndian ? "(Optional)" : "*"}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email Address"
              required={!isIndian}
            />
          </div>

          <div className="membership-field membership-field-full">
            <label htmlFor="prayerRequest">Prayer Request *</label>
            <textarea
              id="prayerRequest"
              name="prayerRequest"
              rows="4"
              value={formData.prayerRequest}
              onChange={handleChange}
              placeholder="Write Your Prayer Request"
              required
            />
          </div>
        </div>
      </section>

      <section className="membership-form-section">
        <div className="membership-options-heading">
          <div>
            <h3>Membership Subscription / Donation</h3>
            <p>Select one or more options from the list below.</p>
          </div>
          <span className="membership-selected-count">
            {selectedOptions.length} selected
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
              <span>{option}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="membership-payment-section">
        <div className="membership-payment-banner">
          <Landmark size={24} />
          <div>
            <h3>Payment Information</h3>
            <p>
              {isIndian
                ? "You may send your donation through GPay/Phone/Paytm No."
                : "You may send your contribution through an international bank transfer."}
            </p>
          </div>
        </div>

        {isIndian ? (
          <div className="membership-payment-details">
            <h4>UPI / Mobile Payment</h4>
            <p>8754054789 / 9677486631</p>
          </div>
        ) : (
          <div className="membership-bank-grid">
            <BankDetails
              name="Use the recipient name from your supplied bank details"
              account="Enter the international transfer account number"
              mobile="Use the recipient mobile number from your supplied details"
              address="Use the recipient address from your supplied details"
            />
          </div>
        )}
      </section>

      <div className="membership-submit-area">
        <button type="submit" className="membership-submit-button">
          <CheckCircle2 size={19} />
          Submit Membership Form
        </button>
      </div>
    </form>
  );
}

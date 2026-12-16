
import { useState } from "react";
import { HeartHandshake } from "lucide-react";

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

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setErrorMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    // Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Full name must contain at least 2 characters.";
    }

    // Father Name
    if (!formData.fatherName.trim()) {
      newErrors.fatherName = "Please enter your father's name.";
    } else if (formData.fatherName.trim().length < 2) {
      newErrors.fatherName =
        "Father name must contain at least 2 characters.";
    }

    // Spouse Name (Optional)
    if (
      formData.spouseName.trim() &&
      formData.spouseName.trim().length < 2
    ) {
      newErrors.spouseName =
        "Spouse name must contain at least 2 characters.";
    }

    // Age
    if (!formData.age) {
      newErrors.age = "Please enter your age.";
    } else if (
      !Number.isInteger(Number(formData.age)) ||
      Number(formData.age) < 1 ||
      Number(formData.age) > 120
    ) {
      newErrors.age = "Please enter a valid age between 1 and 120.";
    }

    // Occupation
    if (!formData.occupation.trim()) {
      newErrors.occupation = "Please enter your occupation.";
    }

    // State & Country
    if (!formData.stateCountry.trim()) {
      newErrors.stateCountry =
        "Please enter your state and country.";
    }

    // Permanent Address
    if (!formData.address.trim()) {
      newErrors.address = "Please enter your permanent address.";
    } else if (formData.address.trim().length < 5) {
      newErrors.address = "Please enter a complete address.";
    }

    // Mobile Number
    const mobileDigits = formData.mobile.replace(/\D/g, "");

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Please enter your mobile number.";
    } else if (
      mobileDigits.length < 7 ||
      mobileDigits.length > 15
    ) {
      newErrors.mobile =
        "Please enter a valid mobile number (7–15 digits).";
    }

    // Email (Optional)
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Prayer Request
    if (!formData.prayerRequest.trim()) {
      newErrors.prayerRequest =
        "Please enter your prayer request.";
    } else if (formData.prayerRequest.trim().length < 5) {
      newErrors.prayerRequest =
        "Prayer request must contain at least 5 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/send-email.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          formType: "prayer",
          ...formData,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Unable to submit your contact form. Please try again."
        );
      }

      setSubmitted(true);
      setFormData(initialForm);
      setErrors({});
    } catch (error) {
      console.error("Contact form email error:", error);

      setErrorMessage(
        error.message ||
          "Something went wrong. Please try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderError = (field) =>
    errors[field] ? (
      <small className="contact-error-text">
        {errors[field]}
      </small>
    ) : null;

  return (
    <div className="contact-form-card">
      <div className="contact-form-heading">
        <HeartHandshake size={30} />

        <div>
          <span>ONLINE PRAYER TOWER INDIA</span>
          <h2>CONTACT FORM</h2>
        </div>
      </div>

      {submitted ? (
        <div className="contact-success" role="status">
          <h3>Thank You for Contacting Us!</h3>

          <p>
            Thank you very much for contacting us. May the Almighty
            GOD be with you always and bless you more. Amen.
            We will contact you shortly.
          </p>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
          >
            Submit Another Response
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="contact-fields-grid">

            <div className="contact-field">
              <label>Full Name *</label>
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Write Your Full Name"
                className={errors.fullName ? "input-error" : ""}
              />
              {renderError("fullName")}
            </div>

            <div className="contact-field">
              <label>Father Name *</label>
              <input
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                placeholder="Write Your Father Name"
                className={errors.fatherName ? "input-error" : ""}
              />
              {renderError("fatherName")}
            </div>

            <div className="contact-field">
              <label>Spouse Name</label>
              <input
                name="spouseName"
                value={formData.spouseName}
                onChange={handleChange}
                placeholder="Your Spouse Name (If Married)"
                className={errors.spouseName ? "input-error" : ""}
              />
              {renderError("spouseName")}
            </div>

            <div className="contact-field">
              <label>Age *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Write Your Age"
                min="1"
                max="120"
                className={errors.age ? "input-error" : ""}
              />
              {renderError("age")}
            </div>

            <div className="contact-field">
              <label>Occupation *</label>
              <input
                name="occupation"
                value={formData.occupation}
                onChange={handleChange}
                placeholder="Write Your Occupation"
                className={errors.occupation ? "input-error" : ""}
              />
              {renderError("occupation")}
            </div>

            <div className="contact-field">
              <label>State & Country Name *</label>
              <input
                name="stateCountry"
                value={formData.stateCountry}
                onChange={handleChange}
                placeholder="Write Your State & Country Name"
                className={errors.stateCountry ? "input-error" : ""}
              />
              {renderError("stateCountry")}
            </div>

            <div className="contact-field contact-field-full">
              <label>Permanent Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Write Your Permanent Address"
                rows="3"
                className={errors.address ? "input-error" : ""}
              />
              {renderError("address")}
            </div>

            <div className="contact-field">
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Write Your Mobile Number"
                className={errors.mobile ? "input-error" : ""}
              />
              {renderError("mobile")}
            </div>

            <div className="contact-field">
              <label>Email ID</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Write Your Email ID"
                className={errors.email ? "input-error" : ""}
              />
              {renderError("email")}
            </div>

            <div className="contact-field contact-field-full">
              <label>Prayer Request *</label>
              <textarea
                name="prayerRequest"
                value={formData.prayerRequest}
                onChange={handleChange}
                placeholder="Write Your Prayer Request in Brief"
                rows="5"
                className={
                  errors.prayerRequest ? "input-error" : ""
                }
              />
              {renderError("prayerRequest")}
            </div>
          </div>

          {errorMessage && (
            <div className="contact-error" role="alert">
              {errorMessage}
            </div>
          )}

          <button
            className="contact-submit-btn"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Submitting..."
              : "Submit Contact Form"}
          </button>
        </form>
      )}
    </div>
  );
}

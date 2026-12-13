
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
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(initialForm);
  };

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
        <div className="contact-success">
          <h3>Thank You for Contacting Us!</h3>
          <p>
            Thank you very much for contacting with us. May the Almighty
            GOD be with you always and bless you more. Amen We will
            contact with you in shortly.
          </p>
          <button type="button" onClick={() => setSubmitted(false)}>
            Submit Another Response
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="contact-fields-grid">
            <div className="contact-field">
              <label>Full Name *</label>
              <input name="fullName" value={formData.fullName}
                onChange={handleChange} placeholder="Write Your Full Name" required />
            </div>

            <div className="contact-field">
              <label>Father Name *</label>
              <input name="fatherName" value={formData.fatherName}
                onChange={handleChange} placeholder="Write Your Father Name" required />
            </div>

            <div className="contact-field">
              <label>Spouse Name</label>
              <input name="spouseName" value={formData.spouseName}
                onChange={handleChange} placeholder="Your Spouse Name (If Married)" />
            </div>

            <div className="contact-field">
              <label>Age *</label>
              <input type="number" name="age" value={formData.age}
                onChange={handleChange} placeholder="Write Your Age" min="1" required />
            </div>

            <div className="contact-field">
              <label>Occupation *</label>
              <input name="occupation" value={formData.occupation}
                onChange={handleChange} placeholder="Write Your Occupation" required />
            </div>

            <div className="contact-field">
              <label>State & Country Name *</label>
              <input name="stateCountry" value={formData.stateCountry}
                onChange={handleChange} placeholder="Write Your State & Country Name" required />
            </div>

            <div className="contact-field contact-field-full">
              <label>Permanent Address *</label>
              <textarea name="address" value={formData.address}
                onChange={handleChange} placeholder="Write Your Permanent Address"
                rows="3" required />
            </div>

            <div className="contact-field">
              <label>Mobile Number *</label>
              <input type="tel" name="mobile" value={formData.mobile}
                onChange={handleChange} placeholder="Write Your Mobile Number" required />
            </div>

            <div className="contact-field">
              <label>Email ID</label>
              <input type="email" name="email" value={formData.email}
                onChange={handleChange} placeholder="Write Your Email ID" />
            </div>

            <div className="contact-field contact-field-full">
              <label>Prayer Request *</label>
              <textarea name="prayerRequest" value={formData.prayerRequest}
                onChange={handleChange} placeholder="Write Your Prayer Request in Brief"
                rows="5" required />
            </div>
          </div>

          <button className="contact-submit-btn" type="submit">
            Submit Contact Form
          </button>
        </form>
      )}
    </div>
  );
}

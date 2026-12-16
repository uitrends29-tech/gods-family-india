import { useState } from "react";
import {
  HeartHandshake,
  Send,
  Phone,
  HandHeart,
  Landmark,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import "../../styles/pages/PrayerRequest.css";
import emailjs from "@emailjs/browser";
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

function PrayerRequest() {
  const [formData, setFormData] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);

    const templateParams = {
      full_name: formData.fullName,
      father_name: formData.fatherName,
      spouse_name: formData.spouseName || "Not provided",
      age: formData.age,
      occupation: formData.occupation,
      state_country: formData.stateCountry,
      address: formData.address,
      mobile: formData.mobile,
      email: formData.email || "Not provided",
      prayer_request: formData.prayerRequest,
      submitted_at: new Date().toLocaleString("en-IN"),
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      setSubmitted(true);
      setFormData(initialForm);
    } catch (error) {
      console.error("Prayer request email error:", error);

      alert("Unable to submit your prayer request. Please try again.");
    } finally {
      setIsSending(false);
    }
  };
  const handleNewRequest = () => {
    setSubmitted(false);
  };

  return (
    <>
    <SEO
        title="Prayer Request"
        description="Submit your prayer request to GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA. Receive prayer support from our ministry."
        path="/prayer-request"
      />

    <main className="prayer-request-page">
      {/* Hero Section */}
      <section className="prayer-request-hero">
        <div className="container">
          <div className="prayer-request-hero-content">
            <span className="prayer-request-eyebrow">
              ONLINE PRAYER TOWER INDIA
            </span>

            <h1>Prayer Request Form</h1>

            <p>
              Send your prayer request to ONLINE PRAYER TOWER INDIA - GOD'S
              FAMILY INDIA and be blessed. Kindly Fill This Online Prayer
              Request Form and Submit Now and Get 24/7 hours Prayer Support.
            </p>
          </div>
        </div>
      </section>

      <section className="prayer-request-section">
        <div className="container">
          <div className="prayer-request-layout">
            {/* Prayer Request Form */}
            <div className="prayer-form-card">
              {submitted ? (
                <div className="prayer-submission-success">
                  <div className="prayer-success-icon">
                    <ShieldCheck size={42} />
                  </div>

                  {/* <h2>Acknowledgement</h2> */}

                  <p>
                    Thank you very much for your prayer request. We will uphold
                    you in our daily prayer. If it is very urgent, then you can
                    call us over the phone. May the Almighty GOD be with you
                    always and bless you more. Amen.
                  </p>

                  <button
                    type="button"
                    onClick={handleNewRequest}
                    className="prayer-submit-btn"
                  >
                    Submit Another Prayer Request
                    <Send size={17} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="prayer-form-heading">
                    <div className="prayer-form-icon">
                      <HeartHandshake size={25} />
                    </div>

                    <div>
                      <span>WE ARE HERE TO PRAY WITH YOU</span>
                      <h2>PRAYER REQUEST FORM ENGLISH</h2>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="prayer-form-grid">
                      <div className="prayer-field">
                        <label htmlFor="fullName">Full Name *</label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          placeholder="Write Your Full Name"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="fatherName">Father Name *</label>
                        <input
                          id="fatherName"
                          name="fatherName"
                          type="text"
                          placeholder="Write Your Father Name"
                          value={formData.fatherName}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="spouseName">Spouse Name</label>
                        <input
                          id="spouseName"
                          name="spouseName"
                          type="text"
                          placeholder="Your Spouse Name (If Married)"
                          value={formData.spouseName}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="age">Age *</label>
                        <input
                          id="age"
                          name="age"
                          type="number"
                          min="1"
                          placeholder="Write Your Age"
                          value={formData.age}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="occupation">Occupation *</label>
                        <input
                          id="occupation"
                          name="occupation"
                          type="text"
                          placeholder="Write Your Occupation"
                          value={formData.occupation}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="stateCountry">
                          State & Country Name *
                        </label>
                        <input
                          id="stateCountry"
                          name="stateCountry"
                          type="text"
                          placeholder="Write Your State & Country Name"
                          value={formData.stateCountry}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field prayer-field-full">
                        <label htmlFor="address">Permanent Address *</label>
                        <textarea
                          id="address"
                          name="address"
                          rows="3"
                          placeholder="Write Your Permanent Address"
                          value={formData.address}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="mobile">Mobile Number *</label>
                        <input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          placeholder="Write Your Mobile Number"
                          value={formData.mobile}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="prayer-field">
                        <label htmlFor="email">Email ID</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="Write Your Email ID"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="prayer-field prayer-field-full">
                        <label htmlFor="prayerRequest">Prayer Request *</label>
                        <textarea
                          id="prayerRequest"
                          name="prayerRequest"
                          rows="5"
                          placeholder="Write Your Prayer Request in Brief"
                          value={formData.prayerRequest}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="prayer-submit-btn"
                      disabled={isSending}
                    >
                      {isSending ? "Sending..." : "Submit Prayer Request"}

                      {!isSending && <Send size={17} />}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Ministry Support Section */}
            <section className="prayer-support-section">
              <div className="prayer-support-intro">
                <div className="prayer-support-heading">
                  <div className="prayer-support-icon">
                    <HandHeart size={27} />
                  </div>

                  <div>
                    <span>YOUR SUPPORT MAKES A DIFFERENCE</span>
                    <h2>SUPPORT GOD'S FAMILY MINISTRY</h2>
                  </div>
                </div>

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
              </div>

              {/* Bank and Money Transfer Cards */}
              <div className="prayer-bank-grid">
                {/* Bank Account 1 */}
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
                      <b>Branch Name:</b> Katpadi Branch Vellore, Tamilnadu
                      State, India.
                    </p>
                    <p>
                      <b>Mobile No.:</b> +918754054789
                    </p>
                  </div>
                </div>

                {/* Bank Account 2 */}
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
                      <b>Branch Name:</b> Katpadi Branch Vellore, Tamilnadu
                      State, India.
                    </p>
                    <p>
                      <b>Mobile No.:</b> +919677486631
                    </p>
                  </div>
                </div>

                {/* Western Union 1 */}
                <div className="prayer-bank-card">
                  <div className="prayer-bank-heading">
                    <MapPin size={21} />
                    <h3>Western Union Money and Money Graham Details</h3>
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

                {/* Western Union 2 */}
                <div className="prayer-bank-card">
                  <div className="prayer-bank-heading">
                    <MapPin size={21} />
                    <h3>Western Union Money and Money Graham Details</h3>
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

              {/* Urgent Prayer Contact */}
              <div className="prayer-contact-note">
                <Phone size={21} />

                <p>
                  If your prayer request is very urgent, then you can call us
                  over the phone.
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}

export default PrayerRequest;

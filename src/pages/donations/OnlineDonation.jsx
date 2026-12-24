import {
  Smartphone,
  Globe,
  Landmark,
  Phone,
  ArrowRightLeft,
} from "lucide-react";
import "../../styles/pages/OnlineDonation.css";
import UpiQrPayment from "../../components/common/UpiQrPayment";
import onlineDonationQr from "../../assets/online-donation-upi.jpeg";
import onlineDonationQr2 from "../../assets/online-donation-upi-2.jpeg";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const paymentMethods = [
  "Internet Banking",
  "Mobile Banking",
  "NEFT",
  "RTGS",
  "IMPS",
  "UPI",
  "Other authorised electronic payment methods",
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const bankAccounts = [
  {
    name: "Pranaya Ranjan Pani P",
    account: "33321029851",
    mobile: "+918754054789",
  },
  {
    name: "CHRISTADASI PANI",
    account: "20270942294",
    mobile: "+919677486631",
  },
];

const transferDetails = [
  {
    name: "Pranaya Ranjan Pani",
    mobile: "+918754054789",
  },
  {
    name: "CHRISTADASI PANI",
    spouse: "Pranaya Ranjan Pani",
    mobile: "+919677486631",
  },
];

function BankCard({ account }) {
  return (
    <article className="od-bank-card">
      <div className="od-card-heading">
        <Landmark size={22} />
        <h3>Bank Detail for Direct Transaction</h3>
      </div>

      <div className="od-card-body">
        <p>
          <strong>Name:</strong> {account.name}
        </p>
        <p>
          <strong>SBI A/C No.:</strong> {account.account}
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
          <strong>CIF No.:</strong> 86955694425
        </p>
        <p>
          <strong>Branch Name:</strong> Katpadi Branch, Vellore, Tamil Nadu
          State, India.
        </p>
        <p>
          <strong>Mobile No.:</strong> {account.mobile}
        </p>
      </div>
    </article>
  );
}

function MoneyTransferCard({ details }) {
  return (
    <article className="od-bank-card">
      <div className="od-card-heading">
        <ArrowRightLeft size={22} />
        <h3>Western Union Money and MoneyGram Details</h3>
      </div>

      <div className="od-card-body">
        <p>
          <strong>Name:</strong> {details.name}
        </p>

        {details.spouse && (
          <p>
            <strong>W/O:</strong> {details.spouse}
          </p>
        )}

        <p>No. 18, 3rd Main Road Bharathinagar</p>
        <p>3rd Cross, Dharapadavedu, Katpadi,</p>
        <p>Vellore-632007, Tamil Nadu State, India.</p>
        <p>
          <strong>Mobile No.:</strong> {details.mobile}
        </p>
      </div>
    </article>
  );
}

function ContactCard({ title }) {
  return (
    <article className="od-contact-card">
      <div className="od-contact-icon">
        <Phone size={22} />
      </div>

      <div>
        <h3>{title}</h3>
        <p>WhatsApp No</p>

        <div className="od-contact-numbers">
          {prayerNumbers.map((number) => (
            <a
              key={number}
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
            >
              {number}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function OnlineDonation() {
  return (
    <main className="od-page">
      <section className="od-hero">
        <div className="od-container">
          <span className="od-menu-label">DONATIONS</span>
          <h1>Online Donation</h1>
          <p>Through Online Banking / Mobile Banking</p>
        </div>
      </section>

      <div className="od-container od-content">
        <section className="od-intro">
          <div className="od-section-heading">
            <span className="od-eyebrow">ONLINE DONATION</span>
            <h2>Through Online Banking / Mobile Banking</h2>
          </div>

          <p>
            ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA welcomes voluntary
            support through appropriate and lawful electronic payment methods.
          </p>

          <p>
            Online banking and mobile banking provide convenient ways for
            supporters to contribute to ministry activities without visiting a
            bank or sending physical payment instruments.
          </p>
        </section>

        <section className="od-methods-section">
          <div className="od-section-heading">
            <span className="od-eyebrow">PAYMENT OPTIONS</span>
            <h2>1. Available Online Payment Methods</h2>
          </div>

          <p>
            Subject to the ministry having the relevant verified banking
            facilities, supporters may be able to contribute through:
          </p>

          <div className="od-methods-grid">
            {paymentMethods.map((method, index) => (
              <div className="od-method-item" key={method}>
                <span>{index + 1}</span>
                <p>{method}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="od-upi-section">
          <div className="od-section-heading">
            <span className="od-eyebrow">QUICK PAYMENT</span>
            <h2>2. Donate Through UPI QR Code</h2>
            <p>
              Scan the QR code using any UPI-enabled payment application to make
              your contribution.
            </p>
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

        </section>
        <section className="od-bank-section">
          <div className="od-section-heading">
            <span className="od-eyebrow">BANKING INFORMATION</span>
            <h2>Bank Details for Direct Transaction</h2>
          </div>

          <div className="od-bank-grid">
            {bankAccounts.map((account) => (
              <BankCard key={account.account} account={account} />
            ))}
          </div>
        </section>

        <section className="od-transfer-section">
          <div className="od-section-heading">
            <span className="od-eyebrow">MONEY TRANSFER</span>
            <h2>Western Union Money and MoneyGram Details</h2>
          </div>

          <div className="od-bank-grid">
            {transferDetails.map((details) => (
              <MoneyTransferCard key={details.mobile} details={details} />
            ))}
          </div>
        </section>

        <section className="od-contact-section">
          <ContactCard title="24X7 HOURS PRAYER SUPPORT NUMBER" />
          <ContactCard title="24X7 HOURS PRAYER HELP MOBILE NUMBER" />
        </section>

        <section className="od-footer">
          <div className="od-footer-icon">
            <Globe size={27} />
          </div>
          <h2>ONLINE PRAYER TOWER INDIA</h2>
          <h3>GOD'S FAMILY INDIA</h3>
          <p>Serving God by Serving His People</p>
          <strong>Pastor P. R. Pani</strong>
          <span>Founder Cum President</span>
        </section>
        <VideoContainer
  title="GOD'S FAMILY – Ministry Videos"
  categories={[requestedVideos.donationVideos]}
  columns={3}
/>
      </div>
    </main>
  );
}

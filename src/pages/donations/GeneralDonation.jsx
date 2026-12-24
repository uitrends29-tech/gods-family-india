import {
  Heart,
  HandHeart,
  BookOpen,
  Landmark,
  Mail,
  Phone,
  Users,
  Gift,
} from "lucide-react";
import "../../styles/pages/GeneralDonation.css";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const missionPoints = [
  "Support Gospel proclamation and evangelistic outreach.",
  "Strengthen prayer and counselling ministries.",
  "Encourage Bible teaching and discipleship programs.",
  "Support Gospel literature and Christian media outreach.",
  "Encourage church planting and the strengthening of Christian fellowships.",
  "Extend love and compassion to poor and needy families.",
  "Encourage educational support for underprivileged children wherever possible.",
  "Assist vulnerable individuals and communities according to available resources.",
  "Support suitable ministry programs, camps, seminars, and spiritual gatherings.",
  "Continue serving God by serving His people.",
];

const supportGroups = [
  "People who have not yet heard the Gospel.",
  "Poor and needy families.",
  "Blind and physically challenged individuals.",
  "People affected by leprosy and other difficult circumstances.",
  "Widows, orphans, and destitute people.",
  "Children from underprivileged families.",
  "People who are suffering, rejected, or neglected.",
  "Families facing difficult circumstances and needing spiritual encouragement.",
];

const bibleVerses = [
  {
    reference: "2 Corinthians 9:7",
    text: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  },
  {
    reference: "Proverbs 19:17",
    text: "He that hath pity upon the poor lendeth unto the LORD; and that which he hath given will he pay him again.",
  },
  {
    reference: "Luke 6:38",
    text: "Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over, shall men give into your bosom. For with the same measure that ye mete withal it shall be measured to you again.",
  },
  {
    reference: "Acts 20:35",
    text: "I have shewed you all things, how that so labouring ye ought to support the weak, and to remember the words of the Lord Jesus, how he said, It is more blessed to give than to receive.",
  },
  {
    reference: "Proverbs 11:25",
    text: "The liberal soul shall be made fat: and he that watereth shall be watered also himself.",
  },
  {
    reference: "1 Chronicles 29:14",
    text: "But who am I, and what is my people, that we should be able to offer so willingly after this sort? for all things come of thee, and of thine own have we given thee.",
  },
  {
    reference: "Matthew 6:3–4",
    text: "But when thou doest alms, let not thy left hand know what thy right hand doeth: That thine alms may be in secret: and thy Father which seeth in secret himself shall reward thee openly.",
  },
  {
    reference: "Hebrews 13:16",
    text: "But to do good and to communicate forget not: for with such sacrifices God is well pleased.",
  },
  {
    reference: "2 Corinthians 8:12",
    text: "For if there be first a willing mind, it is accepted according to that a man hath, and not according to that he hath not.",
  },
  {
    reference: "Philippians 4:19",
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
  },
];

function ContactNumbers({ title }) {
  return (
    <div className="gd-contact-card">
      <div className="gd-contact-icon">
        <Phone size={22} />
      </div>

      <div className="gd-contact-content">
        <h3>{title}</h3>
        <p>WhatsApp No</p>

        <div className="gd-number-list">
          {prayerNumbers.map((number) => (
            <a key={number} href={`https://wa.me/${number.replace("+", "")}`}>
              {number}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function BankAccount({ name, account, mobile }) {
  return (
    <div className="gd-bank-card">
      <div className="gd-bank-card-heading">
        <Landmark size={21} />
        <h3>BANK DETAIL FOR DIRECT TRANSACTION</h3>
      </div>

      <div className="gd-bank-details">
        <p>
          <strong>Name:</strong> {name}
        </p>
        <p>
          <strong>SBI A/C No.:</strong> {account}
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
          <strong>Branch Name:</strong> Katpadi Branch, Vellore, Tamil Nadu
          State, India
        </p>
        <p>
          <strong>Mobile No.:</strong> {mobile}
        </p>
      </div>
    </div>
  );
}

function MoneyTransfer({ name, mobile, spouse }) {
  return (
    <div className="gd-bank-card">
      <div className="gd-bank-card-heading">
        <Landmark size={21} />
        <h3>WESTERN UNION MONEY AND MONEYGRAM DETAILS</h3>
      </div>

      <div className="gd-bank-details">
        <p>
          <strong>Name:</strong> {name}
        </p>
        {spouse && (
          <p>
            <strong>W/O:</strong> {spouse}
          </p>
        )}
        <p>No. 18, 3rd Main Road Bharathinagar</p>
        <p>3rd Cross, Dharapadavedu, Katpadi,</p>
        <p>Vellore-632007, Tamil Nadu State, India.</p>
        <p>
          <strong>Mobile No.:</strong> {mobile}
        </p>
      </div>
    </div>
  );
}

export default function GeneralDonation() {
  return (
    <main className="gd-page">
      <section className="gd-hero">
        <div className="gd-container">
          <span className="gd-menu-label">DONATIONS</span>
          <h1>General Donation</h1>
          <p>
            Supporting the Work of God Through Giving, Partnership, and
            Christian Service
          </p>
        </div>
      </section>

      <div className="gd-container gd-content">
        <section className="gd-intro-section">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">GENERAL DONATION</span>
            <h2>Giving With Love, Gratitude and Faith</h2>
          </div>

          <p>
            ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA believes that giving
            is an expression of love, gratitude, faith, and willingness to serve
            Almighty God. Through the generous support of willing individuals,
            families, churches, and well-wishers, we desire to strengthen the
            work of the Gospel and extend love and compassion to people who are
            suffering, poor, needy, neglected, and vulnerable.
          </p>

          <p>
            Your voluntary contribution can help support various ministry
            activities, including evangelism, prayer ministry, Gospel literature
            distribution, discipleship, church planting, children's ministry,
            and love and compassion initiatives, subject to available resources
            and applicable requirements.
          </p>

          <p>
            We sincerely appreciate every person who remembers this ministry in
            prayer and every individual who willingly supports its work.
          </p>

          <p>
            We welcome voluntary financial support from individuals, families,
            churches, and well-wishers who desire to partner with ONLINE PRAYER
            TOWER INDIA - GOD'S FAMILY INDIA in its ministry activities.
          </p>

          <p>
            Those who wish to support the ministry through traditional payment
            methods may use a cheque, demand draft, or money order, subject to
            applicable banking and postal regulations.
          </p>

          <div className="gd-payment-method">
            <Gift size={22} />
            <span>Through Cheques / Demand Drafts (DD) / Money Orders</span>
          </div>
        </section>

        <section className="gd-vision-section">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">OUR VISION</span>
            <h2>Encouraging Christian Giving and Partnership</h2>
          </div>

          <p>
            Our vision is to encourage cheerful giving and Christian partnership
            for the advancement of God's Kingdom, the proclamation of the Gospel
            of Jesus Christ, and the service of people in need.
          </p>

          <p>
            We desire to use every contribution responsibly, transparently, and
            prayerfully for the purposes for which it is received.
          </p>
        </section>

        <section className="gd-contact-section">
          <ContactNumbers title="FOR ONLINE DONATION CONTACT NUMBER" />
          <ContactNumbers title="FOR ONLINE DONATION MOBILE NUMBER" />
        </section>

        <section className="gd-mission-section">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">OUR MISSION</span>
            <h2>Serving Through Voluntary Donations</h2>
          </div>

          <p>
            Through voluntary donations and ministry partnerships, we seek to:
          </p>

          <div className="gd-mission-grid">
            {missionPoints.map((point, index) => (
              <div className="gd-mission-item" key={point}>
                <span className="gd-item-number">{index + 1}</span>
                <p>{point}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="gd-support-section">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">YOUR PARTNERSHIP MATTERS</span>
            <h2>Why Your Support Matters</h2>
          </div>

          <p>
            Your voluntary support can become a meaningful contribution towards
            the work of Christian ministry.
          </p>

          <p>
            Through your partnership, we desire to extend the message of God's
            love and compassion to:
          </p>

          <div className="gd-support-grid">
            {supportGroups.map((item) => (
              <div className="gd-support-item" key={item}>
                <HandHeart size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <p className="gd-voluntary-note">
            Every contribution should be given willingly and according to one's
            ability. We do not wish to place pressure or compulsion on anyone to
            donate.
          </p>
        </section>

        <section className="gd-contact-section">
          <ContactNumbers title="ONLINE DONATION FOR CHARITY CONTACT NUMBER" />
          <ContactNumbers title="ONLINE DONATION FOR CHARITY WHATSAPP NUMBER" />
        </section>

        <section className="gd-verses-section">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">BIBLICAL FOUNDATION</span>
            <h2>Biblical Teaching About Giving – KJV</h2>
          </div>

          <div className="gd-verses-grid">
            {bibleVerses.map((verse, index) => (
              <article className="gd-verse-card" key={verse.reference}>
                <div className="gd-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
                <span>KJV</span>
              </article>
            ))}
          </div>
        </section>

        <section className="gd-bank-section">
          <div className="gd-section-heading">
            <span className="gd-eyebrow">BANKING INFORMATION</span>
            <h2>Bank Details for Direct Transaction</h2>
          </div>

          <div className="gd-bank-grid">
            <BankAccount
              name="Pranaya Ranjan Pani P"
              account="33321029851"
              mobile="+918754054789"
            />
            <MoneyTransfer name="Pranaya Ranjan Pani" mobile="+918754054789" />
            <BankAccount
              name="CHRISTADASI PANI"
              account="20270942294"
              mobile="+919677486631"
            />
            <MoneyTransfer
              name="CHRISTADASI PANI"
              spouse="Pranaya Ranjan Pani"
              mobile="+919677486631"
            />
          </div>
        </section>
        <VideoContainer
          title="GOD'S FAMILY – Ministry Videos"
          categories={[requestedVideos.donationVideos]}
          columns={3}
        />

        <section className="gd-purpose-section">
          <Heart size={30} />
          <h2>Serving God by Serving His People</h2>
          <p>ONLINE PRAYER TOWER INDIA - GOD'S FAMILY INDIA</p>
          <h3>Pastor P. R. Pani</h3>
          <span>Founder Cum President</span>
        </section>
      </div>
    </main>
  );
}

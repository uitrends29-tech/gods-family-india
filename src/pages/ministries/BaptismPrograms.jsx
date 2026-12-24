import {
  BookOpen,
  Cross,
  Heart,
  Users,
  Target,
  Eye,
  MessageCircle,
  Phone,
  Droplets,
  HandHeart,
  Globe,
  Church,
} from "lucide-react";

import "../../styles/pages/BaptismPrograms.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const prayerLineNumbers = ["+918754054789", "+919677486631", "+918124013328"];

const visionItems = [
  "Reach people who have not yet heard or understood the Gospel.",
  "Proclaim the message of salvation through Jesus Christ.",
  "Explain the seriousness and consequences of sin.",
  "Teach the love, grace, mercy and righteousness of Almighty God.",
  "Encourage people to repent and turn away from sinful ways.",
  "Help people understand the death and resurrection of Jesus Christ.",
  "Encourage individuals to receive Jesus Christ through faith.",
  "Guide new believers towards prayer, Bible reading and Christian fellowship.",
  "Encourage believers to share their faith with family members and others.",
  "Prepare faithful followers of Jesus Christ for Christian service.",
];

const missionItems = [
  "Share the Good News of Jesus Christ with individuals and families.",
  "Conduct personal evangelism and Gospel outreach.",
  "Organise Gospel campaigns and evangelistic gatherings.",
  "Distribute Christian literature and Gospel tracts.",
  "Share biblical messages through social media and online platforms.",
  "Pray for people who desire salvation and a new life in Christ.",
  "Explain the biblical message of repentance and forgiveness.",
  "Encourage people to turn away from sin and follow Jesus Christ.",
  "Help new believers understand the fundamental teachings of Christianity.",
  "Encourage baptism according to the teachings of the Holy Bible.",
  "Provide continued spiritual encouragement through follow-up and discipleship.",
];

const whySoulWinning = [
  {
    title: "Every Person Needs Salvation",
    description:
      "All human beings have sinned and need the forgiveness and grace of Almighty God.",
  },
  {
    title: "Jesus Christ Is the Way of Salvation",
    description:
      "We proclaim that salvation and eternal life are found through faith in our Lord and Saviour Jesus Christ.",
  },
  {
    title: "The Gospel Must Be Shared",
    description:
      "The message of salvation must be proclaimed to people everywhere.",
  },
  {
    title: "Repentance Is Essential",
    description:
      "People must recognise their sins, turn away from them and seek God's forgiveness.",
  },
  {
    title: "New Believers Need Spiritual Growth",
    description:
      "Those who receive the Gospel need continued encouragement through prayer, Bible study, fellowship and discipleship.",
  },
];

const activities = [
  "Personal evangelism.",
  "Village and rural Gospel outreach.",
  "Street evangelism.",
  "Gospel tract distribution.",
  "Christian literature distribution.",
  "Online evangelism through YouTube and social media.",
  "Gospel campaigns and evangelistic gatherings.",
  "Prayer and spiritual counselling for people seeking salvation.",
  "Sharing the Gospel with families and communities.",
  "Encouraging people to attend Bible study and prayer meetings.",
  "Guiding new believers towards baptism.",
  "Follow-up and discipleship for those who receive Christ.",
];

const bibleVerses = [
  {
    reference: "Luke 19:10",
    verse:
      "For the Son of man is come to seek and to save that which was lost.",
  },
  {
    reference: "John 3:16",
    verse:
      "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
  },
  {
    reference: "Romans 3:23",
    verse: "For all have sinned, and come short of the glory of God;",
  },
  {
    reference: "Romans 6:23",
    verse:
      "For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.",
  },
  {
    reference: "Romans 10:9–10",
    verse:
      "That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved. For with the heart man believeth unto righteousness; and with the mouth confession is made unto salvation.",
  },
  {
    reference: "Acts 4:12",
    verse:
      "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.",
  },
  // {
  //   reference: "Mark 16:15–16",
  //   verse:
  //     "And he said unto them, Go ye into all the world, and preach the gospel to every creature. He that believeth and is baptized shall be saved; but he that believeth not shall be damned.",
  // },
];

function ContactNumbers({ numbers }) {
  return (
    <div className="baptism-contact-list">
      {numbers.map((number) => (
        <a
          href={`https://wa.me/${number.replace("+", "")}`}
          target="_blank"
          rel="noreferrer"
          className="baptism-contact-number"
          key={number}
        >
          <MessageCircle size={17} />
          <span>{number}</span>
        </a>
      ))}
    </div>
  );
}

function NumberedList({ items }) {
  return (
    <ol className="baptism-numbered-list">
      {items.map((item, index) => (
        <li key={index}>
          <span className="baptism-list-number">{index + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

export default function BaptismPrograms() {
  return (
    <main className="baptism-page">
      <section className="baptism-hero">
        <div className="baptism-hero-overlay">
          <div className="container">
            <span className="baptism-hero-label">SOUL-WINNING MINISTRY</span>

            <h1>Baptism Programs</h1>

            <p>
              Reaching the Lost with the Life-Changing Message of Salvation and
              Eternal Life through Jesus Christ
            </p>

            <div className="baptism-hero-motto">
              “Preach the Gospel, Pray for the People, Love the Needy, Serve the
              Suffering, Make Disciples, and Glorify Almighty God.”
            </div>
          </div>
        </div>
      </section>

      <section className="baptism-section">
        <div className="container">
          <div className="baptism-intro-grid">
            <div className="baptism-intro-icon">
              <Cross size={42} />
            </div>

            <div className="baptism-intro-content">
              <span className="baptism-eyebrow">OUR MINISTRY</span>
              <h2>Soul-Winning Ministry</h2>

              <p>
                Soul-winning is one of the most important responsibilities
                entrusted to the Church by our Lord and Saviour Jesus Christ. It
                is the ministry of reaching people who have not yet received or
                understood the message of salvation and eternal life through
                Jesus Christ.
              </p>

              <p>
                The greatest need of humanity is salvation from sin and
                reconciliation with Almighty God. Every individual needs to
                understand the love of God, the seriousness of sin, the
                sacrifice of Jesus Christ on the cross, the importance of
                repentance and the gift of eternal life through faith in Him.
              </p>

              <p>
                ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA is committed to
                proclaiming the Gospel of Jesus Christ and encouraging people
                from every nation, community, village, town and city to turn
                towards Almighty God.
              </p>

              <p>
                Through evangelism, prayer, personal witnessing, Gospel
                campaigns, Christian literature, online ministry and personal
                outreach, we seek to make the message of salvation known to
                individuals and families.
              </p>

              <p>
                Our desire is not merely to bring people to Christian meetings,
                but to help them understand the Gospel, repent of their sins,
                believe in Jesus Christ, receive forgiveness and continue
                growing in their new life through prayer, Bible study,
                fellowship and discipleship.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="baptism-contact-section">
        <div className="container">
          <div className="baptism-contact-grid">
            <div className="baptism-contact-card">
              <div className="baptism-contact-heading">
                <MessageCircle size={22} />
                <h3>Prayer Help WhatsApp Number</h3>
              </div>
              <ContactNumbers numbers={prayerNumbers} />
            </div>

            <div className="baptism-contact-card">
              <div className="baptism-contact-heading">
                <Phone size={22} />
                <h3>Prayer Line Mobile Number</h3>
              </div>
              <ContactNumbers numbers={prayerLineNumbers} />
            </div>
          </div>
        </div>
      </section>

      <section className="baptism-section baptism-soft-section">
        <div className="container">
          <div className="baptism-section-heading">
            <div className="baptism-heading-icon">
              <Eye size={25} />
            </div>
            <span className="baptism-eyebrow">OUR PURPOSE</span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to see individuals and families throughout India and
              beyond receive the message of salvation through Jesus Christ and
              become faithful followers of Him.
            </p>
            <p className="baptism-desire-text">We desire to:</p>
          </div>

          <NumberedList items={visionItems} />
        </div>
      </section>

      <section className="baptism-section">
        <div className="container">
          <div className="baptism-section-heading">
            <div className="baptism-heading-icon">
              <Target size={25} />
            </div>
            <span className="baptism-eyebrow">WHAT WE DO</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to reach the lost, share the Gospel and encourage
              people towards repentance, salvation and eternal life through
              Jesus Christ.
            </p>
            <p className="baptism-desire-text">
              Through this ministry, we seek to:
            </p>
          </div>

          <NumberedList items={missionItems} />
        </div>
      </section>

      <section className="baptism-section baptism-soft-section">
        <div className="container">
          <div className="baptism-section-heading">
            <div className="baptism-heading-icon">
              <Heart size={25} />
            </div>
            <span className="baptism-eyebrow">THE IMPORTANCE</span>
            <h2>Why Is Soul-Winning Important?</h2>
            <p>
              The Bible teaches that God desires people to turn away from sin
              and receive salvation.
            </p>
            <p className="baptism-desire-text">
              Soul-winning is important because:
            </p>
          </div>

          <div className="baptism-reasons-grid">
            {whySoulWinning.map((reason, index) => (
              <article className="baptism-reason-card" key={reason.title}>
                <span className="baptism-reason-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="baptism-section">
        <div className="container">
          <div className="baptism-section-heading">
            <div className="baptism-heading-icon">
              <Globe size={25} />
            </div>
            <span className="baptism-eyebrow">OUR OUTREACH</span>
            <h2>Our Soul-Winning Activities</h2>
            <p>Our Soul-Winning Ministry may include:</p>
          </div>

          <NumberedList items={activities} />

          <YouTubeMedia
            categories={youtubeVideoCategories.filter((category) =>
              ["childGodTestimonies"].includes(category.id),
            )}
            title="Our Ministry Videos"
            type="videos"
            limit={3}
          />
        </div>
      </section>

      <section className="baptism-contact-section">
        <div className="container">
          <div className="baptism-contact-grid">
            <div className="baptism-contact-card">
              <div className="baptism-contact-heading">
                <MessageCircle size={22} />
                <h3>Contact for Prayer Request</h3>
              </div>
              <ContactNumbers numbers={prayerNumbers} />
            </div>

            <div className="baptism-contact-card">
              <div className="baptism-contact-heading">
                <Phone size={22} />
                <h3>Contact for Prayer</h3>
              </div>
              <ContactNumbers numbers={prayerLineNumbers} />
            </div>
          </div>
        </div>
      </section>

      <section className="baptism-section baptism-verses-section">
        <div className="container">
          <div className="baptism-section-heading">
            <div className="baptism-heading-icon">
              <BookOpen size={25} />
            </div>
            <span className="baptism-eyebrow">GOD’S WORD</span>
            <h2>Our Inspiring Bible Verses (KJV)</h2>
          </div>

          <div className="baptism-verses-grid">
            {bibleVerses.map((item, index) => (
              <article className="baptism-verse-card" key={item.reference}>
                <span className="baptism-verse-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.reference}</h3>
                <p>“{item.verse}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <VideoContainer
        title="Baptism Program – Ministry Videos"
        categories={[requestedVideos.baptismProgram]}
        columns={3}
      />

      <section className="baptism-section baptism-soft-section">
        <div className="container">
          <div className="baptism-baptism-content">
            <div className="baptism-baptism-icon">
              <Droplets size={38} />
            </div>

            <span className="baptism-eyebrow">
              FOLLOWING THE TEACHINGS OF CHRIST
            </span>
            <h2>The Biblical Importance of Baptism</h2>

            <p>
              Baptism is an important biblical ordinance in Christian faith. It
              is an outward expression of a person's faith in Jesus Christ and a
              public identification with His death, burial and resurrection.
            </p>

            <p>
              After receiving the message of the Gospel, believing in Jesus
              Christ and repenting of sin, a believer should understand the
              biblical significance of baptism and its place in the Christian
              life.
            </p>

            <p>
              Our Lord Jesus Christ commanded His disciples to make disciples of
              all nations and baptize them in the name of the Father, and of the
              Son, and of the Holy Ghost.
            </p>

            <p>
              ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA believes in
              teaching the biblical meaning and importance of baptism and
              encouraging believers to follow the teachings of the Holy Bible.
            </p>

            <p>
              We desire to help people understand that baptism is not simply a
              religious ceremony or a social tradition. It is a meaningful act
              of obedience that publicly expresses a believer's identification
              with Jesus Christ and commitment to follow Him.
            </p>
          </div>
        </div>
      </section>

      <section className="baptism-motto-section">
        <div className="container">
          <div className="baptism-motto-icon">
            <HandHeart size={36} />
          </div>
          <span>OUR MOTTO</span>
          <h2>
            PREACH THE GOSPEL, PRAY FOR THE PEOPLE, LOVE THE NEEDY, SERVE THE
            SUFFERING, MAKE DISCIPLES, AND GLORIFY ALMIGHTY GOD.
          </h2>
          <div className="baptism-motto-divider" />
          <p>ONLINE PRAYER TOWER INDIA - GOD’S FAMILY INDIA</p>
        </div>
      </section>
    </main>
  );
}

import {
  Heart,
  HeartHandshake,
  Stethoscope,
  BookOpen,
  Cross,
  HandHeart,
  MessageCircleHeart,
  HandHelping,
  Globe2,
  ShieldCheck,
  Church,
  ArrowRight,
  Quote,
  Footprints,
  Sprout,
  Users,
  Phone,
} from "lucide-react";

import "../../styles/pages/CMC.css";

import cmcHero from "../../assets/images/compassion-ministries/cmc-hero.jpeg";
import cmcPatientCare from "../../assets/images/compassion-ministries/cmc-patient-care.jpeg";
import cmcPrayerMinistry from "../../assets/images/compassion-ministries/cmc-prayer-ministry.jpeg";
import cmcHospitalVisit from "../../assets/images/compassion-ministries/cmc-hospital-visit.png";
import cmcMinistryTeam from "../../assets/images/compassion-ministries/cmc-ministry-team.png";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const contactNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const compassionVerses = [
  {
    reference: "Matthew 9:36",
    text: "But when he saw the multitudes, he was moved with compassion on them, because they fainted, and were scattered abroad, as sheep having no shepherd.",
  },
  {
    reference: "Matthew 14:14",
    text: "And Jesus went forth, and saw a great multitude, and was moved with compassion toward them, and he healed their sick.",
  },
  {
    reference: "Matthew 15:30",
    text: "And great multitudes came unto him, having with them those that were lame, blind, dumb, maimed, and many others, and cast them down at Jesus' feet; and he healed them:",
  },
  {
    reference: "Mark 1:32–34",
    text: "And at even, when the sun did set, they brought unto him all that were diseased, and those which were possessed with devils. And all the city was gathered together at the door. And he healed many that were sick of divers diseases, and cast out many devils; and suffered not the devils to speak, because they knew him.",
  },
  {
    reference: "Matthew 4:23–24",
    text: "And Jesus went about all Galilee, teaching in their synagogues, and preaching the gospel of the kingdom, and healing all manner of sickness and all manner of disease among the people.",
  },
];

const gospelVerses = [
  {
    reference: "Mark 16:15–16",
    text: "And he said unto them, Go ye into all the world, and preach the gospel to every creature. He that believeth and is baptized shall be saved; but he that believeth not shall be damned.",
  },
  {
    reference: "Matthew 28:19–20",
    text: "Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.",
  },
  {
    reference: "Mark 13:10",
    text: "And the gospel must first be published among all nations.",
  },
  {
    reference: "Acts 1:8",
    text: "But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth.",
  },
  {
    reference: "Psalm 96:3",
    text: "Declare his glory among the heathen, his wonders among all people.",
  },
];

const serviceActivities = [
  {
    icon: HeartHandshake,
    title: "Personal Prayer",
    description:
      "Personal prayer for patients and their family members, including prayer with anointing oil when requested.",
  },
  {
    icon: BookOpen,
    title: "Comfort Through God's Word",
    description: "Comfort and encouragement through the Word of God.",
  },
  {
    icon: Cross,
    title: "Sharing the Gospel",
    description:
      "Personal evangelism and sharing the message of Jesus Christ with respect for each person's freedom to respond.",
  },
  {
    icon: MessageCircleHeart,
    title: "Pastoral Counselling",
    description:
      "Pastoral counselling, a listening ear, and follow-up prayer and encouragement.",
  },
  {
    icon: HandHelping,
    title: "Practical Assistance",
    description:
      "Practical assistance or guidance when possible, depending on the needs and resources available.",
  },
  {
    icon: Heart,
    title: "Continued Prayer Support",
    description:
      "Continued prayer support, including day-and-night and fasting prayer by ministry members.",
  },
];

const soulWinningVerses = [
  {
    reference: "Acts 4:12",
    text: "Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved.",
  },
  {
    reference: "1 Timothy 2:5–6",
    text: "For there is one God, and one mediator between God and men, the man Christ Jesus; Who gave himself a ransom for all.",
  },
  {
    reference: "John 14:6",
    text: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
  },
  {
    reference: "1 John 5:11–12",
    text: "And this is the record, that God hath given to us eternal life, and this life is in his Son.",
  },
  {
    reference: "John 3:36",
    text: "He that believeth on the Son hath everlasting life.",
  },
  {
    reference: "Matthew 1:21",
    text: "And she shall bring forth a son, and thou shalt call his name JESUS: for he shall save his people from their sins.",
  },
];

const visionVerses = [
  {
    reference: "John 15:16",
    text: "Ye have not chosen me, but I have chosen you, and ordained you, that ye should go and bring forth fruit, and that your fruit should remain.",
  },
  {
    reference: "Acts 10:42–43",
    text: "And he commanded us to preach unto the people, and to testify that it is he which was ordained of God to be the Judge of quick and dead.",
  },
];

function CmcImage({ src, alt, className = "" }) {
  return (
    <figure className={`cmc-image ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="cmc-section-heading">
      <span className="cmc-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <span className="cmc-heading-accent" />
    </div>
  );
}

function VerseCard({ reference, text, featured = false }) {
  return (
    <article className={`cmc-verse-card ${featured ? "featured" : ""}`}>
      <BookOpen size={22} />
      <h3>
        {reference} <span>(KJV)</span>
      </h3>
      <p>“{text}”</p>
    </article>
  );
}

function VerseGrid({ verses, featuredFirst = false }) {
  return (
    <div className="cmc-verse-grid">
      {verses.map((verse, index) => (
        <VerseCard
          key={verse.reference}
          {...verse}
          featured={featuredFirst && index === 0}
        />
      ))}
    </div>
  );
}

function ContactNumbers() {
  return (
    <div className="cmc-contact-numbers">
      {contactNumbers.map((number) => (
        <a
          key={number}
          href={`https://wa.me/${number.replace("+", "")}`}
          target="_blank"
          rel="noreferrer"
        >
          <Phone size={15} />
          {number}
        </a>
      ))}
    </div>
  );
}

export default function CMC() {
  return (
    <main className="cmc-page">
      {/* HERO */}
      <section className="cmc-hero">
        <div className="cmc-hero-pattern" />

        <div className="cmc-container cmc-hero-layout">
          <div className="cmc-hero-content">
            <span className="cmc-hero-label">
              <Heart size={15} />
              GOD'S FAMILY MINISTRY – VELLORE
            </span>

            <span className="cmc-hero-kicker">COMPASSION • MERCY • CARE</span>

            <h1>
              C.M.C.
              <span>Compassion, Mercy and Care</span>
            </h1>

            <p>
              Serving the sick, comforting the broken-hearted, and winning souls
              for Christ through compassionate service and the love of Jesus.
            </p>

            <div className="cmc-hero-verse">
              <Quote size={26} />
              <div>
                <p>“I was sick, and ye visited me.”</p>
                <span>Matthew 25:36 (KJV)</span>
              </div>
            </div>

            <a href="#cmc-heart" className="cmc-primary-button">
              Discover Our Ministry <ArrowRight size={17} />
            </a>
          </div>

          <div className="cmc-hero-visual">
            <CmcImage
              src={cmcHero}
              alt="GOD'S FAMILY volunteers praying with and comforting a patient"
              className="cmc-hero-photo"
            />
            <div className="cmc-hero-image-caption">
              <HeartHandshake size={23} />
              <span>Serving with love and compassion</span>
            </div>
          </div>
        </div>

        <div className="cmc-hero-bottom">
          <span>Serving with love</span>
          <span>Praying with compassion</span>
          <span>Sharing the Gospel</span>
        </div>
      </section>

      {/* OUR HEART */}
      <section className="cmc-heart-section" id="cmc-heart">
        <div className="cmc-container cmc-heart-layout">
          <div className="cmc-heart-visual">
            <CmcImage
              src={cmcPatientCare}
              alt="Compassionate ministry support for sick and suffering people"
            />
            <div className="cmc-heart-overlay">
              <HandHeart size={48} />
              <span>LOVE IN ACTION</span>
              <h3>Every Life Matters</h3>
              <p>
                A visit, a listening ear, a prayer, and a helping hand can bring
                comfort to someone in a difficult season.
              </p>
            </div>
          </div>

          <div className="cmc-heart-content">
            <span className="cmc-eyebrow">01 / OUR COMPASSION</span>
            <h2>OUR HEART FOR THE SICK AND THE SUFFERING</h2>

            <p>
              Christian Medical College and Hospital (CMC), Vellore, is widely
              known for providing medical care to people from many parts of
              India and other countries. Along with CMC, several other hospitals
              and healthcare institutions in Vellore serve patients who travel
              long distances in search of treatment.
            </p>

            <p>
              Every day, patients and their families arrive carrying not only
              medical reports and personal belongings, but also anxiety,
              uncertainty, financial burdens, emotional pain, and deep concern
              for the future.
            </p>

            <p>
              Many come from North India, North-East India, and other regions of
              our country. Some have been away from home for weeks or months.
              Some are caring for a loved one who is seriously ill; others are
              facing difficult diagnoses, long treatments, or the fear of the
              unknown.
            </p>

            <p>
              Moved by the love of our Lord Jesus Christ and the vision we
              believe the Holy Spirit has placed in our hearts, GOD'S FAMILY has
              been reaching out to sick people and their families in Vellore for
              many years.
            </p>

            <div className="cmc-highlight">
              <Quote size={25} />
              <p>
                Our desire is not merely to visit people, but to let them know
                that they are not forgotten, that their lives matter, and that
                the love of God is near to them even in the midst of hardship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* JESUS AND COMPASSION */}
      <section className="cmc-jesus-section">
        <div className="cmc-container">
          <SectionHeading
            eyebrow="02 / FOLLOWING HIS EXAMPLE"
            title="THE COMPASSION AND MINISTRY OF JESUS CHRIST"
            description="The ministry of Jesus inspires us to serve people with humility, love, and compassion."
          />

          <div className="cmc-feature-row">
            <div className="cmc-feature-image">
              <CmcImage
                src={cmcPrayerMinistry}
                alt="Prayer ministry for sick and suffering people"
              />
            </div>

            <div className="cmc-feature-content">
              <span className="cmc-eyebrow">A MINISTRY OF PRAYER</span>
              <h3>Bringing Comfort Through Prayer</h3>
              <p>
                We pray with the sick and suffering, trusting in God's love,
                mercy and healing power. Through prayer, we encourage families
                to remain strong in faith and hope.
              </p>
              <div className="cmc-feature-verse">
                <Cross size={24} />
                <span>Reflecting the love and compassion of Christ.</span>
              </div>
            </div>
          </div>

          <VerseGrid verses={compassionVerses} />

          <div className="cmc-respect-note">
            <ShieldCheck size={27} />
            <p>
              We long to reflect this same compassion—not by making promises
              about medical outcomes, but by offering prayer, encouragement,
              companionship, and appropriate practical help while respecting
              each person's choices, beliefs, and medical care.
            </p>
          </div>
        </div>
      </section>

      {/* OUR CALLING */}
      <section className="cmc-calling-section">
        <div className="cmc-container">
          <div className="cmc-calling-heading">
            <div>
              <span className="cmc-eyebrow">03 / OUR PURPOSE</span>
              <h2>OUR CALLING: TO SHARE THE GOSPEL AND SERVE PEOPLE</h2>
            </div>
            <div className="cmc-calling-icon">
              <Globe2 size={37} />
            </div>
          </div>

          <p className="cmc-calling-intro">
            The Lord Jesus Christ commanded His followers to proclaim the Good
            News to the world and to make disciples. We believe that every
            person deserves an opportunity to hear the message of God's love and
            salvation through Jesus Christ. Therefore, GOD'S FAMILY seeks to
            share the Gospel with gentleness, respect, and love.
          </p>

          <VerseGrid verses={gospelVerses} featuredFirst />

          <div className="cmc-calling-footer">
            <Footprints size={29} />
            <div>
              <strong>Reaching people with the Good News</strong>
              <p>
                Sharing the message of God's love with gentleness and respect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MINISTRY ACTIVITIES */}
      <section className="cmc-service-section">
        <div className="cmc-container">
          <SectionHeading
            eyebrow="04 / COMPASSION IN PRACTICE"
            title="HOW GOD'S FAMILY SERVES PATIENTS AND THEIR FAMILIES"
            description="We seek to meet people personally, listen to their concerns, and understand what kind of support they may need."
          />

          <div className="cmc-feature-row cmc-hospital-row">
            <div className="cmc-feature-content">
              <span className="cmc-eyebrow">SERVING WITH COMPASSION</span>
              <h3>Visiting and Encouraging Patients</h3>
              <p>
                We reach out to patients and their families with prayer,
                encouragement and the message of God's love, bringing hope
                during difficult times.
              </p>
            </div>

            <div className="cmc-feature-image">
              <CmcImage
                src={cmcHospitalVisit}
                alt="Hospital visit and compassionate care"
              />
            </div>
          </div>

          <h3 className="cmc-service-subheading">
            According to each person's willingness and consent, our ministry
            offers:
          </h3>

          <div className="cmc-service-grid">
            {serviceActivities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article className="cmc-service-card" key={activity.title}>
                  <span className="cmc-service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="cmc-service-icon">
                    <Icon size={27} />
                  </div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </article>
              );
            })}
          </div>

          <div className="cmc-medical-care">
            <div className="cmc-medical-icon">
              <Stethoscope size={31} />
            </div>
            <div>
              <h3>Respect for Medical Care, Personal Choice and Consent</h3>
              <p>
                We respect the role of doctors, nurses, and other healthcare
                professionals. Prayer and spiritual encouragement are offered
                alongside appropriate medical treatment, never as a replacement
                for professional medical advice or care. We do not pressure
                anyone to participate, and we seek permission before praying,
                counselling, or using anointing oil.
              </p>
            </div>
          </div>

          <VerseGrid
            verses={[
              {
                reference: "Matthew 10:8",
                text: "Heal the sick, cleanse the lepers, raise the dead, cast out devils: freely ye have received, freely give.",
              },
              {
                reference: "Luke 10:9",
                text: "And heal the sick that are therein, and say unto them, The kingdom of God is come nigh unto you.",
              },
              {
                reference: "Acts 4:30",
                text: "By stretching forth thine hand to heal; and that signs and wonders may be done by the name of thy holy child Jesus.",
              },
              {
                reference: "Matthew 25:36",
                text: "I was sick, and ye visited me: I was in prison, and ye came unto me.",
              },
            ]}
          />
        </div>
      </section>

      {/* SOUL WINNING */}
      <section className="cmc-soul-section">
        <div className="cmc-container cmc-soul-layout">
          <div className="cmc-soul-art">
            <div className="cmc-soul-cross">
              <Cross size={57} strokeWidth={1.3} />
            </div>
            <span>THE MESSAGE OF SALVATION</span>
            <h3>Hope in Jesus Christ</h3>
            <p>Sharing the Gospel with love, truth, and compassion.</p>
            <div className="cmc-soul-quote">
              “For the Son of man is come to seek and to save that which was
              lost.”
              <strong>Luke 19:10 (KJV)</strong>
            </div>
          </div>

          <div className="cmc-soul-content">
            <span className="cmc-eyebrow">05 / SPIRITUAL CARE</span>
            <h2>OUR HEART FOR SOUL-WINNING</h2>

            <p>
              Along with caring for people's immediate needs, GOD'S FAMILY
              carries a deep concern for their spiritual well-being. Illness and
              hardship can raise difficult questions about life, suffering,
              hope, and eternity.
            </p>

            <p>
              The Bible teaches that every human being needs God's grace and the
              salvation offered through Jesus Christ. We therefore seek
              opportunities to share the Gospel clearly and lovingly, trusting
              the Holy Spirit to work in people's hearts.
            </p>

            <p>
              Our purpose is not to condemn, frighten, or blame people for their
              sickness or suffering. No one should be told that an illness is
              proof of personal sin or demonic activity. Rather, we want every
              person to experience compassion, dignity, prayer, and the hope of
              Christ.
            </p>

            <p>
              We believe that Jesus Christ is the Saviour of the world and the
              only Mediator between God and humanity. The message of salvation
              is at the heart of our soul-winning ministry.
            </p>
          </div>
        </div>

        <div className="cmc-container cmc-soul-verses">
          <VerseGrid verses={soulWinningVerses} />
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="cmc-vision-section">
        <div className="cmc-container">
          <SectionHeading
            eyebrow="06 / OUR DIRECTION"
            title="OUR VISION, MISSION, AND SPIRITUAL GOAL"
            description="A ministry committed to reaching the unreached, strengthening lives, and sharing the everlasting hope found in Jesus Christ."
          />

          <div className="cmc-vision-grid">
            <article className="cmc-vision-card">
              <div className="cmc-vision-icon">
                <Globe2 size={30} />
              </div>
              <span>OUR VISION</span>
              <h3>Reaching the Unreached</h3>
              <p>
                Our vision is to reach people who may otherwise remain
                unreached, especially patients and families who have travelled
                to Vellore seeking medical treatment. We desire to share the
                love of Christ with people from North India, North-East India,
                every region of India, and beyond.
              </p>
            </article>

            <article className="cmc-vision-card">
              <div className="cmc-vision-icon">
                <HandHeart size={30} />
              </div>
              <span>OUR MISSION</span>
              <h3>Serving with Compassion</h3>
              <p>
                Our mission is to proclaim the Gospel of Jesus Christ, offer
                compassionate prayer and spiritual encouragement, provide
                counselling and follow-up where appropriate, and serve people in
                practical ways as the Lord enables us.
              </p>
            </article>

            <article className="cmc-vision-card">
              <div className="cmc-vision-icon">
                <Sprout size={30} />
              </div>
              <span>OUR SPIRITUAL GOAL</span>
              <h3>Strengthening Lives in Faith</h3>
              <p>
                Our spiritual goal is to see lives strengthened in faith,
                families comforted, people introduced to the saving grace of
                Jesus Christ, and believers encouraged to grow in love and
                holiness. We look forward with hope to the Second Coming of our
                Lord Jesus Christ.
              </p>
            </article>
          </div>

          <VerseGrid verses={visionVerses} />
        </div>
      </section>

      {/* INVITATION */}
      <section className="cmc-invitation-section">
        <div className="cmc-container cmc-invitation-layout">
          <div className="cmc-invitation-content">
            <span className="cmc-eyebrow">07 / JOIN OUR HEART FOR SERVICE</span>
            <h2>AN INVITATION TO CHURCHES, BELIEVERS, FRIENDS, AND FAMILIES</h2>

            <p>
              Dear beloved friends in Christ, if any of your family members,
              relatives, church members, colleagues, friends, or neighbours are
              coming to Vellore for treatment at CMC or any other hospital,
              please let them know about GOD'S FAMILY Ministry.
            </p>

            <p>
              With their permission, you may share their contact details with
              us, or you may give them our ministry contact information so that
              they can reach out to us directly. We would be grateful for the
              opportunity to visit, listen, pray, encourage them through God's
              Word, and offer appropriate assistance within our ability.
            </p>

            <p>
              You can also become a part of this ministry through your prayers,
              encouragement, volunteering, and support. Together, we can bring a
              message of hope to those who are weary, comfort to those who are
              grieving, and the love of Jesus to families walking through
              difficult days.
            </p>

            <div className="cmc-highlight">
              <Quote size={25} />
              <p>
                Let us remember that a visit made in love, a prayer offered in
                faith, a hand extended in kindness, and a word spoken with
                compassion can make a lasting difference in someone's life.
              </p>
            </div>
          </div>

          <aside className="cmc-invitation-aside">
            <CmcImage
              src={cmcMinistryTeam}
              alt="GOD'S FAMILY ministry members serving together"
            />
            <div className="cmc-invitation-aside-content">
              <Users size={35} />
              <h3>Let Us Serve Together</h3>
              <p>
                Your prayers, encouragement, volunteering, and support can help
                bring comfort and hope to patients and their families.
              </p>
              <div className="cmc-aside-tags">
                <span>LOVE</span>
                <span>PRAYER</span>
                <span>COMPASSION</span>
                <span>HOPE IN CHRIST</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="cmc-container">
          <VerseCard
            reference="Matthew 25:40"
            text="And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me."
            featured
          />
        </div>
      </section>

      {/* COMMITMENT */}
      <section className="cmc-commitment-section">
        <div className="cmc-container">
          <div className="cmc-commitment">
            <div className="cmc-commitment-icon">
              <Church size={37} />
            </div>
            <span className="cmc-eyebrow">08 / OUR PROMISE OF SERVICE</span>
            <h2>OUR PRAYER AND COMMITMENT</h2>

            <p>
              May the Lord Jesus Christ strengthen every patient, comfort every
              family, guide the hands of doctors and nurses, and provide wisdom,
              courage, and peace to all who are facing difficult circumstances.
              May God open doors for the Gospel and help us serve every person
              with humility, sincerity, and compassion.
            </p>

            <p>
              By the grace of God, GOD'S FAMILY desires to continue this
              ministry faithfully—to visit the sick, comfort the broken-hearted,
              encourage families, proclaim the Good News, and point people to
              the everlasting hope found in Jesus Christ.
            </p>

            <div className="cmc-commitment-quote">
              <Quote size={29} />
              <h3>“FOR SERVICE TO MANKIND IS SERVICE TO GOD.”</h3>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="cmc-closing">
        <div className="cmc-container cmc-closing-content">
          <div className="cmc-closing-icon">
            <HeartHandshake size={42} />
          </div>
          <span>GOD'S FAMILY MINISTRY – VELLORE</span>
          <h2>
            Reaching the Unreached
            <span>Serving the Suffering</span>
            Sharing the Love of Christ
          </h2>
          <div className="cmc-closing-line" />
          <p>
            Serving every person with humility, sincerity, love, and compassion.
          </p>
          <a href="#cmc-heart" className="cmc-closing-link">
            Explore Our Ministry <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <VideoContainer
        title="Christian Medical Centre (CMC) – Ministry Videos"
        categories={[requestedVideos.cmc]}
        columns={3}
      />
    </main>
  );
}

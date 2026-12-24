import { Link } from "react-router-dom";
import {
  HeartHandshake,
  BookOpen,
  Globe,
  Users,
  ArrowRight,
  Phone,
  HandHeart,
  Church,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import UpiQrPayment from "../components/common/UpiQrPayment";
import onlineDonationQr from "../assets/online-donation-upi.jpeg";
import onlineDonationQr2 from "../assets/online-donation-upi-2.jpeg";

import "../styles/pages/Home.css";
import heroImage from "../assets/images/home/heroImage.png";
import heroPrayer from "../assets/images/home/hero-prayer.png";
import founderImage from "../assets/founder.png";
import HomeImageSlider from "../components/HomeImageSlider";
import SEO from "../components/common/SEO";
import CombinedMinistryImages from "../components/galleries/CombinedMinistryImages";
import contactImage from "../assets/images/home/contact-us.png";
import supportImage from "../assets/images/home/support-ministry.png";
import membershipImage from "../assets/images/home/membership.png";
import VideoContainer from "../components/common/VideoContainer";
import requestedVideos from "../data/youtubeVideos/requestedVideos";
const heroSlides = [
  {
    id: "home",
    image: heroPrayer,
    label: "GOD'S FAMILY INDIA PRESENTS",
    title: "ONLINE PRAYER TOWER INDIA",
    subtitle: "Serving God by Serving His People",
    description:
      "Healing, Baby Blessing / Gift of Child, Deliverance, Anointing, Miracle, Prophecy, Divine Peace, Divine Comfort and Family Blessings.",
    scripture: "“For with God nothing shall be impossible.” — Luke 1:37 (KJV)",
    primaryText: "Submit Prayer Request",
    primaryPath: "/prayer-request",
    secondaryText: "Discover Our Ministry",
    secondaryPath: "/about-us",
  },
  {
    id: "evangelism",
    image: "/images/hero/evangelism.png",
    label: "REACHING THE UNREACHED",
    title: "EVANGELISM MINISTRY",
    subtitle: "Proclaiming the Gospel of Jesus Christ",
    description:
      "Sharing the message of salvation, spreading the Gospel and reaching people with the love and truth of Jesus Christ.",
    scripture:
      "“Go ye into all the world, and preach the gospel.” — Mark 16:15 (KJV)",
    primaryText: "Explore Evangelism",
    primaryPath: "/evangelism",
    secondaryText: "Join Our Mission",
    secondaryPath: "/contact",
  },
  {
    id: "compassion",
    image: "/images/hero/love-and-compassion.png",
    label: "SERVING HUMANITY WITH LOVE",
    title: "LOVE AND COMPASSION",
    subtitle: "Sharing God's Love With The Needy",
    description:
      "Extending love, mercy, care and practical support to poor, vulnerable and suffering communities.",
    scripture: "“By love serve one another.” — Galatians 5:13 (KJV)",
    primaryText: "Explore Our Ministry",
    primaryPath: "/love-and-compassion",
    secondaryText: "Support Our Ministry",
    secondaryPath: "/donations",
  },
  {
    id: "prayer",
    image: "/images/hero/prayer-ministry.png",
    label: "UNITED TOGETHER IN PRAYER",
    title: "PRAYER AND COUNSELLING",
    subtitle: "We Are Here To Pray With You",
    description:
      "Praying for individuals and families, offering biblical encouragement and sharing hope through the Word of God.",
    scripture: "“Pray one for another.” — James 5:16 (KJV)",
    primaryText: "Submit Prayer Request",
    primaryPath: "/prayer-request",
    secondaryText: "Prayer Ministry",
    secondaryPath: "/prayer-counselling",
  },
  {
    id: "discipleship",
    image: "/images/hero/discipleship.png",
    label: "GROWING TOGETHER IN CHRIST",
    title: "DISCIPLESHIP MINISTRY",
    subtitle: "Teaching God's Word and Making Disciples",
    description:
      "Encouraging believers to grow in faith, understand the Holy Bible and become faithful followers of Jesus Christ.",
    scripture: "“Make disciples of all nations.” — Matthew 28:19 (KJV)",
    primaryText: "Explore Discipleship",
    primaryPath: "/discipleship",
    secondaryText: "Connect With Us",
    secondaryPath: "/contact",
  },
  {
    id: "church",
    image: "/images/hero/church-planting.png",
    label: "BUILDING CHRISTIAN FELLOWSHIPS",
    title: "CHURCH PLANTING MINISTRY",
    subtitle: "Establishing Churches and Prayer Fellowships",
    description:
      "Working towards establishing churches, house churches, prayer cells and Christian fellowships among unreached communities.",
    scripture: "“I will build my church.” — Matthew 16:18 (KJV)",
    primaryText: "Explore Church Planting",
    primaryPath: "/church-planting",
    secondaryText: "Join Our Mission",
    secondaryPath: "/contact",
  },
];

const ministries = [
  {
    icon: Globe,
    title: "Evangelism",
    path: "/evangelism",
  },
  {
    icon: HeartHandshake,
    title: "Prayer and Counselling",
    path: "/prayer-counselling",
  },
  {
    icon: Users,
    title: "Follow Up",
    path: "/follow-up",
  },
  {
    icon: HandHeart,
    title: "Soul Winning",
    path: "/soul-winning",
  },
  {
    icon: BookOpen,
    title: "Discipleship",
    path: "/discipleship",
  },
  {
    icon: Church,
    title: "Church Planting",
    path: "/church-planting",
  },
  {
    icon: HeartHandshake,
    title: "Love and Compassion",
    path: "/love-and-compassion",
  },
  {
    icon: Users,
    title: "Meetings and Programmes",
    path: "/meetings-programs",
  },
];

const prayerNumbers = [
  "+91 87540 54789",
  "+91 96774 86631",
  "+91 81240 13328",
  "+91 87546 85724",
];

const quickLinks = [
  { title: "About Us", path: "/about-us" },
  { title: "Prayer Request", path: "/prayer-request" },
  { title: "Evangelism", path: "/evangelism" },
  { title: "Prayer and Counselling", path: "/prayer-counselling" },
  { title: "Follow Up", path: "/follow-up" },
  { title: "Soul Winning", path: "/soul-winning" },
  { title: "Discipleship", path: "/discipleship" },
  { title: "Church Planting", path: "/church-planting" },
  { title: "Love and Compassion", path: "/love-and-compassion" },
  { title: "Meetings and Programmes", path: "/meetings-programs" },
  { title: "Donations", path: "/donations" },
  { title: "Membership Form", path: "/donations/membership-form" },
  { title: "Gallery", path: "/gallery" },
  { title: "Contact", path: "/contact" },
];

const bibleVerses = [
  {
    reference: "JOHN 3:16 (KJV)",
    text: `"For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life."`,
  },
  {
    reference: "MATTHEW 28:19–20 (KJV)",
    text: `"Go ye therefore, and teach all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Ghost:

Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world. Amen."`,
  },
  {
    reference: "MARK 16:15 (KJV)",
    text: `"And he said unto them, Go ye into all the world, and preach the gospel to every creature."`,
  },
  {
    reference: "MATTHEW 25:40 (KJV)",
    text: `"And the King shall answer and say unto them, Verily I say unto you, Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me."`,
  },
  {
    reference: "ACTS 1:8 (KJV)",
    text: `"But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth."`,
  },
  {
    reference: "CORINTHIANS 5:20 (KJV)",
    text: `"Now then we are ambassadors for Christ, as though God did beseech you by us: we pray you in Christ's stead, be ye reconciled to God."`,
  },
  {
    reference: "JAMES 2:17 (KJV)",
    text: `"Even so faith, if it hath not works, is dead, being alone."`,
  },
];

const invitationGroups = [
  "Churches and Christian organisations.",
  "Pastors, evangelists, missionaries, and Christian leaders.",
  "Prayer warriors and intercessors.",
  "Bible teachers and Christian workers.",
  "Christian volunteers and social workers.",
  "Believers and followers of Jesus Christ.",
  "Individuals and families with a desire to serve God.",
  "People who have a burden to support the poor, needy, and suffering communities.",
];

const ministryCommitments = [
  "PREACH THE GOSPEL.",
  "PRAY FOR THE PEOPLE.",
  "LOVE THE NEEDY.",
  "SERVE THE SUFFERING.",
  "MAKE DISCIPLES.",
  "GLORIFY ALMIGHTY GOD.",
];

function Home() {
  const [activeVerse, setActiveVerse] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  }, []);

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveVerse((current) => (current + 1) % bibleVerses.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);

    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveVerse((current) => (current + 1) % bibleVerses.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <SEO
        title="Online Prayer Tower India"
        description="Welcome to GOD'S FAMILY INDIA - ONLINE PRAYER TOWER INDIA. Join us in prayer, Gospel outreach, Christian ministry, worship and spreading God's love."
        path="/"
      />
      <main className="home-page">
        {/* HERO SECTION */}
        {/* HERO IMAGE SLIDER */}
        <section className="home-hero">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`home-hero-slide ${
                activeSlide === index ? "active" : ""
              }`}
              style={{ backgroundImage: `url("${slide.image}")` }}
              aria-hidden={activeSlide !== index}
            />
          ))}

          <div className="home-hero-overlay">
            <div className="container home-hero-content" key={currentSlide.id}>
              <span className="home-hero-label">{currentSlide.label}</span>

              <h1>{currentSlide.title}</h1>

              <p className="home-hero-subtitle">{currentSlide.subtitle}</p>

              <p className="home-hero-description">
                {currentSlide.description}
              </p>

              <div className="home-hero-buttons">
                <Link
                  to={currentSlide.primaryPath}
                  className="home-button home-button-primary"
                >
                  <HeartHandshake size={19} />
                  {currentSlide.primaryText}
                </Link>

                <Link
                  to={currentSlide.secondaryPath}
                  className="home-button home-button-outline"
                >
                  {currentSlide.secondaryText}
                  <ArrowRight size={18} />
                </Link>
              </div>

              <p className="home-hero-scripture">{currentSlide.scripture}</p>
            </div>
          </div>

          {/* Previous button */}
          <button
            type="button"
            className="home-hero-arrow home-hero-prev"
            onClick={previousSlide}
            aria-label="Previous slide"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Next button */}
          <button
            type="button"
            className="home-hero-arrow home-hero-next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <ChevronRight size={26} />
          </button>

          {/* Slide indicators */}
          <div className="home-hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                className={`home-hero-dot ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
              />
            ))}
          </div>
        </section>

        {/* Welcome Section */}
        <section className="home-welcome section">
          <div className="container">
            <div className="home-welcome-layout">
              {/* Welcome Image */}
              <div className="home-welcome-image">
                <img
                  src={heroImage}
                  alt="God's Family India - Online Prayer Tower India"
                />
              </div>

              {/* Welcome Content */}
              <div className="home-welcome-content">
                <h2>WELCOME TO GOD’S FAMILY INDIA</h2>

                <h3>
                  A Ministry of Prayer, Evangelism, Discipleship, Church
                  Planting, Love and Compassion
                </h3>

                <p>
                  Welcome to <strong>ONLINE PRAYER TOWER INDIA</strong> -{" "}
                  <strong>GOD’S FAMILY INDIA –</strong> A Christian ministry
                  committed to proclaiming the{" "}
                  <strong>LIFE-CHANGING GOSPEL OF OUR LORD JESUS CHRIST</strong>{" "}
                  and sharing the infinite love, truth, power, glory, holiness,
                  righteousness, mercy, and compassion of Almighty God with
                  people throughout India and beyond.
                </p>

                <p>
                  We believe that every human being is precious in the sight of
                  God, every soul needs the message of salvation, every
                  suffering person deserves love and compassion, and every
                  family needs the peace, grace, guidance, and blessings of
                  Almighty God.
                </p>

                <p>
                  Our ministry exists with a sincere desire to reach the
                  unreached, preach the Gospel to the lost, pray for the
                  suffering, encourage the discouraged, strengthen the weak,
                  care for the neglected, support the needy, teach the Word of
                  God, make disciples of Jesus Christ, and establish Christian
                  fellowships among unreached communities.
                </p>

                <p>
                  Through prayer, evangelism, biblical teaching, spiritual
                  counselling, discipleship, humanitarian outreach, and various
                  online and offline ministry activities, we seek to bring hope,
                  encouragement, spiritual transformation, and the message of
                  eternal salvation to individuals and families.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CENTRAL PURPOSE SECTION */}
        <section className="home-purpose">
          <div className="container home-purpose-inner">
            <span>OUR CENTRAL PURPOSE</span>

            <h2>TO SERVE GOD BY SERVING HIS PEOPLE</h2>

            <p>
              Preach the Gospel. Pray for the People. Love the Needy. Serve the
              Suffering. Make Disciples. Glorify Almighty God.
            </p>
          </div>
        </section>

        {/* VISION AND MISSION SECTION */}
        <section className="section home-vision">
          <div className="container">
            <div className="home-section-heading">
              <span className="home-eyebrow">OUR CALLING</span>
              <h2>OUR VISION AND MISSION</h2>
            </div>

            {/* Our Vision */}
            <div className="home-vision-card">
              <div className="home-vision-heading">
                <span className="home-vision-number">01</span>
                <h3>OUR VISION</h3>
              </div>

              <p>
                To proclaim the Gospel of Jesus Christ throughout India and the
                world, reaching people from every nation, tribe, language,
                village, town, and city with the message of salvation and
                eternal life.
              </p>

              <p>
                We desire to see people turn away from sin, experience the
                forgiveness and grace of God, grow in holiness and
                righteousness, establish a personal relationship with the living
                God, and become faithful followers of our Lord Jesus Christ.
              </p>

              <p>
                We also desire to demonstrate the love and compassion of God by
                standing with the poor, sick, blind, persons with disabilities,
                people affected by leprosy, orphans, widows, destitute
                individuals, underprivileged children, and other vulnerable
                communities.
              </p>
            </div>

            {/* Our Mission */}
            <div className="home-vision-card home-mission-card">
              <div className="home-vision-heading">
                <span className="home-vision-number">02</span>
                <h3>OUR MISSION</h3>
              </div>

              <p className="home-mission-intro">
                Our mission is to serve Almighty God faithfully through:
              </p>

              <div className="home-mission-list">
                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Proclaiming the Gospel of Jesus Christ to every possible
                    person.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Praying for individuals and families facing physical,
                    spiritual, emotional, social, and financial difficulties.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Providing biblical encouragement, spiritual guidance, and
                    counselling.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>Winning souls for the Kingdom of God.</p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Teaching the Holy Bible and making faithful disciples of
                    Jesus Christ.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Establishing churches, house churches, prayer cells, and
                    Christian fellowships.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Extending love, care, mercy, and compassionate support to
                    the suffering and needy.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Supporting the educational and spiritual development of
                    underprivileged children.
                  </p>
                </div>

                <div className="home-mission-item">
                  <span className="home-mission-check">✓</span>
                  <p>
                    Preparing believers and families for the Second Coming of
                    our Lord Jesus Christ.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MINISTRIES SECTION */}
        <section className="section home-ministries">
          <div className="container">
            <div className="home-section-heading">
              <span className="home-eyebrow">FAITH IN ACTION</span>
              <h2>Our Main Ministry Activities</h2>

              <p>
                <strong>ONLINE PRAYER TOWER INDIA</strong> -{" "}
                <strong>GOD’S FAMILY INDIA –</strong> carries out various
                spiritual, evangelistic, prayer, discipleship, social outreach,
                and humanitarian activities with the desire to glorify Almighty
                God and serve humanity through the love of Jesus Christ.
              </p>
            </div>

            <div className="home-ministry-grid">
              {ministries.map((ministry) => {
                const Icon = ministry.icon;

                return (
                  <Link
                    to={ministry.path}
                    className="home-ministry-card"
                    key={ministry.title}
                  >
                    <div className="home-ministry-icon">
                      <Icon size={30} strokeWidth={1.7} />
                    </div>

                    <h3>{ministry.title}</h3>

                    <span className="home-card-arrow">
                      <ArrowRight size={18} />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* BIBLE VERSES SECTION */}
        <section className="home-scripture">
          <div className="container">
            <div className="home-section-heading">
              <span className="home-eyebrow">ROOTED IN THE WORD OF GOD</span>
              <h2>Our Inspiration From The Holy Bible</h2>
            </div>

            <p className="home-scripture-intro">
              The Holy Bible is the foundation of our faith, ministry, mission,
              and Christian service. The following Scriptures inspire and guide
              our commitment to proclaim the Gospel, pray for people, care for
              the needy, and serve Almighty God.
            </p>

            <div className="home-scripture-carousel">
              <div className="home-scripture-card" key={activeVerse}>
                <span className="home-scripture-quote">“</span>

                <p>{bibleVerses[activeVerse].text}</p>

                <strong>{bibleVerses[activeVerse].reference}</strong>
              </div>

              <div className="home-scripture-controls">
                <button
                  type="button"
                  className="home-scripture-arrow"
                  onClick={() =>
                    setActiveVerse(
                      (activeVerse - 1 + bibleVerses.length) %
                        bibleVerses.length,
                    )
                  }
                  aria-label="Previous Bible verse"
                >
                  &#8592;
                </button>

                <div className="home-scripture-dots">
                  {bibleVerses.map((verse, index) => (
                    <button
                      type="button"
                      key={verse.reference}
                      className={`home-scripture-dot ${
                        activeVerse === index ? "active" : ""
                      }`}
                      onClick={() => setActiveVerse(index)}
                      aria-label={`Show Bible verse ${index + 1}`}
                      aria-current={activeVerse === index ? "true" : undefined}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="home-scripture-arrow"
                  onClick={() =>
                    setActiveVerse((activeVerse + 1) % bibleVerses.length)
                  }
                  aria-label="Next Bible verse"
                >
                  &#8594;
                </button>
              </div>

              <p className="home-scripture-counter">
                {String(activeVerse + 1).padStart(2, "0")} /{" "}
                {String(bibleVerses.length).padStart(2, "0")}
              </p>
            </div>
          </div>
        </section>

        {/* PRAYER TOWER SECTION */}
        <section className="home-prayer-tower">
          <div className="container">
            <div className="home-prayer-layout">
              <div className="home-prayer-content">
                <span className="home-eyebrow">
                  A WORD OF SPIRITUAL ENCOURAGEMENT TO YOU
                </span>

                <h2>Dear Brother and Sister in Christ</h2>

                <p className="home-prayer-intro">
                  Are you going through difficult circumstances in your personal
                  life or family?
                </p>

                <div className="home-prayer-questions">
                  <div className="home-prayer-question">
                    <span>01</span>
                    <p>
                      Are you suffering from sickness, physical weakness,
                      financial difficulties, loneliness, rejection, family
                      problems, or emotional pain?
                    </p>
                  </div>

                  <div className="home-prayer-question">
                    <span>02</span>
                    <p>
                      Are you longing for peace in your family, a suitable life
                      partner, the gift of a child, healing, deliverance,
                      spiritual growth, or God's guidance in your life?
                    </p>
                  </div>

                  <div className="home-prayer-question">
                    <span>03</span>
                    <p>
                      Are you feeling discouraged, helpless, forgotten, or
                      burdened by the challenges of life?
                    </p>
                  </div>
                </div>

                <div className="home-prayer-highlight">
                  <h3>YOU ARE NOT FORGOTTEN.</h3>
                  <p>
                    GOD KNOWS YOUR LIFE, HE SEES YOUR TEARS, AND HE CARES FOR
                    YOU.
                  </p>
                </div>

                <p>
                  No matter how difficult your circumstances may be, never lose
                  hope. Turn towards Almighty God, trust in His Word, seek Him
                  through prayer, and continue walking in faith.
                </p>

                <p>
                  The Lord Jesus Christ invites those who are weary and burdened
                  to come to Him. His Word provides hope, comfort, strength, and
                  encouragement for every season of life.
                </p>

                <p>
                  Do not allow fear, sorrow, disappointment, or difficult
                  circumstances to destroy your faith. Continue to pray,
                  believe, hope, and trust in the goodness and mercy of Almighty
                  God.
                </p>

                <p>
                  At GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA, we warmly
                  welcome you to join our prayer fellowships, submit your prayer
                  requests, participate in our spiritual programmes, study the
                  Holy Bible, and grow together in the grace and knowledge of
                  our Lord Jesus Christ.
                </p>

                <h3 className="home-prayer-closing">
                  LET US PRAY TOGETHER, GROW TOGETHER, SERVE TOGETHER, AND
                  GLORIFY ALMIGHTY GOD TOGETHER!
                </h3>

                <Link
                  to="/prayer-request"
                  className="home-button home-button-primary"
                >
                  Send Your Prayer Request <ArrowRight size={18} />
                </Link>
              </div>

              <aside className="home-prayer-sidebar">
                <div className="home-prayer-sidebar-icon">
                  <HeartHandshake size={42} />
                </div>

                <h3>Online Prayer Tower India</h3>

                <p>
                  We are here to pray with you. Share your prayer requests and
                  connect with our prayer team.
                </p>

                <div className="home-prayer-sidebar-numbers">
                  {prayerNumbers.map((number) => (
                    <a
                      href={`tel:${number.replace(/\s/g, "")}`}
                      key={number}
                      className="home-prayer-number"
                    >
                      <Phone size={17} />
                      {number}
                    </a>
                  ))}
                </div>

                <Link
                  to="/prayer-request"
                  className="home-button home-button-primary"
                >
                  Request Prayer <ArrowRight size={18} />
                </Link>
              </aside>
            </div>
          </div>
        </section>

        {/* FOUNDER SECTION */}
        <section className="section home-founder">
          <div className="container">
            <div className="home-founder-profile">
              <div className="home-founder-visual">
                <img
                  src={founderImage}
                  alt="Pastor P. R. Pani - Founder Cum President"
                  className="home-founder-image"
                />

                <div className="home-founder-label">Founder Cum President</div>
              </div>

              <div className="home-founder-content">
                <span className="home-eyebrow">OUR LEADERSHIP</span>

                <h2>Serving God by Serving His People</h2>

                <div className="home-founder-divider" />

                <h3>Pastor P. R. Pani</h3>

                <p className="home-founder-role">Founder Cum President</p>

                <p>GOD’S FAMILY INDIA</p>

                <p>ONLINE PRAYER TOWER INDIA</p>
              </div>
            </div>
          </div>
        </section>

        {/* INVITATION SECTION */}
        <section className="home-invitation">
          <div className="container home-invitation-content">
            <span>YOU ARE WARMLY INVITED</span>

            <h2>Join Hands With God's Family India</h2>

            <p className="home-invitation-intro">
              We sincerely invite individuals, churches, Christian
              organisations, and all those who have a desire to serve Almighty
              God.
            </p>

            <h3>We Sincerely Invite</h3>

            <div className="home-invitation-grid">
              {[
                "Churches and Christian organisations.",
                "Pastors, evangelists, missionaries, and Christian leaders.",
                "Prayer warriors and intercessors.",
                "Bible teachers and Christian workers.",
                "Christian volunteers and social workers.",
                "Believers and followers of Jesus Christ.",
                "Individuals and families with a desire to serve God.",
                "People who have a burden to support the poor, needy, and suffering communities.",
              ].map((item, index) => (
                <div className="home-invitation-card" key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

            <div className="home-invitation-message">
              <h3>
                LET US JOIN HANDS IN FULFILLING THE GREAT COMMISSION OF OUR LORD
                JESUS CHRIST.
              </h3>

              <p>
                Together, we can reach unreached villages, proclaim the Gospel,
                pray for suffering families, encourage new believers, support
                underprivileged children, care for vulnerable communities,
                establish prayer fellowships, and demonstrate the love and
                compassion of Almighty God.
              </p>

              <p>
                We also welcome individuals, churches, Christian organisations,
                and well-wishers who desire to support our spiritual,
                educational, evangelistic, and humanitarian activities through
                their prayers, voluntary service, and generous contributions.
              </p>

              <p>
                Your prayers, encouragement, participation, and support can help
                us continue serving people and extending the love of Jesus
                Christ to those who need hope and care.
              </p>
            </div>

            <h3 className="home-invitation-call">
              COME, LET US WORK TOGETHER FOR THE GLORY OF ALMIGHTY GOD!
            </h3>

            <h2 className="home-invitation-subtitle">
              Join Hands With God's Family India
            </h2>

            <div className="home-invitation-commitments">
              {[
                "PREACH THE GOSPEL.",
                "PRAY FOR THE PEOPLE.",
                "LOVE THE NEEDY.",
                "SERVE THE SUFFERING.",
                "MAKE DISCIPLES.",
                "GLORIFY ALMIGHTY GOD.",
              ].map((item, index) => (
                <div className="home-commitment-card" key={index}>
                  {item}
                </div>
              ))}
            </div>

            <p>
              We believe that the ministry of the Gospel must be expressed
              through both the proclamation of God's Word and practical acts of
              love, mercy, kindness, and compassion.
            </p>

            <p>
              Our commitment is to serve God faithfully, reach people with the
              message of salvation, strengthen Christian families, care for
              vulnerable communities, and prepare people for the Second Coming
              of our Lord Jesus Christ.
            </p>

            <h3>
              Together, let us become instruments of God's love, peace, mercy,
              and compassion in this world.
            </h3>

            <Link to="/contact" className="home-button home-button-light">
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* CONTACT, DONATION AND MEMBERSHIP */}
        <section className="section home-action-section">
          <div className="container">
            <div className="home-section-heading">
              <span className="home-eyebrow">BE PART OF THE MISSION</span>

              <h2>Take Your Next Step</h2>

              <p>
                Connect with us, support the ministry and become part of God's
                work.
              </p>
            </div>

            <div className="home-action-grid">
              <article className="home-action-card">
                <div className="home-action-image">
                  <img src={contactImage} alt="Contact God's Family India" />
                </div>

                <h3>Contact Us</h3>

                <p>
                  Have a question or want to connect with our ministry? We would
                  be happy to hear from you.
                </p>

                <Link to="/contact" className="home-text-link">
                  Contact Us <ArrowRight size={17} />
                </Link>
              </article>

              <article className="home-action-card">
                <div className="home-action-image">
                  <img src={supportImage} alt="Support our ministry" />
                </div>

                <h3>Support Our Ministry</h3>

                <p>
                  Support the ministry's Gospel outreach and compassionate
                  service through your contribution.
                </p>

                <Link to="/donations" className="home-text-link">
                  Donation Details <ArrowRight size={17} />
                </Link>
              </article>

              <article className="home-action-card">
                <div className="home-action-image">
                  <img src={membershipImage} alt="Become a ministry member" />
                </div>

                <h3>Become a Member</h3>

                <p>
                  Join hands with us in prayer, fellowship, evangelism and
                  serving communities.
                </p>

                <Link
                  to="/donations/membership-form"
                  className="home-text-link"
                >
                  Membership Form <ArrowRight size={17} />
                </Link>
              </article>
            </div>

            <div className="home-section-images">
              <h2 className="mt-5">LOVE AND COMPASSION TO THE DESTITUTE</h2>
              <CombinedMinistryImages />
              <p>
                Join Hands With Us To Share God’s Love, Compassion, and Hope
                With The Destitute and Needy.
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
          </div>
        </section>

        <HomeImageSlider />
        {/* QUICK LINKS */}
        {/* <section className="section home-quick-links">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-eyebrow">EXPLORE OUR WEBSITE</span>
            <h2>Quick Links</h2>
          </div>

          <div className="home-quick-links-grid">
            {quickLinks.map((item) => (
              <Link
                to={item.path}
                className="home-text-link"
                key={item.path}
              >
                {item.title}
                <ArrowRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section> */}
        <VideoContainer
          title="Pastor P. R. Pani – Ministry Videos"
          categories={[requestedVideos.pastorPRPani]}
          columns={3}
        />

        <VideoContainer
          title="Sister Christina Pani – Ministry Videos"
          categories={[requestedVideos.christinaPani]}
          columns={3}
        />
      </main>
    </>
  );
}

export default Home;

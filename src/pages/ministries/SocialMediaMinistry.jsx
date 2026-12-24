import {
  Users,
  Camera,
  Mail,
  Globe,
  MessageCircle,
  Target,
  Smartphone,
  BookOpen,
  HeartHandshake,
  Monitor,
} from "lucide-react";
import "../../styles/pages/SocialMediaMinistry.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const objectives = [
  "To proclaim the Gospel of Jesus Christ through digital platforms.",
  "To reach individuals and families throughout India and the world.",
  "To publish Bible-based Christian videos, messages, and teachings.",
  "To encourage people to read, understand, and follow the Holy Bible.",
  "To share prayer messages and spiritual encouragement.",
  "To conduct and promote online prayer meetings and spiritual programmes.",
  "To encourage repentance, salvation, holiness, and righteousness.",
  "To provide opportunities for people to submit prayer requests.",
  "To encourage believers to grow through biblical teaching and discipleship.",
  "To make Christian content available in different languages.",
  "To reach young people and families through responsible digital evangelism.",
  "To utilise the internet for the glory of Almighty God and the advancement of the Gospel.",
];

const activities = [
  {
    icon: Monitor,
    title: "A. YouTube Ministry",
    description:
      "YouTube is an important digital platform through which we desire to proclaim the Gospel and share Bible-based spiritual content with people throughout the world.",
    intro:
      "Through our Christian YouTube channels and video programmes, we seek to publish:",
    points: [
      "Gospel Preaching and Salvation Messages.",
      "Holy Bible Teachings.",
      "Bible Study Programmes.",
      "Spiritual Encouragement Messages.",
      "Prayer and Fasting Prayer Programmes.",
      "Healing and Deliverance Prayer Messages.",
      "Baby Blessing and Family Prayer Programmes.",
      "Family Peace and Restoration Messages.",
      "Christian Testimonies.",
      "Christian Songs and Worship Resources, where appropriate permissions are available.",
      "Biblical Explanations and Doctrinal Teachings.",
      "Christian Short Videos and YouTube Shorts.",
      "Special Christmas and New Year Spiritual Messages.",
    ],
    ending:
      "Our desire is to make biblical teachings and Gospel messages accessible to people through both long-form videos and short-form content. We encourage viewers to subscribe to our Christian channels, watch the messages, share them with others, and participate in our spiritual programmes.",
  },
  {
    icon: Users,
    title: "B. Facebook Ministry",
    description:
      "Facebook provides opportunities to connect with individuals, families, churches, Christian organisations, and believers from different parts of the world.",
    intro: "Through our Facebook ministry, we seek to share:",
    points: [
      "Daily Bible Verses.",
      "Gospel Messages.",
      "Christian Articles.",
      "Prayer Messages.",
      "Spiritual Encouragement.",
      "Christian Posters and Publications.",
      "Online Prayer Meeting Information.",
      "Ministry Activities and Programmes.",
      "Christian Testimonies.",
      "Evangelistic Announcements.",
    ],
    ending:
      "We desire to encourage people to share Bible-based messages with their friends, families, and communities so that more individuals may hear the Gospel.",
  },
  {
    icon: Camera,
    title: "C. Instagram Ministry",
    description:
      "Instagram is another useful platform for reaching young people, families, and individuals through visual and short-form digital content.",
    intro: "Through our Instagram ministry, we desire to share:",
    points: [
      "Bible Verses and Scripture Posters.",
      "Short Gospel Messages.",
      "Christian Reels.",
      "Spiritual Encouragement Videos.",
      "Prayer Messages.",
      "Bible Teaching Highlights.",
      "Christian Quotes and Publications.",
      "Ministry Announcements.",
      "Christian Event Updates.",
    ],
    ending:
      "Our aim is to communicate biblical truth in a simple, understandable, and spiritually encouraging manner.",
  },
  {
    icon: Mail,
    title: "D. Email Gospel Ministry",
    description:
      "Email provides an opportunity to communicate Gospel messages, biblical teachings, spiritual encouragement, and ministry information directly to interested individuals and families.",
    intro: "Through our email ministry, we desire to share:",
    points: [
      "Gospel Messages and Salvation Teachings.",
      "Bible Verses and Spiritual Encouragement.",
      "Prayer Meeting Invitations.",
      "Christian Articles and Bible Studies.",
      "Ministry News and Updates.",
      "Christian Programmes and Announcements.",
      "Follow-Up Messages for Interested Individuals.",
      "Invitations to Join Prayer Fellowships.",
    ],
    ending:
      "We seek to use email communication respectfully and responsibly, sharing ministry information with people who have requested or agreed to receive it.",
  },
  {
    icon: Globe,
    title: "E. Website and Internet Ministry",
    description:
      "Our official website, www.godsfamily.co.in, is an important platform for communicating the vision, mission, activities, and spiritual resources of GOD'S FAMILY INDIA.",
    intro: "Through our website, we desire to provide:",
    points: [
      "Information about our ministry and leadership.",
      "Gospel teachings and Bible-based articles.",
      "Prayer and counselling information.",
      "Prayer request facilities.",
      "Online prayer meeting details.",
      "Evangelistic and outreach ministry information.",
      "Christian resources and spiritual encouragement.",
      "Ministry announcements and programmes.",
      "Opportunities to participate in our ministry activities.",
    ],
    ending:
      "Our desire is to make our website a useful spiritual resource for individuals and families who are seeking biblical guidance, prayer support, and the message of salvation.",
  },
  {
    icon: MessageCircle,
    title: "F. WhatsApp and Digital Communication Ministry",
    description:
      "WhatsApp and other digital communication platforms provide opportunities to share Bible verses, prayer messages, Gospel teachings, ministry announcements, and spiritual encouragement.",
    intro: "Through these platforms, we desire to:",
    points: [
      "Share daily Bible verses.",
      "Circulate Gospel messages.",
      "Encourage prayer and Bible study.",
      "Share online meeting information.",
      "Provide spiritual encouragement.",
      "Communicate with interested prayer partners.",
      "Encourage fellowship among believers.",
      "Share ministry activities and outreach information.",
    ],
  },
];

const scriptures = [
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
    reference: "ROMANS 10:13–15 (KJV)",
    text: `"For whosoever shall call upon the name of the Lord shall be saved.

How then shall they call on him in whom they have not believed? and how shall they believe in him of whom they have not heard? and how shall they hear without a preacher?

And how shall they preach, except they be sent? as it is written, How beautiful are the feet of them that preach the gospel of peace, and bring glad tidings of good things!"`,
  },
  {
    reference: "ACTS 1:8 (KJV)",
    text: `"But ye shall receive power, after that the Holy Ghost is come upon you: and ye shall be witnesses unto me both in Jerusalem, and in all Judaea, and in Samaria, and unto the uttermost part of the earth."`,
  },
  {
    reference: "2 TIMOTHY 4:2 (KJV)",
    text: `"Preach the word; be instant in season, out of season; reprove, rebuke, exhort with all longsuffering and doctrine."`,
  },
  {
    reference: "1 CORINTHIANS 9:22–23 (KJV)",
    text: `"To the weak became I as weak, that I might gain the weak: I am made all things to all men, that I might by all means save some.

And this I do for the gospel's sake, that I might be partaker thereof with you."`,
  },
  {
    reference: "ISAIAH 52:7 (KJV)",
    text: `"How beautiful upon the mountains are the feet of him that bringeth good tidings, that publisheth peace; that bringeth good tidings of good, that publisheth salvation; that saith unto Zion, Thy God reigneth!"`,
  },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function PrayerContacts() {
  return (
    <section className="social-prayer-section">
      <div className="container">
        <div className="social-section-heading">
          <span className="social-label">
            <HeartHandshake size={17} />
            INTERNATIONAL PRAYER SUPPORT
          </span>
          <h2>Prayer Help and Support</h2>
          <p>Contact our international prayer support team through WhatsApp.</p>
        </div>

        <div className="social-prayer-numbers">
          {prayerNumbers.map((number) => (
            <a
              href={`https://wa.me/${number.replace("+", "")}`}
              target="_blank"
              rel="noreferrer"
              key={number}
            >
              <MessageCircle size={17} />
              {number}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialMediaMinistry() {
  return (
    <main className="social-page">
      <section className="social-hero">
        <div className="container">
          <span className="social-eyebrow">EVANGELISM</span>

          <h1>Social Media Ministry</h1>

          <p className="social-hero-subtitle">
            Proclaiming the Gospel Through YouTube, Facebook, Instagram, Email,
            and Other Digital Platforms
          </p>

          <div className="social-hero-line" />

          <p className="social-hero-ministry">
            GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA
          </p>
        </div>
      </section>

      <section className="social-intro-section">
        <div className="container">
          <div className="social-intro">
            <span className="social-label">
              <Monitor size={17} />
              OUR DIGITAL EVANGELISM MINISTRY
            </span>

            <h2>Proclaiming the Gospel in the Digital World</h2>

            <p>
              In today's world, the internet and digital communication platforms
              have become important means of connecting people across different
              nations, languages, cultures, and geographical boundaries.
              Millions of individuals use YouTube, Facebook, Instagram, email,
              websites, and other digital platforms for information, education,
              communication, and entertainment.
            </p>

            <p>
              GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA desires to utilise
              these modern communication opportunities to proclaim the Gospel of
              Jesus Christ, share the teachings of the Holy Bible, encourage
              spiritual growth, and reach individuals and families throughout
              India and the world.
            </p>

            <p>
              We believe that digital platforms can provide valuable
              opportunities to communicate the message of salvation to people
              who may be unable to attend physical church gatherings or Gospel
              meetings.
            </p>

            <p>
              Through Christian videos, Bible teachings, Gospel messages, prayer
              programmes, spiritual encouragement, Christian publications, and
              online fellowship, we seek to make the Word of God accessible to
              people wherever they may be.
            </p>

            <p>
              Our desire is to use technology responsibly and faithfully for the
              glory of Almighty God.
            </p>
          </div>
        </div>
      </section>

      <section className="social-objectives-section">
        <div className="container">
          <div className="social-section-heading">
            <span className="social-label">
              <Target size={17} />
              OUR OBJECTIVES
            </span>

            <h2>Our Objectives</h2>

            <p>The objectives of our Social Media Ministry are:</p>
          </div>

          <div className="social-objectives-grid">
            {objectives.map((objective, index) => (
              <div className="social-objective-card" key={index}>
                <span className="social-objective-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="social-activities-section">
        <div className="container">
          <div className="social-section-heading">
            <span className="social-label">
              <Smartphone size={17} />
              OUR SOCIAL MEDIA ACTIVITIES
            </span>

            <h2>Our Social Media Activities</h2>

            <p>
              Using digital communication platforms to share the Gospel and
              encourage spiritual growth.
            </p>
          </div>

          <div className="social-activities-list">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article className="social-activity-card" key={activity.title}>
                  <div className="social-activity-icon">
                    <Icon size={26} />
                  </div>

                  <div className="social-activity-content">
                    <span className="social-activity-number">
                      PLATFORM {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{activity.title}</h3>
                    <p>{activity.description}</p>
                    <p>{activity.intro}</p>

                    <ul>
                      {activity.points.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>

                    {activity.ending && <p>{activity.ending}</p>}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="social-world-section">
        <div className="container">
          <span className="social-label">
            <Globe size={17} />
            OUR DESIRE TO REACH THE WORLD THROUGH DIGITAL EVANGELISM
          </span>

          <h2>Our Desire to Reach the World Through Digital Evangelism</h2>

          <p>
            We believe that modern technology provides valuable opportunities to
            communicate the Gospel to people who may be geographically distant
            from our ministry.
          </p>

          <p>
            A Bible teaching video, a Gospel message, a Christian article, or a
            short spiritual encouragement message may reach someone who is
            searching for hope, truth, peace, forgiveness, or salvation.
          </p>

          <p>
            Therefore, we desire to utilise every suitable digital platform to
            share the Word of God and encourage people to establish a personal
            relationship with our Lord Jesus Christ.
          </p>

          <p>
            Our prayer is that every Christian video, publication, message, and
            online programme prepared through our ministry may communicate
            biblical truth and bring glory to Almighty God.
          </p>

          <blockquote>
            LET US USE THE INTERNET NOT MERELY TO CONNECT PEOPLE WITH THE WORLD,
            BUT ALSO TO CONNECT PEOPLE WITH THE MESSAGE OF GOD'S LOVE AND
            SALVATION THROUGH JESUS CHRIST.
          </blockquote>
        </div>
      </section>

      <PrayerContacts />

      <section className="social-scriptures-section">
        <div className="container">
          <div className="social-section-heading">
            <span className="social-label">
              <BookOpen size={17} />
              BIBLICAL FOUNDATION
            </span>

            <h2>Our Inspiring Holy Bible Verses for Evangelism (KJV)</h2>

            <p>
              The following Scriptures are the biblical foundation and
              inspiration for our Evangelism Ministry.
            </p>
          </div>

          <div className="social-scriptures-grid">
            {scriptures.map((scripture, index) => (
              <article
                className="social-scripture-card"
                key={scripture.reference}
              >
                <span className="social-scripture-number">
                  SCRIPTURE {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{scripture.reference}</h3>
                <p>{scripture.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <YouTubeMedia
        categories={youtubeVideoCategories}
        title="Watch Our Shorts"
        type="shorts"
        limit={3}
        columns={3}
      /> */}
      <VideoContainer
        title="Social Media Ministry – YouTube Shorts"
        categories={[requestedVideos.socialMediaShorts]}
        columns={3}
        type="shorts"
      />

      <section className="social-closing">
        <div className="container">
          <Globe size={35} />
          <h2>Let the Gospel Reach Every Nation Through Digital Media</h2>
          <p>
            Using Every Suitable Digital Platform to Share God's Word and the
            Message of Salvation
          </p>
          <span>SOCIAL MEDIA MINISTRY – GOD'S FAMILY INDIA</span>
        </div>
      </section>
    </main>
  );
}

export default SocialMediaMinistry;

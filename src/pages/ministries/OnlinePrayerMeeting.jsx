
import {
  Users,
  Target,
  Video,
  BookOpen,
  MessageCircle,
  Phone,
  Globe,
  HeartHandshake,
  Monitor,
} from "lucide-react";
import "../../styles/pages/OnlinePrayerMeeting.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";
import VideoContainer from "../../components/common/VideoContainer";
import requestedVideos from "../../data/youtubeVideos/requestedVideos";

const objectives = [
  "To unite believers through prayer and Christian fellowship.",
  "To encourage people to develop a regular prayer life.",
  "To pray for individuals and families facing different challenges.",
  "To intercede for the sick, suffering, poor and needy.",
  "To pray for family peace, unity and reconciliation.",
  "To encourage spiritual growth through Bible-based messages.",
  "To pray for salvation and the spread of the Gospel.",
  "To strengthen believers through worship, prayer and thanksgiving.",
  "To encourage people to trust in Almighty God during difficult times.",
  "To establish a united global fellowship of prayer partners.",
];

const phoneNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

const verses = [
  {
    reference: "Matthew 18:20",
    text: "For where two or three are gathered together in my name, there am I in the midst of them.",
  },
  {
    reference: "Acts 1:14",
    text: "These all continued with one accord in prayer and supplication, with the women, and Mary the mother of Jesus, and with his brethren.",
  },
  {
    reference: "Acts 2:42",
    text: "And they continued stedfastly in the apostles' doctrine and fellowship, and in breaking of bread, and in prayers.",
  },
  {
    reference: "Hebrews 10:24–25",
    text: "And let us consider one another to provoke unto love and to good works: Not forsaking the assembling of ourselves together, as the manner of some is; but exhorting one another: and so much the more, as ye see the day approaching.",
  },
  {
    reference: "Ephesians 6:18",
    text: "Praying always with all prayer and supplication in the Spirit, and watching thereunto with all perseverance and supplication for all saints;",
  },
  {
    reference: "Psalm 133:1",
    text: "Behold, how good and how pleasant it is for brethren to dwell together in unity!",
  },
  // {
  //   reference: "John 4:24",
  //   text: "God is a Spirit: and they that worship him must worship him in spirit and in truth.",
  // },
];

function PrayerMeetingContacts() {
  return (
    <section className="online-prayer-contact">
      <div className="online-prayer-contact-heading">
        <MessageCircle size={27} />
        <div>
          <h3>24X7 Prayer Support</h3>
          <p>Contact us through WhatsApp for prayer support.</p>
        </div>
      </div>

      <div className="online-prayer-contact-grid">
        {phoneNumbers.map((number) => (
          <a
            href={`https://wa.me/${number.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            key={number}
          >
            <Phone size={17} />
            {number}
          </a>
        ))}
      </div>
    </section>
  );
}

function OnlinePrayerMeeting() {
  return (
    <main className="online-prayer-page">
      <section className="online-prayer-hero">
        <div className="container">
          <span>PRAYER AND COUNSELLING</span>
          <h1>Online Prayer Meeting</h1>
          <p>
            Coming Together in Prayer, Worship and Christian Fellowship.
          </p>
          <div className="online-prayer-hero-icon">
            <Users size={40} />
          </div>
        </div>
      </section>

      <section className="online-prayer-section">
        <div className="container">
          <div className="online-prayer-heading">
            <Target size={29} />
            <span>OUR OBJECTIVES</span>
            <h2>Objectives of Online Prayer Meetings</h2>
          </div>

          <p className="online-prayer-description">
            Our online prayer meetings are organised with the following
            objectives:
          </p>

          <div className="online-prayer-objectives">
            {objectives.map((objective, index) => (
              <div className="online-prayer-objective" key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="online-prayer-section online-prayer-soft">
        <div className="container">
          <div className="online-prayer-heading">
            <Video size={29} />
            <span>ONLINE MEETING PLATFORMS</span>
            <h2>Online Meeting Platforms</h2>
          </div>

          <div className="online-prayer-platforms">
            <article className="online-prayer-platform-card">
              <div className="online-prayer-platform-icon">
                <Video size={30} />
              </div>
              <h3>Zoom Online Prayer Meetings</h3>
              <p>
                Participants may join through the Zoom application or a
                supported web browser using the meeting link and access
                details shared by the organisers.
              </p>
            </article>

            <article className="online-prayer-platform-card">
              <div className="online-prayer-platform-icon">
                <Monitor size={30} />
              </div>
              <h3>Google Meet Online Prayer Meetings</h3>
              <p>
                Participants may join through Google Meet using the meeting
                link or access code provided by the organisers.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="online-prayer-section">
        <div className="container">
          <PrayerMeetingContacts />
           <YouTubeMedia
                    categories={youtubeVideoCategories.filter((category) =>
                      ["googleMeetRecordings"].includes(category.id),
                    )}
                    title="Our Ministry Videos"
                    type="videos"
                    limit={3}
                  />
                 
        </div>
      </section>

      <section className="online-prayer-section online-prayer-soft">
        <div className="container">
          <div className="online-prayer-heading">
            <BookOpen size={29} />
            <span>HOLY BIBLE – KJV</span>
            <h2>Our Inspiring Bible Verses</h2>
          </div>

          <div className="online-prayer-verses">
            {verses.map((verse, index) => (
              <article className="online-prayer-verse-card" key={verse.reference}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{verse.reference}</h3>
                <p>“{verse.text}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>
       <VideoContainer
  title="Online Prayer Meeting – Google Meet Videos"
  categories={[requestedVideos.onlinePrayerMeeting]}
  columns={3}
/>

      <section className="online-prayer-invitation">
        <div className="container">
          <div className="online-prayer-invitation-icon">
            <HeartHandshake size={37} />
          </div>
          <span>YOU ARE INVITED</span>
          <h2>An Invitation to Join Our Online Prayer Meetings</h2>

          <div className="online-prayer-invitation-content">
            <p>Dear brothers and sisters in Christ,</p>

            <p>
              We warmly invite you and your family to participate in the online
              prayer meetings organised by GOD’S FAMILY INDIA – ONLINE PRAYER
              TOWER INDIA.
            </p>

            <p>
              Whether you are living in a village, town, city or another
              country, you can join us through Zoom or Google Meet and become
              part of this prayer fellowship.
            </p>

            <p>
              Let us come together to worship Almighty God, meditate upon His
              Word, pray for one another and encourage each other in our
              Christian journey.
            </p>

            <p className="online-prayer-invitation-highlight">
              Join us in prayer and be strengthened in faith!
            </p>

            <p>
              Meeting dates, timings and joining details will be announced
              through our official communication channels.
            </p>
          </div>
        </div>
      </section>

      <section className="online-prayer-closing">
        <div className="container">
          <Globe size={36} />
          <h2>United Together Through Online Prayer</h2>
          <p>
            Bringing believers together across villages, towns, cities and
            nations through prayer and Christian fellowship.
          </p>
          <span>ONLINE PRAYER MEETING – GOD’S FAMILY INDIA</span>
        </div>
      </section>
    </main>
  );
}

export default OnlinePrayerMeeting;

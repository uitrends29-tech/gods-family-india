
import {
  MapPin,
  Target,
  Users,
  Home,
  BookOpen,
  HeartHandshake,
  Church,
  HandHeart,
  Baby,
  GraduationCap,
} from "lucide-react";
import "../../styles/pages/VillageMinistry.css";
import CombinedMinistryImages from "../../components/galleries/CombinedMinistryImages";

const objectives = [
  "To proclaim the Gospel of Jesus Christ in rural and remote villages.",
  "To reach tribal communities and unreached populations.",
  "To conduct village evangelistic meetings and Gospel gatherings.",
  "To share the message of repentance, forgiveness, salvation, and eternal life.",
  "To distribute Gospel tracts and Christian literature.",
  "To conduct personal evangelism and house-to-house Gospel outreach.",
  "To organise village prayer meetings and cottage prayer gatherings.",
  "To pray for sick, suffering, poor, and needy individuals and families.",
  "To encourage people to study the Holy Bible and grow spiritually.",
  "To identify and encourage interested local believers to participate in Christian fellowship and service.",
  "To provide follow-up prayer support and biblical guidance to new believers.",
  "To support the establishment of prayer fellowships and churches where possible.",
];

const activities = [
  {
    icon: Users,
    title: "A. Village Gospel Campaigns",
    paragraphs: [
      "We seek to conduct Gospel campaigns and evangelistic gatherings in villages to proclaim the message of Jesus Christ and explain the biblical way of salvation.",
      "Through Gospel preaching, testimonies, Bible teaching, and prayer, we desire to encourage people to turn towards Almighty God.",
    ],
  },
  {
    icon: Home,
    title: "B. House-to-House Evangelism",
    paragraphs: [
      "We desire to visit individual households and share the message of God's love, forgiveness, and salvation.",
      "Personal interaction provides opportunities to understand the spiritual needs of families, share biblical encouragement, and invite interested individuals to prayer meetings and Christian fellowship.",
    ],
  },
  {
    icon: MapPin,
    title: "C. Tribal and Rural Outreach",
    paragraphs: [
      "We have a special concern for tribal communities and rural populations who may have limited opportunities to access Christian fellowship and biblical teaching.",
      "Through respectful communication, personal witnessing, Gospel literature, and prayer, we seek to introduce people to the message of Jesus Christ.",
    ],
  },
  {
    icon: HandHeart,
    title: "D. Village Prayer Meetings",
    paragraphs: [
      "We desire to organise prayer gatherings in villages and rural communities to pray for families, children, sick people, and those experiencing different difficulties.",
      "We encourage people to develop a personal relationship with Almighty God through prayer and the study of His Word.",
    ],
  },
  {
    icon: Baby,
    title: "E. Children's Outreach",
    paragraphs: [
      "We desire to encourage children from poor and underprivileged families through spiritual teaching, moral guidance, educational support, and compassionate service wherever possible.",
    ],
  },
  {
    icon: GraduationCap,
    title: "F. Follow-Up and Discipleship",
    paragraphs: [
      "Our responsibility does not end after preaching the Gospel. We also desire to encourage those who receive the message of Jesus Christ through regular follow-up, Bible teaching, prayer, and discipleship.",
    ],
  },
];

function VillageMinistry() {
  return (
    <main className="village-page">
      <section className="village-hero">
        <div className="container">
          <span className="village-eyebrow">
       EVANGELISM
          </span>

          <h1>Village Ministry</h1>

          <p className="village-hero-subtitle">
            Reaching Unreached Villages and Communities with the Gospel
            of Jesus Christ
          </p>

          <div className="village-hero-line" />
          <p className="village-hero-ministry">
            GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA
          </p>
        </div>
      </section>

      <section className="village-section">
        <div className="container">
          <div className="village-intro">
            <span className="village-label">
              <MapPin size={17} />
              OUR OUTREACH MINISTRY
            </span>

            <h2>Reaching Every Village with the Gospel</h2>

            <p>
              GOD'S FAMILY INDIA – ONLINE PRAYER TOWER INDIA has a
              sincere burden to reach rural villages, tribal communities,
              remote areas, and unreached populations with the
              life-changing message of the Gospel of Jesus Christ.
            </p>

            <p>
              We believe that the message of salvation should not remain
              limited to cities, towns, churches, or places where Christian
              fellowships are already established. The Gospel must also
              reach people living in remote villages, economically
              disadvantaged communities, and areas where opportunities
              to hear biblical teaching may be limited.
            </p>

            <p>
              Many village communities experience poverty, inadequate
              educational opportunities, social difficulties, sickness,
              and various other challenges. Some people have little access
              to Christian literature, biblical teaching, and regular
              spiritual fellowship.
            </p>

            <p>
              Our desire is to visit such communities, share the Word of
              God, pray for individuals and families, provide spiritual
              encouragement, and introduce people to the love and saving
              grace of our Lord Jesus Christ.
            </p>

            <p>
              We desire to carry the Gospel to every possible village,
              household, and community, demonstrating the love of Christ
              through both our words and our actions.
            </p>
          </div>
        </div>
      </section>

      <section className="village-objectives-section">
        <div className="container">
          <div className="village-section-heading">
            <span className="village-label">
              <Target size={17} />
              OUR OBJECTIVES
            </span>
            <h2>Our Objectives</h2>
            <p>
              The principal objectives of our Village Ministry are:
            </p>
          </div>

          <div className="village-objectives-grid">
            {objectives.map((objective, index) => (
              <div className="village-objective-card" key={index}>
                <span className="village-objective-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p>{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="village-activities-section">
        <div className="container">
          <div className="village-section-heading">
            <span className="village-label">
              <HeartHandshake size={17} />
              OUR VILLAGE OUTREACH ACTIVITIES
            </span>
            <h2>Our Village Outreach Activities</h2>
            <p>
              Serving communities through Gospel outreach, prayer,
              encouragement, and discipleship.
            </p>
          </div>

          <div className="village-activities-list">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article
                  className="village-activity-card"
                  key={activity.title}
                >
                  <div className="village-activity-icon">
                    <Icon size={25} />
                  </div>

                  <div className="village-activity-content">
                    <span className="village-activity-number">
                      ACTIVITY {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{activity.title}</h3>

                    {activity.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

          <CombinedMinistryImages />


      <section className="village-closing">
  <div className="container">
    <MapPin size={34} />
    <h2>Reaching the Unreached with the Gospel of Jesus Christ</h2>
    <p>
      Bringing God's Word, Prayer, and Spiritual Encouragement
      to Villages and Remote Communities
    </p>
    <span>VILLAGE MINISTRY – GOD'S FAMILY INDIA</span>
  </div>
</section>
    </main>
  );
}

export default VillageMinistry;

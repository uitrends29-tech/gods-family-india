
import {
  CalendarDays,
  Clock,
  Users,
  BookOpen,
  HeartHandshake,
  Church,
  GraduationCap,
  Cross,
} from "lucide-react";

import "../../styles/pages/ministries/MinistryPage.css";
import "../../styles/pages/ministries/MeetingsPrograms.css";

const programmes = [
  { icon: Clock, title: "Regular Prayer Meetings" },
  { icon: Clock, title: "24/7 Prayer Ministry" },
  { icon: HeartHandshake, title: "Fasting Prayer Meetings" },
  { icon: Users, title: "Online Prayer Meetings" },
  { icon: Users, title: "Online Mobile Conference Prayer Meetings" },
  { icon: HeartHandshake, title: "Healing and Deliverance Prayer Programmes" },
  { icon: HeartHandshake, title: "Baby Blessing and Gift of Child Prayer Meetings" },
  { icon: Users, title: "Family Blessing and Restoration Meetings" },
  { icon: Cross, title: "Gospel Campaigns and Evangelistic Gatherings" },
  { icon: BookOpen, title: "Christian Seminars" },
  { icon: Church, title: "Revival Meetings" },
  { icon: Users, title: "Gospel Camps" },
  { icon: BookOpen, title: "Discipleship Camps" },
  { icon: GraduationCap, title: "Leadership Camps and Training Programmes" },
  { icon: BookOpen, title: "Bible Study Meetings" },
  { icon: Users, title: "Prayer Fellowships" },
  { icon: HeartHandshake, title: "Cottage Prayer Meetings" },
  { icon: GraduationCap, title: "Children's Spiritual and Educational Programmes" },
  { icon: Church, title: "Christmas Celebrations and New Year Spiritual Programmes" },
  { icon: Users, title: "Prayer Festivals and Christian Conventions" },
];

export default function MeetingsPrograms() {
  return (
    <main className="ministry-page meetings-programs-page">
      <section className="ministry-hero">
        <div className="container">
          <span className="ministry-eyebrow">OUR MINISTRY</span>
          <h1>MEETINGS AND SPIRITUAL PROGRAMMES</h1>
          <p>
            Bringing People and Families Together in Prayer, Worship,
            Fellowship, and the Word of God
          </p>
        </div>
      </section>

      <section className="ministry-content section">
        <div className="container">
          <div className="ministry-intro">
            <div className="ministry-icon">
              <CalendarDays size={38} />
            </div>

            <h2>Our Meetings and Spiritual Programmes</h2>

            <p>
              Our ministry organises various spiritual gatherings and
              programmes to encourage individuals and families to seek
              Almighty God, strengthen their faith, and grow in Christian
              fellowship.
            </p>
          </div>

          <div className="programmes-section">
            <div className="ministry-section-heading">
              <span className="ministry-eyebrow">GATHERING IN FAITH</span>
              <h2>Our Programmes Include</h2>
            </div>

            <div className="programmes-grid">
              {programmes.map((programme, index) => {
                const Icon = programme.icon;

                return (
                  <article className="programme-card" key={programme.title}>
                    <span className="programme-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="programme-icon">
                      <Icon size={24} />
                    </div>

                    <h3>{programme.title}</h3>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="programmes-closing">
            <HeartHandshake size={34} />

            <p>
              Through these programmes, we seek to bring individuals and
              families together irrespective of their language, community,
              geographical location, or financial background.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

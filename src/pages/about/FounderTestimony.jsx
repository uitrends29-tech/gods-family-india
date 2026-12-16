import {
  BookOpen,
  Heart,
  HeartHandshake,
  Phone,
  Cross,
  HandHeart,
  Church,
  CalendarDays,
} from "lucide-react";
import "../../styles/pages/FounderTestimony.css";
import YouTubeMedia from "../../components/common/YouTubeMedia";
import youtubeVideoCategories from "../../data/youtubeVideos";

const testimonySections = [
  {
    paragraphs: [
      "My name is Pranaya Ranjan Pani, son of Pran Ranjan Pani. I was born into a well-known Christian family. For many years, my parents have been faithfully involved in evangelistic ministry among tribal communities. From childhood, I was interested in the activities of the church. I attended church and was surrounded by Christian faith, but for a long time I had not truly surrendered my own heart to the Lord Jesus Christ.",
      "I mistakenly believed that because I had been born into a Christian family, and because my parents and grandparents had dedicated their lives to God’s Kingdom, I was already saved. I did not understand that salvation is not inherited through family background; each person must personally repent, believe in the Lord Jesus Christ, and receive Him as Saviour. Outwardly, I was a Christian, but inwardly I was living without a personal relationship with Him. My life was moving forward in spiritual darkness, and I did not realise how desperately I needed the saving grace of Jesus.",
      "Then, an unexpected and life-changing tragedy took place. I was involved in a serious motorcycle accident in which my hip joint was badly injured, sprained, and dislocated. I could not walk and remained confined to bed for about a year. During that same period, I also suffered from malaria, jaundice, typhoid, and sickle-cell thalassemia. My parents spent a great deal of money and took me to different medical facilities for treatment. Many servants of God also visited and prayed for me. Yet my condition did not improve. Instead, my suffering increased, my strength gradually failed, and I became completely bedridden. My life seemed to be hanging by a thread.",
      "My parents had done everything they could within their financial means. One night, during their midnight prayer, I heard them pour out their hearts before the Lord. They told Him that they had tried everything they could, and that nothing more was left in their hands. They placed my life completely in His hands, asking Him to heal me if it was His will, or otherwise to receive me according to His perfect will. They could no longer bear to see me suffering day after day.",
      "Those words pierced my heart. I realised how deeply my parents were suffering because of my condition. I was overwhelmed with sorrow, and that night became a turning point in my life. I began to see not only my physical helplessness but also my spiritual need. With a broken and repentant heart, I surrendered myself at the feet of the Lord. I confessed my sins, turned away from my former way of life, and spent the night praying and seeking His mercy.",
      "In that moment of anguish, I cried out to the Lord with the words of Scripture. I asked Him to have mercy on me, forgive my sins, and bring healing to my broken life. I no longer wanted to depend on my family background or on my own understanding. I needed the Lord Himself. I held on to His promises and pleaded with Him to remember me according to His unfailing love.",
    ],
    verse: {
      reference: "Psalm 34:17–18 (KJV)",
      text: "The righteous cry, and the LORD heareth, and delivereth them out of all their troubles. The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
    },
  },
  {
    paragraphs: [
      "I also remembered the promise that the Lord is able to forgive and heal. I asked Him to cleanse me, renew my heart, and give me a new beginning. My prayer was no longer simply a request for physical recovery; it was a cry for forgiveness, salvation, and a transformed life.",
    ],
    verse: {
      reference: "Psalm 103:2–3 (KJV)",
      text: "Bless the LORD, O my soul, and forget not all his benefits: Who forgiveth all thine iniquities; who healeth all thy diseases;",
    },
  },
  {
    paragraphs: [
      "As I continued praying, I surrendered the outcome of my life to God. I told Him that I wanted His will to be fulfilled in me. I asked Him to spare my parents and family from further sorrow and, above all, to make my life pleasing to Him. I called upon Him with all the faith and strength I had left.",
      "And the Lord heard my prayer. At that moment, I experienced what I can only describe as the mighty power of God coming upon me. I felt a sensation like lightning surrounding my body. Suddenly, I rose from my bed and fell to the ground. After a few minutes, I became aware of extraordinary strength and energy in my body. I began to walk around my room. The pain, sickness, and weakness that had held me captive were gone. I give all the glory to the Lord Jesus Christ for the remarkable healing I experienced that night.",
      "That night was more than a moment of physical recovery; it was the beginning of a new life in Christ. I personally received the Lord Jesus Christ as my Saviour and committed my life to Him. I understood that I was not saved because of my family’s faith or Christian heritage, but by the grace of God through personal faith in Jesus Christ.",
    ],
    verse: {
      reference: "Corinthians 5:17 (KJV)",
      text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.",
    },
  },
  {
    paragraphs: [
      "Some time later, the Lord began to place a special burden on my heart for people who were poor, visually impaired, helpless, sick, and suffering in different ways. I had a dream in which I saw a group of people walking along a road. Among them were people who were blind, physically challenged, affected by leprosy, paralysis, cancer, and other illnesses. They seemed lost and uncertain about where they were going. When I asked them where they were headed, they replied that they did not know; they were longing for love, care, and divine comfort.",
      "Then I heard a clear and powerful voice calling me by name and urging me to lead and guide those people, pray for them, and share God’s love and compassion with them. The message deeply moved me. I awoke and prayed, asking the Lord to help me understand the dream. As I continued seeking Him, I felt a strong conviction in my heart that I should devote my life to serving people who are helpless, needy, and burdened by suffering.",
    ],
    verse: {
      reference: "Matthew 9:36 (KJV)",
      text: "But when he saw the multitudes, he was moved with compassion on them, because they fainted, and were scattered abroad, as sheep having no shepherd.",
    },
  },
  {
    paragraphs: [
      "I made a commitment before God that, for as long as He gives me life and strength, I will share the love, care, and compassion of the Lord Jesus Christ with those who are suffering physically, mentally, and spiritually. I resolved to serve the poor, the needy, and the destitute, and to help them experience the comfort and hope found in Christ. From that time onward, I began serving in ministry alongside my parents, seeking to follow the direction of the Lord.",
      "In 2002, I joined a ministry organisation with the desire to serve visually impaired people in our country. Later, in 2010, after prayer and what I understood to be the guidance of the Holy Spirit, I resigned from that organisation and moved to Vellore, Tamil Nadu. Since then, I have continued to serve the Lord by reaching out to sick and broken-hearted people and families, visiting different parts of India and sharing the love, prayer, and compassion of Jesus Christ.",
    ],
    verse: {
      reference: "Isaiah 61:1 (KJV)",
      text: "The Spirit of the Lord GOD is upon me; because the LORD hath anointed me to preach good tidings unto the meek; he hath sent me to bind up the brokenhearted, to proclaim liberty to the captives, and the opening of the prison to them that are bound;",
    },
  },
  {
    paragraphs: [
      "When I look back on my life, I see the mercy of God at every turning point. He met me in my weakness, heard my cry, brought me to repentance, and gave me a new beginning. He also placed within me a burden to reach people who are hurting and in need of His love. I know that every opportunity to serve is a privilege and that all the glory belongs to the Lord Jesus Christ.",
      "My prayer is that my testimony will encourage anyone who is facing sickness, sorrow, spiritual emptiness, or difficult circumstances. Do not place your confidence in religious background alone. Come to the Lord Jesus Christ personally, seek Him with a sincere heart, and trust in His grace. Whatever your situation may be, may you find in Him forgiveness, hope, comfort, and strength.",
    ],
  },
];

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function PrayerContact() {
  return (
    <section className="ft-contact">
      <div className="ft-contact-icon">
        <Phone size={25} />
      </div>

      <div className="ft-contact-content">
        <span>WE ARE AVAILABLE TO PRAY WITH YOU</span>
        <h2>Online Prayer Contact</h2>
        <p>
          You can contact us through WhatsApp for prayer and spiritual support.
        </p>

        <div className="ft-phone-list">
          {prayerNumbers.map((number) => (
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
      </div>
    </section>
  );
}

export default function FounderTestimony() {
  return (
    <main className="founder-testimony-page">
      <section className="ft-hero">
        <div className="container">
          <span className="ft-hero-label">
            <HeartHandshake size={17} />
            ABOUT US
          </span>
          <h1>Founder's Testimony</h1>
          <p>MY TESTIMONY AND THE CALLING OF GOD</p>
          <span className="ft-hero-subtitle">
            A Testimony of God’s Grace, Healing, and Calling
          </span>
        </div>
      </section>

      <div className="container ft-container">
        <section className="ft-introduction">
          <div className="ft-intro-icon">
            <Heart size={27} />
          </div>
          <span>MY PERSONAL TESTIMONY</span>
          <h2>MY TESTIMONY AND THE CALLING OF GOD</h2>
          <p>A Testimony of God’s Grace, Healing, and Calling</p>
        </section>

        <section className="ft-story">
          <div className="ft-story-heading">
            <BookOpen size={22} />
            <h2>A Journey of Faith, Healing and Service</h2>
          </div>

          {testimonySections.map((section, index) => (
            <article className="ft-story-section" key={index}>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}

              {section.verse && (
                <blockquote className="ft-scripture">
                  <div className="ft-scripture-heading">
                    <Cross size={17} />
                    <strong>{section.verse.reference}</strong>
                  </div>
                  <p>“{section.verse.text}”</p>
                </blockquote>
              )}
            </article>
          ))}
        </section>

        <YouTubeMedia
          categories={youtubeVideoCategories.filter((category) =>
            ["ministryIntroduction", "babyBlessings"].includes(category.id),
          )}
          title="Our Ministry Videos"
          type="videos"
          limit={3}
        />

        <section className="ft-timeline">
          <div className="ft-timeline-heading">
            <CalendarDays size={23} />
            <h2>My Journey in Ministry</h2>
          </div>

          <div className="ft-timeline-items">
            <article className="ft-timeline-item">
              <span className="ft-timeline-year">2002</span>
              <div>
                <h3>Joined a Ministry Organisation</h3>
                <p>
                  Joined a ministry organisation with the desire to serve
                  visually impaired people in our country.
                </p>
              </div>
            </article>

            <article className="ft-timeline-item">
              <span className="ft-timeline-year">2010</span>
              <div>
                <h3>Moved to Vellore, Tamil Nadu</h3>
                <p>
                  After prayer and what I understood to be the guidance of the
                  Holy Spirit, resigned from that organisation and moved to
                  Vellore, Tamil Nadu.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="ft-closing">
          <HandHeart size={34} />
          <h2>All Glory to the Lord Jesus Christ</h2>
          <p>
            Every opportunity to serve is a privilege, and all the glory belongs
            to the Lord Jesus Christ.
          </p>
          <div className="ft-closing-divider" />
          <h3>Pranaya Ranjan Pani</h3>
          <span>Servant of the Living God</span>
        </section>

        <PrayerContact />
      </div>
    </main>
  );
}

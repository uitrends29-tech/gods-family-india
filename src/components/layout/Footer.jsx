import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, HeartHandshake } from "lucide-react";
import "../../styles/layout/Footer.css";
import logo from "../../assets/logo.png";
import facebookIcon from "../../assets/facebook.png";
import instagramIcon from "../../assets/instagram.png";
import youtubeIcon from "../../assets/youtube.png";
import xIcon from "../../assets/X_logo.png";
import linkedInIcon from "../../assets/linkedIn.png";

const prayerNumbers = [
  "+918754054789",
  "+919677486631",
  "+918124013328",
  "+918754685724",
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container footer-cta">
          <div>
            <span className="footer-cta-label">
              WE ARE HERE TO PRAY WITH YOU
            </span>
            <h2>Let us stand together in prayer and faith.</h2>
            <p>You are not forgotten. God knows your life and cares for you.</p>
          </div>

          <Link to="/prayer-request" className="footer-cta-button">
            <HeartHandshake size={19} />
            Submit Prayer Request
          </Link>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <img
              src={logo}
              alt="GOD'S FAMILY INDIA Logo"
              className="footer-logo"
            />

            <span>GOD'S FAMILY INDIA</span>
          </Link>

          <p>
            Praying for the families of the world without any distinction of
            caste, creed, colour, faith and religion.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.facebook.com/OnlinePrayerTowerIndia/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <img src={facebookIcon} alt="Facebook" />
            </a>

            <a
              href="https://www.instagram.com/godfamilyindia.123/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <img src={instagramIcon} alt="Instagram" />
            </a>

            <a
              href="https://www.youtube.com/@OnlinePrayerTowerIndia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <img src={youtubeIcon} alt="YouTube" />
            </a>
            <a
              href="https://x.com/GODFamilyIndia"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <img src={xIcon} alt="X" />
            </a>
            <a
              href="https://www.linkedin.com/in/godsfamily/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
            >
              <img src={linkedInIcon} alt="LinkedIn" />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/about-us">About Us</Link>
          <Link to="/prayer-request">Prayer Request</Link>
          <Link to="/donations">Donations</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-column">
          <h3>Our Ministries</h3>
          <Link to="/evangelism">Evangelism</Link>
          <Link to="/prayer-counselling">Prayer and Counselling</Link>
          <Link to="/follow-up">Follow Up</Link>
          <Link to="/soul-winning">Soul Winning</Link>
          <Link to="/discipleship">Discipleship</Link>
          <Link to="/church-planting">Church Planting</Link>
          <Link to="/love-and-compassion">Love and Compassion</Link>
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact & Prayer Tower</h3>

          <p>
            <MapPin size={17} />
            Indira Super Specialty Hospital, Silk Mill, near Millennium Plaza
            and Rangalaya Hotel, Katpadi Road, Vellore - 632006, Tamil Nadu,
            India.
          </p>

          <a href="tel:+918754054789">
            <Phone size={17} />
            +91 87540 54789
          </a>

          <a href="mailto:godsfamily2001@gmail.com">
            <Mail size={17} />
            godsfamily2001@gmail.com
          </a>

          <div className="footer-prayer-numbers">
            <strong>Prayer Tower Numbers</strong>
            {prayerNumbers.map((number) => (
              <a href={`https://wa.me/${number.replace("+", "")}`} key={number}>
                {number}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} GOD'S FAMILY INDIA. All rights
            reserved.
          </p>
          <p>Preach the Gospel • Pray for the People • Love the Needy</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

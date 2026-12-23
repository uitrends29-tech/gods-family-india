
import { Link } from "react-router-dom";
import { HeartHandshake, Mail, Phone, Clock3 } from "lucide-react";
import "../../styles/layout/Header.css";
import ministryLogo from "../../assets/images/logo_blue.gif";
import Navbar from "./Navbar";

function Header() {
  return (
    <header className="site-header">
      {/* Top Information Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-message">
            <span>Welcome to God's Family India</span>
            <span className="topbar-divider">|</span>
            <span>Serving God by Serving His People</span>
          </div>

          <div className="topbar-contact">
            <a href="tel:+918754054789">
              <Phone size={14} />
              +91 87540 54789
            </a>
            <a href="mailto:godsfamily2001@gmail.com">
              <Mail size={14} />
              Email Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Branding */}
      <div className="header-main">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <div className="brand-mark">
              <img src={ministryLogo} alt="God's Family India Logo" />
            </div>

            <div className="brand-text">
              <span className="brand-name">GOD'S FAMILY INDIA</span>
              <span className="brand-tagline">
                Praying For The Families of The World Without Any Distinction of
                Caste, Creed, Colour, Faith And Religion.
              </span>
            </div>
          </Link>

          <div className="header-verse">
            <Clock3 size={21} />
            <div>
              <strong>Online Prayer Tower</strong>
              <span>Here to pray with you</span>
            </div>
          </div>

          <Link to="/prayer-request" className="header-prayer-button">
            <HeartHandshake size={18} />
            <span>Submit Prayer Request</span>
          </Link>
        </div>
      </div>

      {/* Navigation stays inside the sticky header */}
      <Navbar />
    </header>
  );
}

export default Header;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../../utils/LanguageContext";
import { assetUrl } from "../../utils/assetUrl";
import toast from "react-hot-toast";
import {
  ShieldCheck,
  CreditCard,
  Headphones,
  Zap,
  Sparkles,
  Mail,
  ArrowRight,
  Globe,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  Linkedin,
  Phone,
  CheckCircle2,
  X,
} from "lucide-react";
import "../../css/Footer.css";

const Footer = () => {
  const { currentLang, changeLanguage } = useTranslation();
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showLangModal, setShowLangModal] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setIsSubscribed(true);
    toast.success("✨ Welcome to the Avanya Club! Check your inbox for your 10% welcome voucher.");
    setEmail("");
  };

  const languages = [
    { code: "en", label: "English (IN)", region: "India · English" },
    { code: "hi", label: "हिंदी (Hindi)", region: "भारत · हिन्दी" },
    { code: "mr", label: "मराठी (Marathi)", region: "महाराष्ट्र · मराठी" },
  ];

  return (
    <footer className="avanya-footer" id="site-footer">
      <div className="footer-container">
        {/* 1. Trust & Hospitality Pillars */}
        <div className="footer-pillars-strip">
          <div className="footer-pillar-card">
            <div className="pillar-icon-box">
              <ShieldCheck size={22} />
            </div>
            <div className="pillar-text">
              <h4>Verified Luxury Stays</h4>
              <p>Every home personally inspected for high design & cleanliness.</p>
            </div>
          </div>

          <div className="footer-pillar-card">
            <div className="pillar-icon-box">
              <CreditCard size={22} />
            </div>
            <div className="pillar-text">
              <h4>Secure & Flexible Payments</h4>
              <p>Encrypted 256-bit checkout with zero hidden booking charges.</p>
            </div>
          </div>

          <div className="footer-pillar-card">
            <div className="pillar-icon-box">
              <Headphones size={22} />
            </div>
            <div className="pillar-text">
              <h4>24/7 Dedicated Concierge</h4>
              <p>Direct assistance from reservation to checkout for every guest.</p>
            </div>
          </div>

          <div className="footer-pillar-card">
            <div className="pillar-icon-box">
              <Zap size={22} />
            </div>
            <div className="pillar-text">
              <h4>Instant Booking Sync</h4>
              <p>Real-time calendar verification and instant confirmation.</p>
            </div>
          </div>
        </div>

        {/* 2. Newsletter / VIP Club Banner */}
        <div className="footer-newsletter-wrap">
          <div className="footer-newsletter-card">
            <div className="newsletter-content">
              <span className="newsletter-badge">
                <Sparkles size={14} /> Avanya Privé
              </span>
              <h3>Get secret weekend escapes delivered to your inbox</h3>
              <p>
                Join 45,000+ discerning travelers receiving handpicked villa guides,
                exclusive member rates, and seasonal travel inspiration.
              </p>
            </div>

            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <div className="newsletter-input-box">
                <Mail size={18} className="input-icon" />
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubscribed}
                  required
                />
              </div>
              <button type="submit" className="newsletter-btn" disabled={isSubscribed}>
                {isSubscribed ? (
                  <>
                    <CheckCircle2 size={16} /> Subscribed
                  </>
                ) : (
                  <>
                    Subscribe <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* 3. Main 5-Column Navigation Grid */}
        <div className="footer-main-grid">
          {/* Brand Column */}
          <div className="footer-brand-box">
            <Link to="/" className="footer-brand-header">
              <img
                src={assetUrl("/assets/avanya-logo.svg")}
                alt="AVANYA"
                className="footer-avanya-logo"
              />
            </Link>

            <p className="footer-brand-tagline">
              Find your place. Begin your journey.
            </p>
            <p className="footer-brand-desc">
              India's premier curated vacation home platform. From cliffside mountain
              chalets to sun-drenched coastal villas, we bring you unforgettable private sanctuaries.
            </p>

            <div className="footer-contact-list">
              <a href="mailto:concierge@avanya.com" className="footer-contact-item">
                <Mail size={15} />
                <span>concierge@avanya.com</span>
              </a>
              <a href="tel:+912048607829" className="footer-contact-item">
                <Phone size={15} />
                <span>+91 (020) 4860-STAY (24/7 Concierge)</span>
              </a>
            </div>

            <div className="footer-social-row">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Instagram">
                <Instagram size={17} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Twitter">
                <Twitter size={17} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Facebook">
                <Facebook size={17} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="YouTube">
                <Youtube size={17} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Top Destinations */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Top Destinations</h4>
            <ul className="footer-nav-list">
              <li className="footer-nav-item"><Link to="/?destination=goa">Goa Beachfronts</Link></li>
              <li className="footer-nav-item"><Link to="/?destination=mumbai">Mumbai City Suites</Link></li>
              <li className="footer-nav-item"><Link to="/?destination=bengaluru">Bengaluru Penthouses</Link></li>
              <li className="footer-nav-item"><Link to="/?destination=pune">Pune Country Villas</Link></li>
              <li className="footer-nav-item"><Link to="/?destination=manali">Manali Alpine Stays</Link></li>
              <li className="footer-nav-item"><Link to="/?destination=jaipur">Jaipur Heritage Havelis</Link></li>
            </ul>
          </div>

          {/* Column 3: Experiences & Features */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Experiences</h4>
            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <Link to="/ai-trip-planner">
                  <span>AI Trip Genie</span>
                  <span className="nav-tag-badge ai">AI</span>
                </Link>
              </li>
              <li className="footer-nav-item">
                <Link to="/compare">
                  <span>Compare Stays</span>
                  <span className="nav-tag-badge popular">Popular</span>
                </Link>
              </li>
              <li className="footer-nav-item"><Link to="/wishlist">Saved Wishlists</Link></li>
              <li className="footer-nav-item"><Link to="/accomodation">Exclusive Offers</Link></li>
              <li className="footer-nav-item"><Link to="/">Weekend Gateways</Link></li>
              <li className="footer-nav-item"><Link to="/">Private Pool Villas</Link></li>
            </ul>
          </div>

          {/* Column 4: Hosting with Avanya */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">For Hosts</h4>
            <ul className="footer-nav-list">
              <li className="footer-nav-item">
                <Link to="/accomodationform">
                  <span>List Your Property</span>
                  <span className="nav-tag-badge new">Earn ₹</span>
                </Link>
              </li>
              <li className="footer-nav-item"><a href="#site-footer">Host Cover Protection</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Hosting Resources</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Host Community Forum</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Responsible Tourism</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Superhost Programme</a></li>
            </ul>
          </div>

          {/* Column 5: Support & Trust */}
          <div className="footer-nav-col">
            <h4 className="footer-nav-heading">Support & Safety</h4>
            <ul className="footer-nav-list">
              <li className="footer-nav-item"><a href="#site-footer">Help & Concierge Centre</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Guest Safety Guidelines</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Cancellation & Refunds</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Disability Support</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Report a Concern</a></li>
              <li className="footer-nav-item"><a href="#site-footer">Grievance Redressal</a></li>
            </ul>
          </div>
        </div>

        {/* 4. Trust Badges & Accepted Payments */}
        <div className="footer-trust-row">
          <div className="trust-row-left">
            <span className="trust-pill">
              <ShieldCheck size={16} /> ISO 27001 Certified Security
            </span>
            <span className="trust-pill">
              <CheckCircle2 size={16} /> Verified Host Network
            </span>
            <span className="trust-pill">
              <Sparkles size={16} /> Best Rate Direct Guarantee
            </span>
          </div>

          <div className="trust-row-payments">
            <span className="payment-label">Accepted Payments</span>
            <span className="payment-badge">UPI</span>
            <span className="payment-badge">VISA</span>
            <span className="payment-badge">MASTERCARD</span>
            <span className="payment-badge">RUPAY</span>
            <span className="payment-badge">NET BANKING</span>
            <span className="payment-badge">RAZORPAY 256-BIT</span>
          </div>
        </div>

        {/* 5. Bottom Legal & Localization Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            © {new Date().getFullYear()} AVANYA Luxury Stays Technologies Pvt. Ltd. All rights reserved.
          </p>

          <ul className="footer-legal-links">
            <li><a href="#site-footer">Privacy Policy</a></li>
            <li><a href="#site-footer">Terms of Service</a></li>
            <li><a href="#site-footer">Cookie Settings</a></li>
            <li><a href="#site-footer">Trust &amp; Security</a></li>
            <li><a href="#site-footer">Sitemap</a></li>
          </ul>

          <div className="footer-locale-switches">
            <button
              type="button"
              className="locale-btn"
              onClick={() => setShowLangModal(true)}
              title="Change Language"
            >
              <Globe size={15} />
              <span>
                {currentLang === "hi"
                  ? "हिंदी (IN)"
                  : currentLang === "mr"
                  ? "मराठी (IN)"
                  : "English (IN)"}
              </span>
            </button>

            <button type="button" className="locale-btn" title="Currency">
              <span>₹ INR</span>
            </button>
          </div>
        </div>
      </div>

      {/* Language Switcher Modal */}
      {showLangModal && (
        <div className="language-modal-overlay" onClick={() => setShowLangModal(false)}>
          <div className="language-modal" onClick={(e) => e.stopPropagation()}>
            <div className="language-modal-header">
              <h3>Choose your language</h3>
              <button
                type="button"
                className="language-modal-close"
                onClick={() => setShowLangModal(false)}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>
            <div className="language-options-grid">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`language-opt-btn ${currentLang === lang.code ? "active" : ""}`}
                  onClick={() => {
                    changeLanguage(lang.code);
                    setShowLangModal(false);
                    toast.success(`Language set to ${lang.label}`);
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{lang.label}</span>
                  <span style={{ fontSize: "0.8rem", color: "#8fa097" }}>{lang.region}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;

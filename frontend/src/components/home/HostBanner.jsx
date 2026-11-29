import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const HostBanner = () => {
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const targetLink = isAuthenticated && user ? "/accomodationform" : "/login";

  return (
    <section className="host-banner-section">
      <div className="host-banner-card">
        <div className="host-banner-text">
          <span className="host-badge">Earn with AVANYA</span>
          <h2 className="host-title">Have a property?</h2>
          <p className="host-subtitle">
            List your property on AVANYA and start hosting travelers from around the world.
            Simple onboarding, transparent payouts, and verified guests.
          </p>
          <Link to={targetLink} className="host-cta-btn">
            <span className="material-symbols-outlined">add_business</span>
            List your property
          </Link>
        </div>
        <div className="host-banner-illustration">
          <div className="host-metric-pill">
            <span className="material-symbols-outlined host-metric-icon">shield</span>
            <span>100% Verified Guests</span>
          </div>
          <div className="host-metric-pill">
            <span className="material-symbols-outlined host-metric-icon">payments</span>
            <span>Instant Secure Payouts</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HostBanner;

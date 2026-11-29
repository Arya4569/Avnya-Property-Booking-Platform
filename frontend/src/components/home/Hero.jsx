import React from "react";
import { useDispatch } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";
import Search from "./Search";
import { assetUrl } from "../../utils/assetUrl";

const Hero = () => {
  const dispatch = useDispatch();

  const handleQuickDestination = (city) => {
    dispatch(propertyAction.updateSearchParams({ city }));
    dispatch(getAllProperties());
    const target = document.getElementById("recommended-stays-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${assetUrl("/assets/hero_bg_villa.jpg")})` }}
    >
      <div className="hero-bg-overlay" />

      <div className="hero-content">
        {/* Verified Badge */}
        <div className="hero-badge">
          <span className="material-symbols-outlined hero-badge-icon">check_circle</span>
          <span>VERIFIED STAYS ACROSS INDIA</span>
        </div>

        {/* Hero Headlines */}
        <h1 className="hero-headline">Find your place. Begin your journey.</h1>
        <p className="hero-supporting">
          Comfortable stays. Trusted hosts. Simple booking with AVANYA.
        </p>

        {/* Floating Search Widget */}
        <Search />

        {/* Trending Destinations */}
        <div className="hero-trending-tags">
          <span className="trending-label">Trending:</span>
          {["Goa", "Pune", "Mumbai", "Bengaluru"].map((city) => (
            <button
              key={city}
              type="button"
              className="hero-tag-btn"
              onClick={() => handleQuickDestination(city)}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

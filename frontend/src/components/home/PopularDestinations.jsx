import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";
import { assetUrl } from "../../utils/assetUrl";

const DESTINATIONS = [
  {
    name: "Pune",
    subtitle: "Cultural & IT Hub",
    image: assetUrl("/assets/image1.jpeg"),
    badge: "Popular",
  },
  {
    name: "Mumbai",
    subtitle: "Coastal City & Skylines",
    image: assetUrl("/assets/property3.webp"),
    badge: "Trending",
  },
  {
    name: "Goa",
    subtitle: "Sun, Sand & Beachfronts",
    image: assetUrl("/assets/property5.webp"),
    badge: "Top Choice",
  },
  {
    name: "Bengaluru",
    subtitle: "Garden City & Tech Corridors",
    image: assetUrl("/assets/property7.webp"),
    badge: "Favorite",
  },
  {
    name: "Hyderabad",
    subtitle: "Heritage Forts & Royal Cuisine",
    image: assetUrl("/assets/image5.jpeg"),
    badge: "Culture",
  },
  {
    name: "Nashik",
    subtitle: "Vineyards & Peaceful Hills",
    image: assetUrl("/assets/image8.jpeg"),
    badge: "Relax",
  },
];

const PopularDestinations = () => {
  const dispatch = useDispatch();
  const { searchParams } = useSelector((state) => state.properties);
  const currentCity = searchParams?.city || "";

  const handleSelectDestination = (cityName) => {
    // Toggle: if already selected, clear it; otherwise set it
    const newCity = currentCity.toLowerCase() === cityName.toLowerCase() ? "" : cityName;
    dispatch(propertyAction.updateSearchParams({ city: newCity }));
    dispatch(getAllProperties());

    const target = document.getElementById("recommended-stays-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="destinations-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Explore popular destinations</h2>
          <p className="section-subtitle">
            Discover top-rated vacation homes, luxury flats, and serene villas across India
          </p>
        </div>
        {currentCity && (
          <button
            type="button"
            className="clear-destination-btn"
            onClick={() => handleSelectDestination(currentCity)}
          >
            <span className="material-symbols-outlined">close</span>
            Clear filter ({currentCity})
          </button>
        )}
      </div>

      <div className="destinations-grid">
        {DESTINATIONS.map((dest) => {
          const isSelected =
            currentCity.toLowerCase() === dest.name.toLowerCase();
          return (
            <div
              key={dest.name}
              className={`destination-card ${isSelected ? "selected" : ""}`}
              onClick={() => handleSelectDestination(dest.name)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleSelectDestination(dest.name);
                }
              }}
            >
              <div className="destination-img-wrapper">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="destination-img"
                  loading="lazy"
                />
                <span className="destination-badge">{dest.badge}</span>
              </div>
              <div className="destination-info">
                <h3 className="destination-name">{dest.name}</h3>
                <p className="destination-subtitle">{dest.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PopularDestinations;

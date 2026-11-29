import React from "react";
import "./NearbyPlaces.css";

const getCategoryIcon = (category) => {
  switch (category?.toLowerCase()) {
    case "restaurant":
      return "restaurant";
    case "hospital":
      return "local_hospital";
    case "store":
      return "shopping_bag";
    case "transport":
      return "directions_subway";
    case "attraction":
      return "attractions";
    default:
      return "near_me";
  }
};

const NearbyPlaces = ({ places }) => {
  if (!places || places.length === 0) return null;

  return (
    <div className="nearby-places-container my-4">
      <h3 className="nearby-title">
        <span className="material-symbols-outlined me-2 text-success">explore</span>
        Nearby Places & Connectivity
      </h3>
      <p className="text-muted small mb-3">
        Essential transit, dining, healthcare, and attractions within walking or short driving distance.
      </p>

      <div className="nearby-grid">
        {places.map((place, idx) => (
          <div key={idx} className="nearby-item-card">
            <div className={`nearby-icon-wrap ${place.category}`}>
              <span className="material-symbols-outlined">
                {getCategoryIcon(place.category)}
              </span>
            </div>
            <div className="nearby-item-info">
              <div className="nearby-item-name">{place.name}</div>
              <div className="nearby-item-category">
                {place.category?.toUpperCase()} · <strong>{place.distance}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NearbyPlaces;

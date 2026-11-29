import React from "react";

const PropertySkeleton = ({ count = 8 }) => {
  return (
    <div className="propertylist skeleton-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="property-skeleton-card">
          <div className="skeleton-image shimmer"></div>
          <div className="skeleton-details">
            <div className="skeleton-line shimmer title-line"></div>
            <div className="skeleton-line shimmer subtitle-line"></div>
            <div className="skeleton-line shimmer price-line"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PropertySkeleton;

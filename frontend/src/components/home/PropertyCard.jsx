import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlistItem } from "../../store/Wishlist/wishlist-action";
import { compareActions } from "../../store/Compare/compare-slice";
import { useTranslation } from "../../utils/LanguageContext";
import { assetUrl } from "../../utils/assetUrl";

const PropertyCard = ({
  id,
  image,
  name,
  city,
  stateName,
  area,
  price,
  propertyType,
  maximumGuest,
  description,
  rating,
  reviewCount,
  deal,
  verificationStatus,
  property,
}) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const { items: compareItems } = useSelector((state) => state.compare);
  const { t } = useTranslation();

  const isFavorited = wishlistItems.includes(id);
  const isCompared = compareItems.some((p) => p._id === id);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) return;
    dispatch(toggleWishlistItem(id));
  };

  const toggleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const propObj = property || {
      _id: id,
      propertyName: name,
      price,
      propertyType,
      maximumGuest,
      rating,
      reviewCount,
      address: { city, state: stateName, area },
      images: [{ url: image }],
      deal,
      verificationStatus,
    };
    dispatch(compareActions.toggleCompare(propObj));
  };

  const formattedLocation = [area, city, stateName].filter(Boolean).join(", ");
  const fallbackImage = assetUrl(image || "/assets/image1.jpeg");
  const displayRating = rating > 0 ? rating.toFixed(1) : null;

  // Price transparency breakdown calculation
  const estTaxesAndFees = Math.round(price * 0.17 + 300);
  const estTotal = price + estTaxesAndFees;

  return (
    <div className="property-card-container">
      <Link to={`/propertylist/${id}`} className="property-card-link">
        <figure className="property modern-property-card">
          <div className="property-image-wrapper">
            <img
              src={fallbackImage}
              alt={name}
              className="property-img"
              loading="lazy"
              onError={(e) => {
                e.target.src = assetUrl("/assets/image1.jpeg");
              }}
            />

            {/* Badges Overlay */}
            <div className="card-top-badges">
              {deal?.isActive && (
                <span className="card-deal-badge">
                  🔥 {deal.tag || `${deal.discountPercent}% OFF`}
                </span>
              )}
              {verificationStatus === "verified" && (
                <span className="card-verified-badge" title="Verified by AVANYA">
                  <span className="material-symbols-outlined fs-6">verified</span>
                  Verified
                </span>
              )}
            </div>

            {propertyType && (
              <span className="property-type-pill">{propertyType}</span>
            )}

            {/* Action buttons overlay */}
            <div className="card-action-overlay-buttons">
              {/* Compare Button */}
              <button
                type="button"
                className={`compare-card-btn ${isCompared ? "active" : ""}`}
                onClick={toggleCompare}
                title={isCompared ? "Remove from compare" : "Add to compare"}
                aria-label="Toggle compare"
              >
                <span className="material-symbols-outlined">
                  {isCompared ? "compare" : "compare_arrows"}
                </span>
              </button>

              {/* Wishlist Button */}
              <button
                type="button"
                className={`favorite-btn ${isFavorited ? "favorited" : ""}`}
                onClick={toggleFavorite}
                title={isFavorited ? "Remove from wishlist" : "Save to wishlist"}
                aria-label={isFavorited ? "Remove from wishlist" : "Save to wishlist"}
              >
                <span className="material-symbols-outlined favorite-icon">
                  {isFavorited ? "favorite" : "favorite_border"}
                </span>
              </button>
            </div>
          </div>

          <div className="property-card-body">
            <div className="card-top-row">
              <span className="card-location">
                <span className="material-symbols-outlined location-pin-icon">
                  location_on
                </span>
                {formattedLocation}
              </span>
              {displayRating && (
                <span className="card-rating">
                  <span className="material-symbols-outlined star-icon">star</span>
                  {displayRating}
                  {reviewCount > 0 && (
                    <span className="review-count">({reviewCount})</span>
                  )}
                </span>
              )}
            </div>

            <h4 className="property-card-title" title={name}>
              {name}
            </h4>

            {description && (
              <p className="property-card-desc">
                {description.length > 75
                  ? `${description.slice(0, 75)}...`
                  : description}
              </p>
            )}

            <div className="property-card-footer">
              <span className="property-guests-tag">
                <span className="material-symbols-outlined guests-icon">group</span>
                Up to {maximumGuest || 2} {t("maxGuests")}
              </span>
              <div
                className="property-price-tag price-tooltip-trigger"
                title={`Base: ₹${price} + Fees & GST: ₹${estTaxesAndFees} = Est. ₹${estTotal}/night`}
              >
                <span className="price-currency">₹{price?.toLocaleString("en-IN")}</span>
                <span className="price-period"> {t("perNight")}</span>
              </div>
            </div>
          </div>
        </figure>
      </Link>
    </div>
  );
};

export default PropertyCard;

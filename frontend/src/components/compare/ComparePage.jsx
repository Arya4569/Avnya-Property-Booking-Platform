import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { compareActions } from "../../store/Compare/compare-slice";
import { useTranslation } from "../../utils/LanguageContext";
import { assetUrl } from "../../utils/assetUrl";
import "./Compare.css";

const amenitiesToCheck = [
  { name: "Wifi", label: "Wi-Fi", icon: "wifi" },
  { name: "Kitchen", label: "Kitchen", icon: "soup_kitchen" },
  { name: "Ac", label: "Air Conditioning", icon: "ac_unit" },
  { name: "Pool", label: "Swimming Pool", icon: "pool" },
  { name: "Free Parking", label: "Free Parking", icon: "local_parking" },
  { name: "Washing Machine", label: "Washing Machine", icon: "local_laundry_service" },
  { name: "Tv", label: "Smart TV", icon: "tv" },
  { name: "Pet Friendly", label: "Pet Friendly", icon: "pets" },
  { name: "Gym", label: "Gym Access", icon: "fitness_center" },
];

const ComparePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.compare);
  const { t } = useTranslation();

  const hasAmenity = (property, amenityName) => {
    if (!property.amenities || !Array.isArray(property.amenities)) return false;
    return property.amenities.some(
      (a) =>
        a.name?.toLowerCase() === amenityName.toLowerCase() ||
        a.name?.toLowerCase().includes(amenityName.toLowerCase())
    );
  };

  const lowestPrice =
    items.length >= 2
      ? Math.min(...items.map((p) => (typeof p.price === "number" ? p.price : Infinity)))
      : null;

  return (
    <div className="compare-page-wrapper">
      <div className="container">
        {/* Header Section */}
        <div className="compare-page-header">
          <button
            type="button"
            className="compare-back-btn"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined fs-6">arrow_back</span>
            <span>Back</span>
          </button>

          <div className="compare-page-title-row">
            <div>
              <h1 className="compare-page-title">{t("compareTitle")}</h1>
              <p className="compare-page-subtitle">
                {t("compareSubtitle")} {items.length > 0 && `(Comparing ${items.length} of 4 stays)`}
              </p>
            </div>
            {items.length > 0 && (
              <button
                type="button"
                className="compare-clear-btn border px-3 py-2"
                onClick={() => dispatch(compareActions.clearCompare())}
              >
                <span className="material-symbols-outlined fs-6 align-middle me-1">delete_outline</span>
                <span>{t("clearAll")}</span>
              </button>
            )}
          </div>
        </div>

        {/* Content Section */}
        {items.length < 2 ? (
          <div className="compare-empty-container">
            <div className="empty-icon-circle">
              <span className="material-symbols-outlined">compare_arrows</span>
            </div>
            <h3 className="fw-bold mb-2">{t("emptyCompare")}</h3>
            <p className="text-muted mb-4 mx-auto" style={{ maxWidth: "480px" }}>
              Explore our verified villas, homestays, and apartments and click the compare icon on any property to compare features side by side.
            </p>
            <Link to="/" className="compare-empty-btn">
              <span>Explore Stays</span>
              <span className="material-symbols-outlined fs-6">arrow_forward</span>
            </Link>
          </div>
        ) : (
          <div className="compare-page-card">
            <div className="compare-table-wrapper">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th className="feature-col-header">
                      <span>Property Details</span>
                    </th>
                    {items.map((prop) => {
                      const isBestPrice = lowestPrice && prop.price === lowestPrice;
                      return (
                        <th key={prop._id} className="property-col-header">
                          <div className="prop-header-card">
                            <button
                              type="button"
                              className="table-remove-btn"
                              onClick={() => dispatch(compareActions.removeFromCompare(prop._id))}
                              title="Remove from comparison"
                              aria-label={`Remove ${prop.propertyName}`}
                            >
                              <span className="material-symbols-outlined">close</span>
                            </button>
                            <div className="prop-header-img-wrapper">
                              <img
                                src={
                                  assetUrl(prop.images?.[0]?.url) ||
                                  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"
                                }
                                alt={prop.propertyName}
                                className="prop-header-img"
                                loading="lazy"
                              />
                            </div>
                            <h4 className="prop-header-title" title={prop.propertyName}>
                              {prop.propertyName}
                            </h4>
                            <div className="prop-header-price">
                              <span className="price-amount">
                                ₹{prop.price?.toLocaleString("en-IN")}
                              </span>
                              <span className="price-unit"> {t("perNight")}</span>
                              {isBestPrice && (
                                <span className="deal-pill-tag ms-1">Best Value</span>
                              )}
                            </div>
                            <Link
                              to={`/propertylist/${prop._id}`}
                              className="prop-header-view-btn"
                            >
                              <span>View Details</span>
                              <span className="material-symbols-outlined fs-6 ms-1">arrow_forward</span>
                            </Link>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {/* CATEGORY: OVERVIEW */}
                  <tr className="section-divider-row">
                    <td colSpan={items.length + 1}>
                      <span className="section-divider-badge">
                        <span className="material-symbols-outlined fs-6">analytics</span>
                        Overview & Highlights
                      </span>
                    </td>
                  </tr>

                  {/* Rating */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">star</span>
                      <span>Rating & Reviews</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        <div className="d-flex align-items-center gap-2">
                          <span className="rating-badge-pill">
                            ★ {p.rating ? p.rating.toFixed(1) : "New"}
                          </span>
                          <span className="text-muted small">
                            ({p.reviewCount || 0} reviews)
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Host Status */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">verified</span>
                      <span>Host Status</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        {p.verificationStatus === "verified" ? (
                          <span className="verified-badge-pill">
                            <span className="material-symbols-outlined fs-6">verified</span> Verified Stay
                          </span>
                        ) : (
                          <span className="unverified-badge-pill">Standard Stay</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Deals */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">local_offer</span>
                      <span>Active Deals</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        {p.deal?.isActive ? (
                          <span className="deal-pill-tag">
                            🔥 {p.deal.tag} ({p.deal.discountPercent}% OFF)
                          </span>
                        ) : (
                          <span className="text-muted small">Standard rate</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* CATEGORY: SPECIFICATIONS */}
                  <tr className="section-divider-row">
                    <td colSpan={items.length + 1}>
                      <span className="section-divider-badge">
                        <span className="material-symbols-outlined fs-6">home</span>
                        Space & Specifications
                      </span>
                    </td>
                  </tr>

                  {/* Property & Room Type */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">apartment</span>
                      <span>Type</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        <strong>{p.propertyType || "Stay"}</strong>
                        <div className="text-muted small">{p.roomType || "Entire Home"}</div>
                      </td>
                    ))}
                  </tr>

                  {/* Capacity */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">group</span>
                      <span>Capacity</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        <div><strong>{p.maximumGuest} Guests</strong></div>
                        <div className="text-muted small">
                          {p.bedrooms || 1} {t("bedrooms")} · {p.bathrooms || 1} {t("bathrooms")}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Location */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">location_on</span>
                      <span>Location</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        <div><strong>{p.address?.area || p.address?.city}</strong></div>
                        <div className="text-muted small">
                          {p.address?.city?.toUpperCase()}, {p.address?.state || "India"}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* CATEGORY: AMENITIES */}
                  <tr className="section-divider-row">
                    <td colSpan={items.length + 1}>
                      <span className="section-divider-badge">
                        <span className="material-symbols-outlined fs-6">checklist</span>
                        Key Amenities Comparison
                      </span>
                    </td>
                  </tr>

                  {amenitiesToCheck.map((amenity) => (
                    <tr key={amenity.name}>
                      <td className="row-label">
                        <span className="material-symbols-outlined">{amenity.icon}</span>
                        <span>{amenity.label}</span>
                      </td>
                      {items.map((p) => {
                        const available = hasAmenity(p, amenity.name);
                        return (
                          <td key={p._id} className="row-val">
                            {available ? (
                              <span className="amenity-pill-yes">
                                <span className="material-symbols-outlined">check</span>
                                <span>Included</span>
                              </span>
                            ) : (
                              <span className="amenity-pill-no">
                                <span className="material-symbols-outlined">remove</span>
                                <span>Not available</span>
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* CATEGORY: POLICIES */}
                  <tr className="section-divider-row">
                    <td colSpan={items.length + 1}>
                      <span className="section-divider-badge">
                        <span className="material-symbols-outlined fs-6">policy</span>
                        Policies & Reservation
                      </span>
                    </td>
                  </tr>

                  {/* Policy */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">verified_user</span>
                      <span>Cancellation</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val small">
                        {p.cancellationPolicy || "Flexible: Full refund up to 48 hrs before check-in"}
                      </td>
                    ))}
                  </tr>

                  {/* Action CTA */}
                  <tr>
                    <td className="row-label">
                      <span className="material-symbols-outlined">bookmark_add</span>
                      <span>Instant Reserve</span>
                    </td>
                    {items.map((p) => (
                      <td key={p._id} className="row-val">
                        <Link
                          to={`/payment/${p._id}`}
                          className="btn-reserve-compare"
                        >
                          <span>Book Now</span>
                          <span className="material-symbols-outlined fs-6">calendar_month</span>
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparePage;

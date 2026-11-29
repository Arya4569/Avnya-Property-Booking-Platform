import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { compareActions } from "../../store/Compare/compare-slice";
import { useTranslation } from "../../utils/LanguageContext";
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

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <button
            type="button"
            className="btn btn-link text-decoration-none text-muted p-0 mb-2 d-flex align-items-center gap-1"
            onClick={() => navigate(-1)}
          >
            <span className="material-symbols-outlined">arrow_back</span>
            <span>Back</span>
          </button>
          <h1 className="h3 fw-bold text-dark mb-1">{t("compareTitle")}</h1>
          <p className="text-muted mb-0">{t("compareSubtitle")}</p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => dispatch(compareActions.clearCompare())}
          >
            {t("clearAll")}
          </button>
        )}
      </div>

      {items.length < 2 ? (
        <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-4">
          <span className="material-symbols-outlined display-3 text-success mb-3">
            compare_arrows
          </span>
          <h4 className="fw-bold">{t("emptyCompare")}</h4>
          <p className="text-muted mb-4">
            Browse through our verified stays and click "Add to Compare" to evaluate properties side by side.
          </p>
          <Link to="/" className="btn btn-success px-4 py-2 rounded-pill fw-bold">
            Explore Stays
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-4 shadow-sm border overflow-hidden p-3">
          <div className="compare-table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="feature-col-header">Property Details</th>
                  {items.map((prop) => (
                    <th key={prop._id} className="property-col-header">
                      <div className="prop-header-card">
                        <button
                          type="button"
                          className="table-remove-btn"
                          onClick={() => dispatch(compareActions.removeFromCompare(prop._id))}
                          title="Remove from comparison"
                        >
                          <span className="material-symbols-outlined">close</span>
                        </button>
                        <img
                          src={
                            prop.images?.[0]?.url ||
                            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6"
                          }
                          alt={prop.propertyName}
                          className="prop-header-img"
                        />
                        <h4 className="prop-header-title">{prop.propertyName}</h4>
                        <div className="prop-header-price">
                          <span className="price-amount">
                            ₹{prop.price?.toLocaleString("en-IN")}
                          </span>
                          <span className="price-unit"> {t("perNight")}</span>
                        </div>
                        <Link
                          to={`/propertylist/${prop._id}`}
                          className="prop-header-view-btn"
                        >
                          View Details
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Rating */}
                <tr>
                  <td className="row-label">
                    <span className="material-symbols-outlined me-1">star</span> Rating & Reviews
                  </td>
                  {items.map((p) => (
                    <td key={p._id} className="row-val">
                      <span className="rating-badge">★ {p.rating ? p.rating.toFixed(1) : "New"}</span>
                      <span className="text-muted ms-1">({p.reviewCount || 0} reviews)</span>
                    </td>
                  ))}
                </tr>

                {/* Property & Room Type */}
                <tr>
                  <td className="row-label">
                    <span className="material-symbols-outlined me-1">home</span> Type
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
                    <span className="material-symbols-outlined me-1">group</span> Capacity
                  </td>
                  {items.map((p) => (
                    <td key={p._id} className="row-val">
                      <div>{p.maximumGuest} Guests</div>
                      <div className="text-muted small">
                        {p.bedrooms || 1} {t("bedrooms")} · {p.bathrooms || 1} {t("bathrooms")}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Location */}
                <tr>
                  <td className="row-label">
                    <span className="material-symbols-outlined me-1">location_on</span> Location
                  </td>
                  {items.map((p) => (
                    <td key={p._id} className="row-val">
                      <div>{p.address?.area || p.address?.city}</div>
                      <div className="text-muted small">
                        {p.address?.city?.toUpperCase()}, {p.address?.state || "India"}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Status */}
                <tr>
                  <td className="row-label">
                    <span className="material-symbols-outlined me-1">verified</span> Status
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
                    <span className="material-symbols-outlined me-1">local_offer</span> Deals
                  </td>
                  {items.map((p) => (
                    <td key={p._id} className="row-val">
                      {p.deal?.isActive ? (
                        <span className="deal-pill-tag">
                          🔥 {p.deal.tag} ({p.deal.discountPercent}% OFF)
                        </span>
                      ) : (
                        <span className="text-muted">Standard rate</span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Section divider */}
                <tr className="section-divider-row">
                  <td colSpan={items.length + 1}>
                    <strong>Key Amenities Comparison</strong>
                  </td>
                </tr>

                {amenitiesToCheck.map((amenity) => (
                  <tr key={amenity.name}>
                    <td className="row-label">
                      <span className="material-symbols-outlined me-1">{amenity.icon}</span>
                      {amenity.label}
                    </td>
                    {items.map((p) => {
                      const available = hasAmenity(p, amenity.name);
                      return (
                        <td key={p._id} className="row-val">
                          {available ? (
                            <span className="amenity-check yes">
                              <span className="material-symbols-outlined">check_circle</span> Yes
                            </span>
                          ) : (
                            <span className="amenity-check no">
                              <span className="material-symbols-outlined">cancel</span> No
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {/* Policy */}
                <tr>
                  <td className="row-label">
                    <span className="material-symbols-outlined me-1">policy</span> Cancellation
                  </td>
                  {items.map((p) => (
                    <td key={p._id} className="row-val small">
                      {p.cancellationPolicy || "Flexible: Full refund up to 48 hrs before check-in"}
                    </td>
                  ))}
                </tr>

                {/* Action CTA */}
                <tr>
                  <td className="row-label">Reserve</td>
                  {items.map((p) => (
                    <td key={p._id} className="row-val">
                      <Link
                        to={`/payment/${p._id}`}
                        className="btn-reserve-compare"
                      >
                        Book Now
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
  );
};

export default ComparePage;

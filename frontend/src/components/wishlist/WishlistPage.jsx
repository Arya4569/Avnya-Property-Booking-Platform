import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import PropertyCard from "../home/PropertyCard";
import PropertySkeleton from "../home/PropertySkeleton";
import { fetchWishlist } from "../../store/Wishlist/wishlist-action";
import "../../css/Home.css";

const WishlistPage = () => {
  const dispatch = useDispatch();
  const { properties, loading, error } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  return (
    <div className="home-page-wrapper" style={{ padding: "2rem 1.5rem", minHeight: "80vh" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 className="section-title" style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
            Your Wishlist
          </h1>
          <p className="section-subtitle">
            {properties.length > 0
              ? `${properties.length} saved stay${properties.length > 1 ? "s" : ""}`
              : "Keep track of stays you love and plan your next getaway."}
          </p>
        </div>

        {loading && <PropertySkeleton count={4} />}

        {!loading && error && (
          <div className="error-banner">
            <span className="material-symbols-outlined error-icon">error</span>
            <div className="error-text">
              <h4>Unable to load wishlist</h4>
              <p>{error}</p>
            </div>
            <button
              type="button"
              className="retry-btn"
              onClick={() => dispatch(fetchWishlist())}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {properties.length > 0 ? (
              <div className="propertylist">
                {properties.map((property) => (
                  <PropertyCard
                    key={property._id}
                    id={property._id}
                    image={property.images?.[0]?.url}
                    name={property.propertyName}
                    city={property.address?.city}
                    stateName={property.address?.state}
                    area={property.address?.area}
                    price={property.price}
                    propertyType={property.propertyType}
                    maximumGuest={property.maximumGuest}
                    description={property.description}
                    rating={property.rating || 0}
                    reviewCount={property.reviewCount || 0}
                  />
                ))}
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "4rem 2rem",
                  background: "var(--surface)",
                  borderRadius: "var(--radius-xl)",
                  border: "1px border var(--border-light)",
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{
                    fontSize: "4rem",
                    color: "var(--primary)",
                    marginBottom: "1rem",
                  }}
                >
                  favorite_border
                </span>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                  Your wishlist is empty
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
                  Explore stays around India and tap the heart icon to save your favorites.
                </p>
                <Link
                  to="/"
                  className="trip-genie-cta-btn"
                  style={{ display: "inline-flex", textDecoration: "none" }}
                >
                  <span className="material-symbols-outlined">search</span>
                  Explore AVANYA Stays
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;

import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import "../../css/Home.css";

import { useDispatch, useSelector } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";
import { useTranslation } from "../../utils/LanguageContext";

import Hero from "./Hero";
import PopularDestinations from "./PopularDestinations";
import QuickFilters from "./QuickFilters";
import PropertySkeleton from "./PropertySkeleton";
import EmptyState from "./EmptyState";
import HostBanner from "./HostBanner";
import PropertyCard from "./PropertyCard";
import MapSearch from "./MapSearch";
import DiscoverySections from "./DiscoverySections";
import CompareBar from "../compare/CompareBar";
import CompareModal from "../compare/CompareModal";

const PropertyList = () => {
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' | 'map'
  const [activePropertyId, setActivePropertyId] = useState(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const dispatch = useDispatch();
  const { properties, totalProperties, loading, error, searchParams } =
    useSelector((state) => state.properties);
  const { t } = useTranslation();

  const lastPage = Math.max(1, Math.ceil((totalProperties || 0) / 12));
  const propertyListRef = useRef(null);

  useEffect(() => {
    dispatch(propertyAction.updateSearchParams({ page }));
    dispatch(getAllProperties());
  }, [page, dispatch]);

  useEffect(() => {
    if (propertyListRef.current && properties && properties.length > 0 && viewMode === "grid") {
      gsap.fromTo(
        propertyListRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.06,
          ease: "power2.out",
        }
      );
    }
  }, [properties, viewMode]);

  const activeCity = searchParams?.city || "";
  const isSearchActive =
    Boolean(activeCity) ||
    Boolean(searchParams?.guests) ||
    Boolean(searchParams?.propertyType) ||
    Boolean(searchParams?.maxPrice);

  return (
    <div className="home-page-wrapper">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Explore Popular Destinations */}
      <PopularDestinations />

      {/* 3. Recommended Stays Section */}
      <section
        id="recommended-stays-section"
        className="recommended-stays-section"
      >
        <div className="recommended-stays-header">
          <div className="d-flex align-items-center justify-content-between w-100 flex-wrap gap-3">
            <div>
              <h2 className="section-title">
                {activeCity ? `Stays in ${activeCity}` : t("recommendedStays")}
              </h2>
              <p className="section-subtitle">
                {activeCity
                  ? `Showing verified accommodations available in ${activeCity}`
                  : "Handpicked, comfortable accommodations verified by AVANYA"}
              </p>
            </div>

            {/* View Mode Toggle (Grid vs Map) */}
            <div className="view-mode-toggle-group">
              <button
                type="button"
                className={`view-mode-btn ${viewMode === "grid" ? "active" : ""}`}
                onClick={() => setViewMode("grid")}
                title="Grid view"
              >
                <span className="material-symbols-outlined">grid_view</span>
                <span>{t("showList")}</span>
              </button>
              <button
                type="button"
                className={`view-mode-btn ${viewMode === "map" ? "active" : ""}`}
                onClick={() => setViewMode("map")}
                title="Interactive Map view"
              >
                <span className="material-symbols-outlined">map</span>
                <span>{t("showMap")}</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills */}
          <QuickFilters />
        </div>

        {/* Loading State */}
        {loading && <PropertySkeleton count={8} />}

        {/* Error State */}
        {!loading && error && (
          <div className="error-banner">
            <span className="material-symbols-outlined error-icon">error</span>
            <div className="error-text">
              <h4>Unable to load stays right now</h4>
              <p>Please check your connection or try again.</p>
            </div>
            <button
              type="button"
              className="retry-btn"
              onClick={() => dispatch(getAllProperties())}
            >
              Retry
            </button>
          </div>
        )}

        {/* Loaded Content */}
        {!loading && !error && (
          <>
            {properties && properties.length > 0 ? (
              viewMode === "map" ? (
                /* Dual Pane Split Map View */
                <div className="split-map-view-container">
                  <div className="split-list-pane">
                    <div className="split-property-grid">
                      {properties.map((property) => (
                        <div
                          key={property._id}
                          className={`split-card-wrapper ${
                            activePropertyId === property._id ? "active-hover-card" : ""
                          }`}
                          onMouseEnter={() => setActivePropertyId(property._id)}
                          onMouseLeave={() => setActivePropertyId(null)}
                        >
                          <PropertyCard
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
                            deal={property.deal}
                            verificationStatus={property.verificationStatus}
                            property={property}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="split-map-pane">
                    <div className="sticky-map-wrapper">
                      <MapSearch
                        properties={properties}
                        activePropertyId={activePropertyId}
                        onSelectProperty={(id) => setActivePropertyId(id)}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Regular Grid View */
                <div className="propertylist" ref={propertyListRef}>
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
                      deal={property.deal}
                      verificationStatus={property.verificationStatus}
                      property={property}
                    />
                  ))}
                </div>
              )
            ) : (
              <EmptyState isSearchActive={isSearchActive} />
            )}

            {/* Pagination */}
            {properties && properties.length > 0 && totalProperties > 12 && (
              <div className="pagination">
                <button
                  type="button"
                  className="previous_btn"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1}
                  aria-label="Previous page"
                >
                  <span className="material-symbols-outlined">
                    arrow_back_ios_new
                  </span>
                </button>

                <span className="pagination-info">
                  Page {page} of {lastPage}
                </span>

                <button
                  type="button"
                  className="next_btn"
                  onClick={() => setPage((prev) => prev + 1)}
                  disabled={page >= lastPage}
                  aria-label="Next page"
                >
                  <span className="material-symbols-outlined">
                    arrow_forward_ios
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Floating Mobile Toggle Button */}
      <button
        type="button"
        className="mobile-view-toggle-btn d-md-none"
        onClick={() => setViewMode((prev) => (prev === "grid" ? "map" : "grid"))}
      >
        <span className="material-symbols-outlined">
          {viewMode === "grid" ? "map" : "view_list"}
        </span>
        <span>{viewMode === "grid" ? t("showMap") : t("showList")}</span>
      </button>

      {/* Curated Discovery Sections (Recently Viewed, Deals, Trending, Budget) */}
      {!loading && properties && properties.length > 0 && (
        <DiscoverySections allProperties={properties} />
      )}

      {/* 4. Trip Genie CTA */}
      <section className="trip-genie-cta-section">
        <div className="trip-genie-cta-card">
          <div className="trip-genie-cta-text">
            <span className="trip-genie-cta-badge">
              <span className="material-symbols-outlined">auto_awesome</span>
              AI-Powered
            </span>
            <h2>Let Trip Genie plan your perfect vacation</h2>
            <p>
              Tell us your destination, budget, and interests — our AI creates a 
              personalized day-by-day itinerary with AVANYA stays that fit your budget.
            </p>
            <Link to="/ai-trip-planner" className="trip-genie-cta-btn">
              <span className="material-symbols-outlined">auto_awesome</span>
              Try Trip Genie
            </Link>
          </div>
          <div className="trip-genie-cta-visual">
            <div className="trip-genie-feature">
              <span className="material-symbols-outlined">calendar_month</span>
              <span>Day-by-day itinerary</span>
            </div>
            <div className="trip-genie-feature">
              <span className="material-symbols-outlined">savings</span>
              <span>Budget-optimized</span>
            </div>
            <div className="trip-genie-feature">
              <span className="material-symbols-outlined">hotel</span>
              <span>Real AVANYA stays</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose AVANYA */}
      <section className="why-choose-section">
        <h2 className="section-title" style={{ textAlign: "center" }}>Why choose AVANYA?</h2>
        <p className="section-subtitle" style={{ textAlign: "center", marginBottom: "2rem" }}>
          Trusted by thousands of travelers across India
        </p>
        <div className="why-choose-grid">
          <div className="why-choose-card">
            <span className="material-symbols-outlined why-icon">verified_user</span>
            <h3>Verified Properties</h3>
            <p>Every listing is reviewed and verified by our team before going live.</p>
          </div>
          <div className="why-choose-card">
            <span className="material-symbols-outlined why-icon">support_agent</span>
            <h3>24/7 Support</h3>
            <p>Our support team is always available to help you before, during, and after your trip.</p>
          </div>
          <div className="why-choose-card">
            <span className="material-symbols-outlined why-icon">lock</span>
            <h3>Secure Payments</h3>
            <p>All transactions are encrypted and secured. Pay with confidence every time.</p>
          </div>
          <div className="why-choose-card">
            <span className="material-symbols-outlined why-icon">money_off</span>
            <h3>Best Price Guarantee</h3>
            <p>Find a lower price elsewhere? We will match it. No questions asked.</p>
          </div>
        </div>
      </section>

      {/* 6. Host CTA Banner */}
      <HostBanner />

      {/* Floating Property Comparison Bar */}
      <CompareBar onOpenModal={() => setIsCompareModalOpen(true)} />

      {/* Side-by-side Comparison Modal */}
      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
      />
    </div>
  );
};

export default PropertyList;

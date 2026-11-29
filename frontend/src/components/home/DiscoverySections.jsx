import React, { useMemo } from "react";
import PropertyCard from "./PropertyCard";
import { useTranslation } from "../../utils/LanguageContext";
import "./DiscoverySections.css";

const DiscoverySections = ({ allProperties }) => {
  const { t } = useTranslation();

  // Get recently viewed IDs from localStorage
  const recentlyViewedProperties = useMemo(() => {
    try {
      const stored = localStorage.getItem("avanya_recently_viewed") || localStorage.getItem("homelyhub_recently_viewed");
      if (!stored) return [];
      const ids = JSON.parse(stored);
      if (!Array.isArray(ids) || !allProperties) return [];
      return ids
        .map((id) => allProperties.find((p) => p._id === id))
        .filter(Boolean)
        .slice(0, 6);
    } catch (e) {
      return [];
    }
  }, [allProperties]);

  // Weekend & Seasonal Deals
  const dealProperties = useMemo(() => {
    if (!allProperties) return [];
    return allProperties.filter((p) => p.deal?.isActive).slice(0, 6);
  }, [allProperties]);

  // Trending stays (rating >= 4.5 or high review count)
  const trendingProperties = useMemo(() => {
    if (!allProperties) return [];
    return [...allProperties]
      .sort((a, b) => (b.rating || 0) * (b.reviewCount || 1) - (a.rating || 0) * (a.reviewCount || 1))
      .slice(0, 6);
  }, [allProperties]);

  // Budget-friendly stays
  const budgetProperties = useMemo(() => {
    if (!allProperties) return [];
    return allProperties.filter((p) => p.price <= 3000).slice(0, 6);
  }, [allProperties]);

  return (
    <div className="discovery-sections-wrapper">
      {/* 1. Recently Viewed Stays (if user viewed any) */}
      {recentlyViewedProperties.length > 0 && (
        <section className="discovery-section">
          <div className="discovery-section-header">
            <div>
              <h3 className="discovery-title">
                <span className="material-symbols-outlined header-icon">history</span>
                {t("recentlyViewed")}
              </h3>
              <p className="discovery-subtitle">Stays you checked out recently</p>
            </div>
          </div>
          <div className="discovery-grid">
            {recentlyViewedProperties.map((prop) => (
              <PropertyCard
                key={prop._id}
                id={prop._id}
                image={prop.images?.[0]?.url}
                name={prop.propertyName}
                city={prop.address?.city}
                stateName={prop.address?.state}
                area={prop.address?.area}
                price={prop.price}
                propertyType={prop.propertyType}
                maximumGuest={prop.maximumGuest}
                description={prop.description}
                rating={prop.rating}
                reviewCount={prop.reviewCount}
                deal={prop.deal}
                verificationStatus={prop.verificationStatus}
                property={prop}
              />
            ))}
          </div>
        </section>
      )}

      {/* 2. Weekend & Seasonal Deals */}
      {dealProperties.length > 0 && (
        <section className="discovery-section deals-highlight-section">
          <div className="discovery-section-header">
            <div>
              <h3 className="discovery-title">
                <span className="material-symbols-outlined header-icon deals-fire">local_fire_department</span>
                {t("weekendDeals")}
              </h3>
              <p className="discovery-subtitle">Exclusive limited-time promotions verified by AVANYA</p>
            </div>
          </div>
          <div className="discovery-grid">
            {dealProperties.map((prop) => (
              <PropertyCard
                key={prop._id}
                id={prop._id}
                image={prop.images?.[0]?.url}
                name={prop.propertyName}
                city={prop.address?.city}
                stateName={prop.address?.state}
                area={prop.address?.area}
                price={prop.price}
                propertyType={prop.propertyType}
                maximumGuest={prop.maximumGuest}
                description={prop.description}
                rating={prop.rating}
                reviewCount={prop.reviewCount}
                deal={prop.deal}
                verificationStatus={prop.verificationStatus}
                property={prop}
              />
            ))}
          </div>
        </section>
      )}

      {/* 3. Trending Stays */}
      {trendingProperties.length > 0 && (
        <section className="discovery-section">
          <div className="discovery-section-header">
            <div>
              <h3 className="discovery-title">
                <span className="material-symbols-outlined header-icon">trending_up</span>
                {t("trendingStays")}
              </h3>
              <p className="discovery-subtitle">Most loved and top-rated accommodations across India</p>
            </div>
          </div>
          <div className="discovery-grid">
            {trendingProperties.map((prop) => (
              <PropertyCard
                key={prop._id}
                id={prop._id}
                image={prop.images?.[0]?.url}
                name={prop.propertyName}
                city={prop.address?.city}
                stateName={prop.address?.state}
                area={prop.address?.area}
                price={prop.price}
                propertyType={prop.propertyType}
                maximumGuest={prop.maximumGuest}
                description={prop.description}
                rating={prop.rating}
                reviewCount={prop.reviewCount}
                deal={prop.deal}
                verificationStatus={prop.verificationStatus}
                property={prop}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Budget-Friendly Stays */}
      {budgetProperties.length > 0 && (
        <section className="discovery-section">
          <div className="discovery-section-header">
            <div>
              <h3 className="discovery-title">
                <span className="material-symbols-outlined header-icon">savings</span>
                {t("budgetStays")}
              </h3>
              <p className="discovery-subtitle">Comfortable escapes under ₹3,000 / night</p>
            </div>
          </div>
          <div className="discovery-grid">
            {budgetProperties.map((prop) => (
              <PropertyCard
                key={prop._id}
                id={prop._id}
                image={prop.images?.[0]?.url}
                name={prop.propertyName}
                city={prop.address?.city}
                stateName={prop.address?.state}
                area={prop.address?.area}
                price={prop.price}
                propertyType={prop.propertyType}
                maximumGuest={prop.maximumGuest}
                description={prop.description}
                rating={prop.rating}
                reviewCount={prop.reviewCount}
                deal={prop.deal}
                verificationStatus={prop.verificationStatus}
                property={prop}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default DiscoverySections;

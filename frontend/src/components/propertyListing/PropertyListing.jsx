import React, { useEffect, useState } from "react";
import "../../css/PropertyListing.css";
import PropertyImg from "./PropertyImg";
import PaymentForm from "./PaymentForm";
import PropertyAmenities from "./PropertyAmenities";
import PropertMapInfo from "./PropertyMapInfo";
import NearbyPlaces from "./NearbyPlaces";
import ReportModal from "./ReportModal";
import ChatDrawer from "../chat/ChatDrawer";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../LoadingSpinner";
import { getPropertyDetails } from "../../store/PropertyDetails/propertyDetails-action";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "../../utils/LanguageContext";

const PropertyListing = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isChatDrawerOpen, setIsChatDrawerOpen] = useState(false);

  const { loading, propertydetails } = useSelector(
    (state) => state.propertydetails
  );

  useEffect(() => {
    dispatch(getPropertyDetails(id));
  }, [dispatch, id]);

  // Save to recently viewed in localStorage
  useEffect(() => {
    if (id && propertydetails && propertydetails._id === id) {
      try {
        const stored = localStorage.getItem("avanya_recently_viewed") || localStorage.getItem("homelyhub_recently_viewed");
        const list = stored ? JSON.parse(stored) : [];
        const updated = [id, ...list.filter((item) => item !== id)].slice(0, 10);
        localStorage.setItem("avanya_recently_viewed", JSON.stringify(updated));
      } catch (e) {
        console.error("Could not save recently viewed:", e);
      }
    }
  }, [id, propertydetails]);

  if (loading || !propertydetails)
    return (
      <div className="row justify-content-around mt-5">
        <LoadingSpinner />
      </div>
    );

  const {
    propertyName,
    address,
    description,
    images,
    amenities,
    maximumGuest,
    bedrooms,
    bathrooms,
    price,
    currentBookings,
    verificationStatus,
    deal,
    nearbyPlaces,
    cancellationPolicy,
    extraInfo,
    checkInTime,
    checkOutTime,
    userId: hostUser,
  } = propertydetails;

  return (
    <div className="property-container">
      {/* Title & Top Badges */}
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
        <div>
          <h1 className="property-header mb-1">{propertyName}</h1>
          <div className="d-flex align-items-center gap-3 flex-wrap">
            <h6 className="property-location mb-0">
              <span className="material-symbols-outlined text-success">location_on</span>
              <span className="location">{`${address?.area || ""}, ${address?.city || ""}, ${address?.state || ""}`}</span>
            </h6>

            {verificationStatus === "verified" && (
              <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-2 py-1 rounded-pill d-inline-flex align-items-center gap-1">
                <span className="material-symbols-outlined fs-6">verified</span>
                {t("verifiedStay")}
              </span>
            )}

            {deal?.isActive && (
              <span className="badge bg-warning bg-opacity-10 text-warning-emphasis border border-warning px-2 py-1 rounded-pill">
                🔥 {deal.tag || `${deal.discountPercent}% OFF`}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons: Contact Host & Report */}
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-outline-success d-flex align-items-center gap-2 rounded-pill px-3 py-2 fw-semibold"
            onClick={() => setIsChatDrawerOpen(true)}
          >
            <span className="material-symbols-outlined fs-5">chat</span>
            <span>{t("contactHost")}</span>
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary d-flex align-items-center gap-1 rounded-pill px-3 py-2 text-muted"
            onClick={() => setIsReportModalOpen(true)}
            title="Report this listing"
          >
            <span className="material-symbols-outlined fs-5">flag</span>
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <PropertyImg images={images} />

      {/* Main Details and Booking Card */}
      <div className="middle-container row mt-4">
        <div className="des-and-amenities col-md-8 col-sm-12 col-12">
          {/* Host info banner */}
          <div className="host-info-card p-3 mb-4 rounded-4 border bg-light d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
              <div className="host-avatar-icon bg-success bg-opacity-10 text-success p-2 rounded-circle">
                <span className="material-symbols-outlined fs-2">person</span>
              </div>
              <div>
                <h6 className="fw-bold mb-0">
                  {t("hostedBy")} {hostUser?.name || "AVANYA Verified Host"}
                </h6>
                <span className="small text-muted">
                  {bedrooms || 1} {t("bedrooms")} · {bathrooms || 1} {t("bathrooms")} · {maximumGuest} {t("maxGuests")}
                </span>
              </div>
            </div>
            {hostUser?.isHostVerified === "verified" && (
              <span className="badge bg-success rounded-pill px-3 py-2 d-flex align-items-center gap-1">
                <span className="material-symbols-outlined fs-6">verified_user</span>
                {t("verifiedHost")}
              </span>
            )}
          </div>

          <h2 className="property-description-header">{t("aboutProperty")}</h2>
          <p className="property-description leading-relaxed">
            {description}
          </p>
          <hr />

          <PropertyAmenities amenities={amenities} />
          <hr />

          {/* Nearby Places & Connectivity */}
          <NearbyPlaces places={nearbyPlaces} />
          <hr />

          {/* House Rules & Info */}
          <div className="house-rules-container my-4">
            <h3 className="h5 fw-bold text-dark mb-3">
              <span className="material-symbols-outlined text-success me-2">rule</span>
              {t("houseRules")}
            </h3>
            <div className="row g-3">
              <div className="col-sm-6">
                <div className="p-3 border rounded-3 bg-white">
                  <strong>Check-in Time:</strong> {checkInTime || "11:00 AM"}
                </div>
              </div>
              <div className="col-sm-6">
                <div className="p-3 border rounded-3 bg-white">
                  <strong>Check-out Time:</strong> {checkOutTime || "01:00 PM"}
                </div>
              </div>
            </div>
            {extraInfo && (
              <p className="text-muted small mt-2">{extraInfo}</p>
            )}
          </div>
          <hr />

          {/* Cancellation Policy */}
          <div className="cancellation-policy-container my-4">
            <h3 className="h5 fw-bold text-dark mb-2">
              <span className="material-symbols-outlined text-success me-2">policy</span>
              {t("cancellationPolicy")}
            </h3>
            <div className="p-3 rounded-3 bg-light border">
              <p className="mb-0 text-dark">
                {cancellationPolicy ||
                  "Flexible: Free cancellation up to 48 hours before check-in. Cancellations within 48 hours receive a 50% refund minus service fees."}
              </p>
            </div>
          </div>
        </div>

        {/* Right side: Booking / Reservation Card */}
        <div className="property-payment col-md-4 col-sm-12 col-12">
          <PaymentForm
            propertyId={id}
            price={price}
            propertyName={propertyName}
            address={address}
            maximumGuest={maximumGuest}
            currentBookings={currentBookings}
          />
        </div>
      </div>

      <hr />

      {/* Map Section */}
      <div className="property-map my-4">
        <h3 className="h5 fw-bold text-dark mb-3">Where you will be</h3>
        <div className="map-image-exinfo-container row">
          <PropertMapInfo address={address} />
        </div>
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        propertyId={id}
        propertyName={propertyName}
      />

      {/* Chat Drawer */}
      <ChatDrawer
        isOpen={isChatDrawerOpen}
        onClose={() => setIsChatDrawerOpen(false)}
        property={propertydetails}
        host={hostUser}
      />
    </div>
  );
};

export default PropertyListing;

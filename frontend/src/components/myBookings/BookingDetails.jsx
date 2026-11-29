import React, { useEffect, useState } from "react";
import "../../css/BookingDetails.css";
import PropertyImg from "../propertyListing/PropertyImg";
import { useParams, Link } from "react-router-dom";
import LoadingSpinner from "../LoadingSpinner";
import { fetchBookingDetails } from "../../store/Booking/booking-action";
import { useDispatch, useSelector } from "react-redux";
import InvoiceModal from "./InvoiceModal";
import CancelBookingModal from "./CancelBookingModal";

const BookingDetails = () => {
  const { bookingId } = useParams();
  const dispatch = useDispatch();

  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  const { bookingDetails } = useSelector((state) => state.booking);
  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchBookingDetails(bookingId));
  }, [dispatch, bookingId]);

  if (!bookingDetails || !bookingDetails.property) {
    return (
      <div className="row justify-content-around mt-5" style={{ minHeight: "60vh" }}>
        <LoadingSpinner />
      </div>
    );
  }

  const { property, fromDate, toDate, numberOfnights, price, status, paymentId, guests, invoiceNumber } = bookingDetails;
  const isCancelled = status === "cancelled";

  const formattedAddress = property.address
    ? [property.address.area, property.address.city, property.address.state, property.address.pincode].filter(Boolean).join(", ")
    : "";

  return (
    <div className="details-container" style={{ maxWidth: "1000px", margin: "2rem auto", padding: "0 1.5rem" }}>
      <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
        <Link
          to="/user/mybookings"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "#6b7280",
            textDecoration: "none",
            fontWeight: "500",
          }}
        >
          <span className="material-symbols-outlined">arrow_back</span> Back to My Bookings
        </Link>

        {/* Invoice and Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button
            type="button"
            onClick={() => setIsInvoiceOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "0.45rem 1rem",
              background: "transparent",
              color: "var(--primary)",
              border: "1.5px solid var(--primary)",
              borderRadius: "var(--radius-full)",
              fontFamily: "var(--font-family)",
              fontSize: "var(--font-size-sm)",
              fontWeight: "600",
              cursor: "pointer",
              transition: "background var(--transition-fast), color var(--transition-fast)",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--primary)"; }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "1.1rem" }}>receipt_long</span>
            <span>View Tax Invoice</span>
          </button>

          {!isCancelled && (
            <button
              type="button"
              onClick={() => setIsCancelModalOpen(true)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "0.45rem 1rem",
                background: "transparent",
                color: "var(--error)",
                border: "1.5px solid var(--error)",
                borderRadius: "var(--radius-full)",
                fontFamily: "var(--font-family)",
                fontSize: "var(--font-size-sm)",
                fontWeight: "600",
                cursor: "pointer",
                transition: "background var(--transition-fast), color var(--transition-fast)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--error)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--error)"; }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "1.1rem" }}>cancel</span>
              <span>Cancel Reservation</span>
            </button>
          )}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
        <p className="details-header" style={{ fontSize: "1.8rem", fontWeight: "700", margin: 0 }}>
          {property.propertyName}
        </p>
        <span
          style={{
            padding: "0.4rem 1rem",
            borderRadius: "20px",
            fontSize: "0.85rem",
            fontWeight: "700",
            textTransform: "uppercase",
            backgroundColor: isCancelled ? "#fee2e2" : "#dcfce7",
            color: isCancelled ? "#ef4444" : "#16a34a",
          }}
        >
          {status || "Confirmed"}
        </span>
      </div>

      <h6 className="details-location" style={{ marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.4rem", color: "#6b7280" }}>
        <span className="material-symbols-outlined text-success">location_on</span>
        <span className="location">{formattedAddress}</span>
      </h6>

      <div className="details-information-container" style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "16px", border: "1px solid #e5e7eb", marginBottom: "2rem" }}>
        <div className="details-information">
          <h5 style={{ fontWeight: "700", marginBottom: "1rem", color: "#111827" }}>Booking Information</h5>
          <section className="booking-stay-information" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.25rem" }}>
            <span className="details" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <span className="material-symbols-outlined stay-icon text-success">bedtime</span>
              {numberOfnights} night{numberOfnights > 1 ? "s" : ""}
            </span>
            <span className="details" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <span className="material-symbols-outlined stay-icon text-success">calendar_month</span>
              {new Date(fromDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </span>
            <span className="material-symbols-outlined stay-icon text-muted">arrow_forward</span>
            <span className="details" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <span className="material-symbols-outlined stay-icon text-success">calendar_month</span>
              {new Date(toDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </span>
            <span className="details" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <span className="material-symbols-outlined stay-icon text-success">group</span>
              {guests || 1} guest{(guests || 1) > 1 ? "s" : ""}
            </span>
          </section>

          <div className="mt-3 pt-3 border-top d-flex gap-4 flex-wrap text-muted small">
            {invoiceNumber && (
              <div>
                Invoice Number: <strong className="text-dark">{invoiceNumber}</strong>
              </div>
            )}
            {paymentId && (
              <div>
                Payment ID: <strong className="text-dark">{paymentId}</strong>
              </div>
            )}
          </div>
        </div>

        <div className="details-total-price-container mt-3 mt-md-0">
          <div className="details-total-price" style={{ textAlign: "right" }}>
            <p className="price-header" style={{ fontSize: "0.9rem", color: "#6b7280", margin: 0 }}>Total Paid</p>
            <span className="price-in-number" style={{ fontSize: "1.6rem", fontWeight: "800", color: "#059669" }}>
              ₹{price?.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>

      <h4 style={{ fontWeight: "700", marginBottom: "1rem", color: "#111827" }}>Property Photos</h4>
      <PropertyImg images={property.images} />

      {/* Invoice Modal */}
      <InvoiceModal
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        booking={bookingDetails}
        user={user}
      />

      {/* Cancel Modal */}
      <CancelBookingModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        booking={bookingDetails}
        onSuccess={() => dispatch(fetchBookingDetails(bookingId))}
      />
    </div>
  );
};

export default BookingDetails;

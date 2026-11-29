import React, { useEffect, useState } from "react";
import "../../css/MyBookings.css";
import { useNavigate, Link } from "react-router-dom";
import LoadingSpinner from "../LoadingSpinner";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookingDetails, fetchUserBookings } from "../../store/Booking/booking-action";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import CancelBookingModal from "./CancelBookingModal";

const MyBookings = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { bookings, loading } = useSelector((state) => state.booking);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedBookingForCancel, setSelectedBookingForCancel] = useState(null);

  useEffect(() => {
    dispatch(fetchUserBookings());
  }, [dispatch]);

  const handleBookingClick = (bookingId) => {
    dispatch(fetchBookingDetails(bookingId));
    navigate(`/user/myBookings/${bookingId}`);
  };

  const openCancelModal = (e, booking) => {
    e.stopPropagation();
    setSelectedBookingForCancel(booking);
  };

  const filteredBookings = (bookings || []).filter((b) => {
    if (activeTab === "all") return true;
    if (activeTab === "upcoming") return b.status === "confirmed" && new Date(b.fromDate) >= new Date();
    if (activeTab === "completed") return b.status === "confirmed" && new Date(b.toDate) < new Date();
    if (activeTab === "cancelled") return b.status === "cancelled";
    return true;
  });

  return (
    <div className="home-page-wrapper" style={{ padding: "2rem 1.5rem", minHeight: "80vh" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", width: "100%" }}>
        <div style={{ marginBottom: "2rem" }}>
          <h1 className="section-title" style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
            My Bookings
          </h1>
          <p className="section-subtitle">Manage your upcoming stays, past trips, and reservations.</p>
        </div>

        {/* Filter Tabs */}
        <div className="booking-tabs" style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border-light)", paddingBottom: "0.75rem" }}>
          {[
            { key: "all", label: "All Bookings" },
            { key: "upcoming", label: "Upcoming" },
            { key: "completed", label: "Completed" },
            { key: "cancelled", label: "Cancelled" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              style={{
                background: activeTab === tab.key ? "var(--primary)" : "transparent",
                color: activeTab === tab.key ? "#fff" : "var(--text-secondary)",
                border: "none",
                borderRadius: "var(--radius-full)",
                padding: "0.5rem 1.25rem",
                fontWeight: "500",
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading && <LoadingSpinner />}

        {!loading && filteredBookings.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 2rem",
              background: "var(--surface)",
              borderRadius: "var(--radius-xl)",
              border: "1px solid var(--border-light)",
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "4rem", color: "var(--text-tertiary)", marginBottom: "1rem" }}
            >
              book_online
            </span>
            <h3 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "0.5rem" }}>
              No bookings found
            </h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
              {activeTab === "all"
                ? "You haven't made any reservations yet. Start exploring properties across India!"
                : `No ${activeTab} bookings.`}
            </p>
            <Link to="/" className="trip-genie-cta-btn" style={{ display: "inline-flex", textDecoration: "none" }}>
              <span className="material-symbols-outlined">search</span>
              Find a Place to Stay
            </Link>
          </div>
        )}

        {!loading && filteredBookings.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {filteredBookings.map((booking) => {
              const prop = booking.property || {};
              const imgUrl = prop.images?.[0]?.url || "/assets/image1.jpeg";
              const isCancelled = booking.status === "cancelled";

              return (
                <div
                  key={booking._id}
                  onClick={() => handleBookingClick(booking._id)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "180px 1fr",
                    gap: "1.5rem",
                    background: "var(--surface)",
                    borderRadius: "var(--radius-lg)",
                    border: "1px solid var(--border-light)",
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: "var(--shadow-sm)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                  }}
                >
                  <div style={{ width: "100%", height: "100%", minHeight: "140px", position: "relative" }}>
                    <img
                      src={imgUrl}
                      alt={prop.propertyName || "Property"}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>

                  <div style={{ padding: "1.25rem 1.25rem 1.25rem 0", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                        <h3 style={{ fontSize: "1.15rem", fontWeight: "600", color: "var(--text-primary)" }}>
                          {prop.propertyName || "AVANYA Accommodation"}
                        </h3>
                        <span
                          style={{
                            padding: "0.25rem 0.75rem",
                            borderRadius: "var(--radius-full)",
                            fontSize: "0.75rem",
                            fontWeight: "600",
                            textTransform: "uppercase",
                            backgroundColor: isCancelled ? "var(--error-light, #fee2e2)" : "var(--success-light, #dcfce7)",
                            color: isCancelled ? "var(--error, #ef4444)" : "var(--success, #16a34a)",
                          }}
                        >
                          {booking.status || "Confirmed"}
                        </span>
                      </div>

                      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                        {prop.address ? [prop.address.area, prop.address.city, prop.address.state].filter(Boolean).join(", ") : ""}
                      </p>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                          <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>calendar_month</span>
                          {new Date(booking.fromDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} — {new Date(booking.toDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                          <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>bedtime</span>
                          {booking.numberOfnights} night{booking.numberOfnights > 1 ? "s" : ""}
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                          <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>group</span>
                          {booking.guests || 1} guest{(booking.guests || 1) > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border-light)" }}>
                      <div>
                        <span style={{ fontSize: "0.8rem", color: "var(--text-tertiary)" }}>Total paid: </span>
                        <strong style={{ fontSize: "1.1rem", color: "var(--text-primary)" }}>₹{booking.price?.toLocaleString("en-IN")}</strong>
                      </div>

                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                        {!isCancelled && new Date(booking.fromDate) > new Date() && (
                          <button
                            type="button"
                            onClick={(e) => openCancelModal(e, booking)}
                            style={{
                              background: "transparent",
                              border: "1px solid var(--border-medium)",
                              color: "var(--error)",
                              borderRadius: "var(--radius-md)",
                              padding: "0.4rem 0.8rem",
                              fontSize: "0.85rem",
                              fontWeight: "500",
                              cursor: "pointer",
                            }}
                          >
                            Cancel Booking
                          </button>
                        )}
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.25rem",
                            color: "var(--primary)",
                            fontSize: "0.85rem",
                            fontWeight: "600",
                          }}
                        >
                          View Details <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>chevron_right</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Cancellation Modal with policy & refund breakdown */}
        <CancelBookingModal
          isOpen={Boolean(selectedBookingForCancel)}
          onClose={() => setSelectedBookingForCancel(null)}
          booking={selectedBookingForCancel}
          onSuccess={() => dispatch(fetchUserBookings())}
        />
      </div>
    </div>
  );
};

export default MyBookings;

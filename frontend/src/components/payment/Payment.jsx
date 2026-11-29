import React, { useEffect, useState } from "react";
import "../../css/Payment.css";
import {
  initiateCheckoutSession,
  verifyPayment,
} from "../../store/Payment/payment-action";
import {
  selectPaymentDetails,
  selectPaymentStatus,
  paymentActions,
} from "../../store/Payment/payment-slice";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";
import { useTranslation } from "../../utils/LanguageContext";
import toast from "react-hot-toast";

const Payment = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { propertyId } = useParams();
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
  const { t } = useTranslation();

  // Coupon state
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const {
    checkinDate,
    checkoutDate,
    totalPrice,
    propertyName,
    address,
    guests,
    nights,
  } = useSelector(selectPaymentDetails);

  const { loading, error, orderData } = useSelector(selectPaymentStatus);

  useEffect(() => {
    if (!checkinDate || !checkoutDate) {
      toast.error("Please select dates and details first");
      navigate(`/propertylist/${propertyId}`);
    }
  }, [checkinDate, checkoutDate, navigate, propertyId]);

  // Pricing calculations
  const baseRate = totalPrice || 0;
  const cleaningFee = 300;
  const serviceFee = Math.round(baseRate * 0.05);
  const taxes = Math.round(baseRate * 0.12);
  const subtotal = baseRate + cleaningFee + serviceFee + taxes;

  const discountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const finalPayable = Math.max(0, subtotal - discountAmount);

  // Validate coupon handler
  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponCode.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    try {
      setValidatingCoupon(true);
      const res = await axiosInstance.post("/v1/rent/coupons/validate", {
        code: couponCode.trim().toUpperCase(),
        bookingAmount: subtotal,
      });

      if (res.data?.status === "success") {
        setAppliedCoupon(res.data.data);
        toast.success(`🎉 Coupon "${res.data.data.code}" applied! You saved ₹${res.data.data.discountAmount}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid coupon code");
      setAppliedCoupon(null);
    } finally {
      setValidatingCoupon(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    toast.success("Coupon removed");
  };

  const handleBooking = async () => {
    const paymentData = {
      propertyId,
      fromDate: checkinDate,
      toDate: checkoutDate,
      guests,
      couponCode: appliedCoupon ? appliedCoupon.code : undefined,
    };
    try {
      await dispatch(initiateCheckoutSession(paymentData));
    } catch {
      toast.error("Payment initiation failed");
    }
  };

  const handleConfirmPayment = async () => {
    try {
      await dispatch(
        verifyPayment({
          orderId: orderData.orderId,
          bookingDetails: {
            propertyId,
            fromDate: checkinDate,
            toDate: checkoutDate,
            guests,
            couponCode: appliedCoupon ? appliedCoupon.code : undefined,
          },
        })
      );

      toast.success("🎉 Payment Successful! Booking Confirmed!");
      dispatch(paymentActions.resetPayment());
      navigate("/user/mybookings");
    } catch {
      toast.error("Payment failed!");
    }
  };

  const handleCancelPayment = () => {
    toast.error("Payment Cancelled");
    dispatch(paymentActions.resetPayment());
    setShowPaymentGateway(false);
  };

  useEffect(() => {
    if (orderData && !showPaymentGateway) {
      setShowPaymentGateway(true);
    }
  }, [orderData, showPaymentGateway]);

  const formattedAddress = address
    ? [address.area, address.city, address.state].filter(Boolean).join(", ")
    : "";

  if (showPaymentGateway && orderData) {
    const displayAmount = orderData.amount || finalPayable;
    return (
      <div className="payment-gateway-overlay">
        <div className="payment-gateway-modal">
          <div className="gateway-header">
            <div className="gateway-logo">
              <h2>AVANYA Secure Pay</h2>
              <span>Order #{orderData.orderId}</span>
            </div>
            <div className="secure-badge">
              <span className="material-symbols-outlined">lock</span>
              <span>256-bit Encrypted</span>
            </div>
          </div>

          <div className="gateway-content">
            <div className="merchant-info">
              <h3>
                Pay <strong>₹{displayAmount.toLocaleString("en-IN")}</strong> for stay at <strong>{propertyName}</strong>
              </h3>
            </div>

            <div className="payment-summary">
              <div className="summary-item">
                <span>Check-in:</span>
                <strong>{checkinDate}</strong>
              </div>
              <div className="summary-item">
                <span>Check-out:</span>
                <strong>{checkoutDate}</strong>
              </div>
              <div className="summary-item">
                <span>Duration & Guests:</span>
                <strong>{nights} night{nights > 1 ? "s" : ""}, {guests} guest{guests > 1 ? "s" : ""}</strong>
              </div>
              {appliedCoupon && (
                <div className="summary-item" style={{ color: "#059669" }}>
                  <span>Coupon ({appliedCoupon.code}):</span>
                  <strong>-₹{appliedCoupon.discountAmount?.toLocaleString("en-IN")}</strong>
                </div>
              )}
              <div className="summary-item total-amount">
                <span>Total Amount:</span>
                <span className="total-price">₹{displayAmount.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="gateway-actions">
              <button
                type="button"
                onClick={handleCancelPayment}
                className="cancel-btn"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="confirm-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Verifying Payment...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">verified</span>
                    Confirm & Pay ₹{displayAmount.toLocaleString("en-IN")}
                  </>
                )}
              </button>
            </div>

            <div className="security-info">
              <p>
                <span className="material-symbols-outlined">verified_user</span>
                Simulated secure gateway for AVANYA sandbox test environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container" style={{ padding: "3rem 1.5rem", maxWidth: "960px", margin: "0 auto" }}>
      <div className="payment-header" style={{ marginBottom: "2rem", textAlign: "left" }}>
        <Link
          to={`/propertylist/${propertyId}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "#6b7280",
            textDecoration: "none",
            marginBottom: "1rem",
            fontWeight: "500",
          }}
        >
          <span className="material-symbols-outlined">arrow_back</span> Back to property
        </Link>
        <h1 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "0.25rem", color: "#111827" }}>
          Confirm and Pay
        </h1>
        <p style={{ color: "#6b7280" }}>{propertyName} • {formattedAddress}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "2rem" }}>
        <div>
          {/* Trip Details Card */}
          <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "16px", border: "1px solid #e5e7eb", marginBottom: "1.5rem" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem", color: "#111827" }}>
              Your Trip Details
            </h3>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <div>
                <strong>Stay Dates</strong>
                <div style={{ color: "#6b7280", fontSize: "0.9rem" }}>{checkinDate} to {checkoutDate}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <strong>Duration</strong>
                <div style={{ color: "#6b7280", fontSize: "0.9rem" }}>{nights} night{nights > 1 ? "s" : ""}</div>
              </div>
            </div>
            <div style={{ height: "1px", background: "#f3f4f6", margin: "1rem 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>Guests</strong>
                <div style={{ color: "#6b7280", fontSize: "0.9rem" }}>{guests} guest{guests > 1 ? "s" : ""}</div>
              </div>
            </div>
          </div>

          {/* Offers & Coupons Section */}
          <div style={{
            background: "var(--surface)",
            padding: "1.5rem",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-light)",
            marginBottom: "1.5rem",
            boxShadow: "var(--shadow-xs)",
          }}>
            <h3 style={{
              fontSize: "var(--font-size-lg)",
              fontWeight: "700",
              marginBottom: "0.5rem",
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}>
              <span style={{ color: "var(--primary)", fontSize: "1.2rem" }}>🏷️</span>
              Offers &amp; Promo Codes
            </h3>
            <p style={{
              fontSize: "var(--font-size-sm)",
              color: "var(--text-muted)",
              marginBottom: "1rem",
              lineHeight: "1.6",
            }}>
              Try <strong style={{ color: "var(--text-secondary)" }}>WELCOME10</strong> (10% OFF),{" "}
              <strong style={{ color: "var(--text-secondary)" }}>HOMELY500</strong> (Flat ₹500 OFF), or{" "}
              <strong style={{ color: "var(--text-secondary)" }}>WEEKEND20</strong> (20% OFF).
            </p>

            {appliedCoupon ? (
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.85rem 1rem",
                borderRadius: "var(--radius-md)",
                background: "var(--primary-light)",
                border: "1px solid var(--primary)",
              }}>
                <div>
                  <strong style={{ color: "var(--primary)", display: "block", fontSize: "var(--font-size-base)", marginBottom: "2px" }}>
                    ✓ {appliedCoupon.code} Applied
                  </strong>
                  <span style={{ fontSize: "var(--font-size-sm)", color: "var(--text-muted)" }}>
                    Saved ₹{appliedCoupon.discountAmount?.toLocaleString("en-IN")} on this booking
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  style={{
                    padding: "0.35rem 0.85rem",
                    background: "transparent",
                    color: "var(--error)",
                    border: "1.5px solid var(--error)",
                    borderRadius: "var(--radius-sm)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "background var(--transition-fast), color var(--transition-fast)",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--error)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--error)"; }}
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  style={{
                    flex: 1,
                    padding: "0.6rem 1rem",
                    border: "1.5px solid var(--border)",
                    borderRadius: "var(--radius-sm)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-base)",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: "var(--text-primary)",
                    background: "var(--surface)",
                    outline: "none",
                    boxShadow: "var(--shadow-xs)",
                    transition: "border-color var(--transition-fast)",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                />
                <button
                  type="submit"
                  disabled={validatingCoupon || !couponCode.trim()}
                  style={{
                    padding: "0.6rem 1.25rem",
                    background: "var(--primary)",
                    color: "var(--text-on-primary)",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    fontFamily: "var(--font-family)",
                    fontSize: "var(--font-size-base)",
                    fontWeight: "600",
                    cursor: validatingCoupon || !couponCode.trim() ? "not-allowed" : "pointer",
                    opacity: validatingCoupon || !couponCode.trim() ? 0.55 : 1,
                    boxShadow: "var(--shadow-sm)",
                    transition: "background var(--transition-fast)",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => { if (!e.currentTarget.disabled) e.currentTarget.style.background = "var(--primary-hover)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; }}
                >
                  {validatingCoupon ? "Checking..." : "Apply"}
                </button>
              </form>
            )}
          </div>

          {/* Cancellation Policy Card */}
          <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "16px", border: "1px solid #e5e7eb" }}>
            <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "0.75rem", color: "#111827" }}>
              Cancellation Policy
            </h3>
            <p style={{ color: "#6b7280", fontSize: "0.9rem", lineHeight: "1.6", margin: 0 }}>
              Free cancellation up to 48 hours before check-in. Cancellations made within 48 hours receive a 50% refund minus service charges.
            </p>
          </div>
        </div>

        {/* Right Pane: Price Breakdown */}
        <div>
          <div
            className="booking-summary-card"
            style={{
              background: "#ffffff",
              padding: "1.75rem",
              borderRadius: "16px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1.25rem", color: "#111827" }}>
              {t("priceBreakdown")}
            </h3>

            <div className="detail-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.65rem", fontSize: "0.95rem" }}>
              <span>Base Rate ({nights} night{nights > 1 ? "s" : ""})</span>
              <span>₹{baseRate?.toLocaleString("en-IN")}</span>
            </div>

            <div className="detail-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.65rem", fontSize: "0.95rem", color: "#4b5563" }}>
              <span>{t("cleaningFee")}</span>
              <span>₹{cleaningFee?.toLocaleString("en-IN")}</span>
            </div>

            <div className="detail-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.65rem", fontSize: "0.95rem", color: "#4b5563" }}>
              <span>{t("serviceFee")}</span>
              <span>₹{serviceFee?.toLocaleString("en-IN")}</span>
            </div>

            <div className="detail-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.65rem", fontSize: "0.95rem", color: "#4b5563" }}>
              <span>{t("taxes")}</span>
              <span>₹{taxes?.toLocaleString("en-IN")}</span>
            </div>

            {appliedCoupon && (
              <div className="detail-row" style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.65rem", fontSize: "0.95rem", color: "#059669", fontWeight: "700" }}>
                <span>Discount ({appliedCoupon.code})</span>
                <span>-₹{appliedCoupon.discountAmount?.toLocaleString("en-IN")}</span>
              </div>
            )}

            <div style={{ height: "1px", background: "#e5e7eb", margin: "1rem 0" }} />

            <div className="detail-row total-row" style={{ display: "flex", justifyContent: "space-between", fontSize: "1.2rem", fontWeight: "800" }}>
              <span>{t("totalAmount")}</span>
              <span style={{ color: "#059669" }}>₹{finalPayable?.toLocaleString("en-IN")}</span>
            </div>

            {error && <div className="error-message" style={{ color: "#dc2626", marginTop: "1rem", fontSize: "0.9rem" }}>{error}</div>}

            <button
              onClick={handleBooking}
              disabled={loading}
              className="book-now-btn"
              style={{
                width: "100%",
                marginTop: "1.5rem",
                padding: "1rem",
                background: "#059669",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                fontWeight: "700",
                fontSize: "1rem",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(5, 150, 105, 0.3)",
                transition: "all 0.2s ease",
              }}
            >
              {loading ? "Processing..." : `Proceed to Payment • ₹${finalPayable?.toLocaleString("en-IN")}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

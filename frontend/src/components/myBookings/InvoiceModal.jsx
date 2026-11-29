import React, { useRef } from "react";
import "./Invoice.css";
import { assetUrl } from "../../utils/assetUrl";

const InvoiceModal = ({ isOpen, onClose, booking, user }) => {
  const invoiceRef = useRef(null);

  if (!isOpen || !booking) return null;

  const property = booking.property || {};
  const nights = booking.numberOfnights || 1;
  const baseRate = booking.originalPrice
    ? Math.round((booking.originalPrice - 300) / 1.17)
    : Math.round(booking.price / 1.17);
  const cleaningFee = booking.cleaningFee || 300;
  const serviceFee = booking.serviceFee || Math.round(baseRate * 0.05);
  const taxes = booking.taxes || Math.round(baseRate * 0.12);
  const discount = booking.discount || 0;
  const total = booking.price || 0;
  const invoiceNumber = booking.invoiceNumber || `HH-INV-${booking._id.slice(-6).toUpperCase()}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="invoice-modal-overlay" onClick={onClose}>
      <div className="invoice-modal-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Modal Toolbar */}
        <div className="invoice-toolbar no-print">
          <div className="d-flex align-items-center gap-2">
            <span className="material-symbols-outlined text-success">receipt_long</span>
            <span className="fw-bold">Booking Tax Invoice</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-success d-flex align-items-center gap-1 fw-semibold"
              onClick={handlePrint}
            >
              <span className="material-symbols-outlined fs-6">print</span>
              Print / Save PDF
            </button>
            <button
              type="button"
              className="btn btn-sm btn-light border"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>

        {/* Printable Invoice Paper */}
        <div className="invoice-paper" ref={invoiceRef}>
          {/* Header */}
          <div className="invoice-brand-row">
            <div className="invoice-logo-group">
              <img
                src={assetUrl("/assets/avanya-logo.svg")}
                alt="AVANYA"
                style={{ height: "52px", width: "auto", objectFit: "contain", display: "block" }}
              />
              <div>
                <h2 className="invoice-brand-name">AVANYA</h2>
                <p className="invoice-brand-sub">Premium Homestays & Vacation Rentals</p>
              </div>
            </div>
            <div className="invoice-title-meta">
              <h3 className="invoice-title-text">TAX INVOICE</h3>
              <div className="invoice-meta-item">
                <span>Invoice No:</span> <strong>{invoiceNumber}</strong>
              </div>
              <div className="invoice-meta-item">
                <span>Date:</span>{" "}
                <strong>
                  {new Date(booking.createdAt || Date.now()).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </strong>
              </div>
              <div className="invoice-meta-item">
                <span>Payment ID:</span> <strong>{booking.paymentId || "ONLINE_PAID"}</strong>
              </div>
            </div>
          </div>

          <hr className="invoice-divider" />

          {/* Billed To / Property Details */}
          <div className="invoice-parties-grid">
            <div className="invoice-party-col">
              <span className="party-label">BILLED TO (GUEST)</span>
              <h5 className="party-name">{user?.name || booking.user?.name || "AVANYA Guest"}</h5>
              <div className="party-text">{user?.email || booking.user?.email}</div>
              <div className="party-text">{user?.phoneNumber || booking.user?.phoneNumber || "+91 98765 43210"}</div>
            </div>

            <div className="invoice-party-col">
              <span className="party-label">ACCOMMODATION</span>
              <h5 className="party-name">{property.propertyName || "AVANYA Property"}</h5>
              <div className="party-text">
                {property.address?.area}, {property.address?.city?.toUpperCase()}, {property.address?.state || "India"}
              </div>
              <div className="party-text">
                Check-in:{" "}
                <strong>
                  {new Date(booking.fromDate).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </strong>
              </div>
              <div className="party-text">
                Check-out:{" "}
                <strong>
                  {new Date(booking.toDate).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </strong>{" "}
                ({nights} Night{nights > 1 ? "s" : ""}, {booking.guests || 2} Guests)
              </div>
            </div>
          </div>

          {/* Itemized Table */}
          <table className="invoice-table">
            <thead>
              <tr>
                <th>Description</th>
                <th className="text-center">Nights</th>
                <th className="text-end">Amount (INR)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Standard Accommodation Tariff</strong>
                  <div className="small text-muted">{property.propertyName}</div>
                </td>
                <td className="text-center">{nights}</td>
                <td className="text-end">₹{baseRate.toLocaleString("en-IN")}</td>
              </tr>
              <tr>
                <td>
                  <strong>Cleaning & Sanitization Fee</strong>
                </td>
                <td className="text-center">1</td>
                <td className="text-end">₹{cleaningFee.toLocaleString("en-IN")}</td>
              </tr>
              <tr>
                <td>
                  <strong>AVANYA Platform Service Fee (5%)</strong>
                </td>
                <td className="text-center">-</td>
                <td className="text-end">₹{serviceFee.toLocaleString("en-IN")}</td>
              </tr>
              <tr>
                <td>
                  <strong>Applicable GST (12%)</strong>
                </td>
                <td className="text-center">-</td>
                <td className="text-end">₹{taxes.toLocaleString("en-IN")}</td>
              </tr>
              {discount > 0 && (
                <tr className="discount-row">
                  <td>
                    <strong>Promo / Coupon Discount ({booking.couponCode || "COUPON"})</strong>
                  </td>
                  <td className="text-center">-</td>
                  <td className="text-end text-success">-₹{discount.toLocaleString("en-IN")}</td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr>
                <th colSpan="2" className="text-end">Total Amount Paid</th>
                <th className="text-end invoice-total-paid">₹{total.toLocaleString("en-IN")}</th>
              </tr>
            </tfoot>
          </table>

          {/* Payment Status & Footer */}
          <div className="invoice-footer-section">
            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2 rounded-pill fw-bold">
                ✓ PAYMENT COMPLETED
              </span>
              <span className="small text-muted">
                Status: {booking.status?.toUpperCase() || "CONFIRMED"}
              </span>
            </div>

            <p className="invoice-legal-note">
              This is a computer-generated tax invoice and requires no physical signature.
              For customer support or cancellation inquiries, reach us at support@avanya.com.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;

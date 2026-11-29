import React, { useState } from "react";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";

const CancelBookingModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const [cancelling, setCancelling] = useState(false);

  if (!isOpen || !booking) return null;

  const checkIn = new Date(booking.fromDate);
  const now = new Date();
  const hoursUntilCheckin = (checkIn - now) / (1000 * 60 * 60);

  let refundPercentage = 0;
  if (hoursUntilCheckin > 48) {
    refundPercentage = 100;
  } else if (hoursUntilCheckin > 0) {
    refundPercentage = 50;
  } else {
    refundPercentage = 0;
  }

  const paidAmount = booking.price || 0;
  const estimatedRefund = Math.round((paidAmount * refundPercentage) / 100);

  const handleConfirmCancel = async () => {
    try {
      setCancelling(true);
      const res = await axiosInstance.patch(`/v1/rent/user/booking/${booking._id}/cancel`);
      if (res.data?.status === "success") {
        toast.success(res.data.message || "Booking cancelled successfully");
        if (onSuccess) onSuccess();
        onClose();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel booking");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="report-modal-overlay" onClick={onClose}>
      <div className="report-modal-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="report-modal-header bg-light">
          <div className="d-flex align-items-center gap-2">
            <span className="material-symbols-outlined text-danger">cancel</span>
            <h4 className="report-modal-title text-dark">Cancel Reservation</h4>
          </div>
          <button type="button" className="report-close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="report-modal-body">
          <p className="mb-3">
            Are you sure you want to cancel your stay at{" "}
            <strong>{booking.property?.propertyName || "this property"}</strong>?
          </p>

          <div className="p-3 rounded-3 bg-light border mb-3">
            <h6 className="fw-bold mb-2">Refund Calculation</h6>
            <div className="d-flex justify-content-between small text-muted mb-1">
              <span>Total Paid:</span>
              <span>₹{paidAmount.toLocaleString("en-IN")}</span>
            </div>
            <div className="d-flex justify-content-between small text-muted mb-1">
              <span>Policy Tier:</span>
              <span>
                {hoursUntilCheckin > 48
                  ? "> 48h prior (Full refund)"
                  : hoursUntilCheckin > 0
                  ? "< 48h prior (50% refund)"
                  : "Past check-in (No refund)"}
              </span>
            </div>
            <hr className="my-2" />
            <div className="d-flex justify-content-between fw-bold text-dark">
              <span>Estimated Refund:</span>
              <span className="text-success">₹{estimatedRefund.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <p className="text-muted small mb-4">
            Refunds are credited to your original payment method within 3–5 business days. Once cancelled, these dates will be released to other travelers.
          </p>

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-light"
              onClick={onClose}
              disabled={cancelling}
            >
              Keep Reservation
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleConfirmCancel}
              disabled={cancelling}
            >
              {cancelling ? "Processing..." : "Confirm Cancellation"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancelBookingModal;

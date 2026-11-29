import React, { useState } from "react";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import "./ReportModal.css";

const reportReasons = [
  "Fake listing",
  "Incorrect information",
  "Suspicious/scam",
  "Inappropriate content",
  "Other",
];

const ReportModal = ({ isOpen, onClose, propertyId, propertyName }) => {
  const [reason, setReason] = useState(reportReasons[0]);
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      toast.error("Please explain why you are reporting this listing");
      return;
    }

    try {
      setSubmitting(true);
      const res = await axiosInstance.post("/v1/rent/reports", {
        property: propertyId,
        reason,
        description: description.trim(),
      });

      if (res.data?.status === "success") {
        toast.success("Thank you. Your report has been submitted for review.");
        onClose();
        setDescription("");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit report. Please log in.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="report-modal-overlay" onClick={onClose}>
      <div className="report-modal-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="report-modal-header">
          <div className="d-flex align-items-center gap-2">
            <span className="material-symbols-outlined text-danger">flag</span>
            <h4 className="report-modal-title">Report this Listing</h4>
          </div>
          <button type="button" className="report-close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="report-modal-body">
          <p className="report-lead-text">
            Help us keep AVANYA safe. Why are you reporting <strong>"{propertyName}"</strong>?
          </p>

          <div className="form-group mb-3">
            <label className="form-label fw-bold small">Reason</label>
            <select
              className="form-select"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              {reportReasons.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group mb-4">
            <label className="form-label fw-bold small">Additional Details</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Describe the issue you encountered with this accommodation..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-light"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-danger px-4"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Report"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;

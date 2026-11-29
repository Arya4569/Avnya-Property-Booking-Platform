import React, { useState } from "react";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import "./HostTools.css";

const HostCalendar = ({ properties, onRefresh }) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState(
    properties?.[0]?._id || ""
  );
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("Host unavailable");
  const [blocking, setBlocking] = useState(false);

  const currentProp = properties.find((p) => p._id === selectedPropertyId) || properties[0];

  const handleBlockDates = async (e) => {
    e.preventDefault();
    if (!selectedPropertyId || !fromDate || !toDate) {
      toast.error("Please select dates to block");
      return;
    }

    if (new Date(fromDate) > new Date(toDate)) {
      toast.error("From date cannot be after To date");
      return;
    }

    try {
      setBlocking(true);
      const res = await axiosInstance.post(
        `/v1/rent/user/property/${selectedPropertyId}/block-dates`,
        { fromDate, toDate, reason }
      );

      if (res.data?.status === "success") {
        toast.success("Dates blocked successfully!");
        setFromDate("");
        setToDate("");
        if (onRefresh) onRefresh();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to block dates");
    } finally {
      setBlocking(false);
    }
  };

  const handleUnblock = async (blockId) => {
    try {
      const res = await axiosInstance.delete(
        `/v1/rent/user/property/${selectedPropertyId}/block-dates/${blockId}`
      );
      if (res.data?.status === "success") {
        toast.success("Dates unblocked!");
        if (onRefresh) onRefresh();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to unblock dates");
    }
  };

  if (!properties || properties.length === 0) {
    return (
      <div className="p-4 text-center text-muted bg-white rounded-4 border">
        <h5>No listings found</h5>
        <p>List your first property to manage its availability calendar.</p>
      </div>
    );
  }

  return (
    <div className="host-calendar-wrapper">
      {/* Property Selector */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <h4 className="fw-bold mb-1">Availability & Calendar Management</h4>
          <p className="text-muted small mb-0">
            Block dates for maintenance, personal use, or off-season closures.
          </p>
        </div>

        <div className="d-flex align-items-center gap-2">
          <label className="fw-bold small mb-0">Select Listing:</label>
          <select
            className="form-select form-select-sm"
            style={{ width: "240px" }}
            value={selectedPropertyId}
            onChange={(e) => setSelectedPropertyId(e.target.value)}
          >
            {properties.map((p) => (
              <option key={p._id} value={p._id}>
                {p.propertyName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row g-4">
        {/* Left: Date Blocking Form */}
        <div className="col-md-5">
          <div className="bg-white p-4 rounded-4 border shadow-sm">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
              <span className="material-symbols-outlined text-warning">event_busy</span>
              Block Custom Dates
            </h5>

            <form onSubmit={handleBlockDates}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Start Date</label>
                <input
                  type="date"
                  className="form-control"
                  min={new Date().toISOString().split("T")[0]}
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold">End Date</label>
                <input
                  type="date"
                  className="form-control"
                  min={fromDate || new Date().toISOString().split("T")[0]}
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold">Reason (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Renovation, Personal Family Visit"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-warning w-100 fw-bold"
                disabled={blocking}
              >
                {blocking ? "Saving..." : "Block Selected Dates"}
              </button>
            </form>
          </div>
        </div>

        {/* Right: Booked & Blocked Dates List */}
        <div className="col-md-7">
          <div className="bg-white p-4 rounded-4 border shadow-sm h-100">
            <h5 className="fw-bold mb-3">Calendar Status for "{currentProp?.propertyName}"</h5>

            {/* Blocked Dates list */}
            <h6 className="fw-bold text-muted small text-uppercase mb-2">Host Blocked Periods</h6>
            {(!currentProp?.blockedDates || currentProp.blockedDates.length === 0) ? (
              <p className="text-muted small mb-4">No custom blocked dates. All non-reserved dates are open to guests.</p>
            ) : (
              <div className="d-flex flex-column gap-2 mb-4">
                {currentProp.blockedDates.map((b) => (
                  <div
                    key={b._id}
                    className="p-2 px-3 border rounded-3 bg-light d-flex align-items-center justify-content-between"
                  >
                    <div>
                      <strong className="text-dark">
                        {new Date(b.fromDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}{" "}
                        –{" "}
                        {new Date(b.toDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </strong>
                      <div className="small text-muted">{b.reason || "Blocked by host"}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleUnblock(b._id)}
                    >
                      Unblock
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Existing Guest Bookings */}
            <h6 className="fw-bold text-muted small text-uppercase mb-2">Confirmed Guest Reservations</h6>
            {(!currentProp?.currentBookings || currentProp.currentBookings.length === 0) ? (
              <p className="text-muted small">No upcoming bookings on this listing yet.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {currentProp.currentBookings.map((cb, idx) => (
                  <div
                    key={idx}
                    className="p-2 px-3 border rounded-3 bg-success bg-opacity-10 border-success border-opacity-25 d-flex align-items-center justify-content-between"
                  >
                    <div>
                      <strong className="text-success">
                        {new Date(cb.fromDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}{" "}
                        –{" "}
                        {new Date(cb.toDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </strong>
                      <div className="small text-muted">Reserved by Guest</div>
                    </div>
                    <span className="badge bg-success">Booked</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HostCalendar;

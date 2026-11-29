import React, { useEffect, useState } from "react";
import { axiosInstance } from "../../utils/axios";
import LoadingSpinner from "../LoadingSpinner";
import "./HostTools.css";

const HostEarnings = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get("/v1/rent/user/host-earnings");
        if (res.data?.status === "success") {
          setData(res.data.data);
        }
      } catch (err) {
        console.error("Host earnings error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEarnings();
  }, []);

  if (loading) return <LoadingSpinner />;

  const {
    totalEarnings = 0,
    pendingEarnings = 0,
    completedEarnings = 0,
    totalBookings = 0,
    monthlyBreakdown = [],
    bookings = [],
  } = data || {};

  return (
    <div className="host-earnings-wrapper">
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Host Revenue & Earnings Dashboard</h4>
        <p className="text-muted small mb-0">
          Track payouts, completed guest stays, and your net earnings (after 10% platform fee).
        </p>
      </div>

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="p-4 bg-white rounded-4 border shadow-sm">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small fw-bold text-uppercase">Total Earned</span>
              <span className="material-symbols-outlined text-success fs-3">payments</span>
            </div>
            <h3 className="fw-bold text-success mb-1">
              ₹{totalEarnings.toLocaleString("en-IN")}
            </h3>
            <span className="small text-muted">{totalBookings} Total Bookings</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 bg-white rounded-4 border shadow-sm">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small fw-bold text-uppercase">Pending Payouts</span>
              <span className="material-symbols-outlined text-warning fs-3">pending</span>
            </div>
            <h3 className="fw-bold text-warning mb-1">
              ₹{pendingEarnings.toLocaleString("en-IN")}
            </h3>
            <span className="small text-muted">Upcoming / Ongoing Stays</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 bg-white rounded-4 border shadow-sm">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small fw-bold text-uppercase">Completed Payouts</span>
              <span className="material-symbols-outlined text-primary fs-3">verified</span>
            </div>
            <h3 className="fw-bold text-primary mb-1">
              ₹{completedEarnings.toLocaleString("en-IN")}
            </h3>
            <span className="small text-muted">Checked-out & Settled</span>
          </div>
        </div>
      </div>

      {/* Monthly Breakdown Chart / Pills */}
      {monthlyBreakdown.length > 0 && (
        <div className="bg-white p-4 rounded-4 border shadow-sm mb-4">
          <h5 className="fw-bold mb-3">Monthly Revenue Breakdown</h5>
          <div className="row g-3">
            {monthlyBreakdown.map((m, idx) => (
              <div key={idx} className="col-6 col-md-3">
                <div className="p-3 rounded-3 bg-light border text-center">
                  <span className="small text-muted d-block">{m.month}</span>
                  <strong className="text-dark fs-5">₹{m.amount.toLocaleString("en-IN")}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bookings Transaction Table */}
      <div className="bg-white p-4 rounded-4 border shadow-sm">
        <h5 className="fw-bold mb-3">Guest Booking Transactions</h5>
        {bookings.length === 0 ? (
          <p className="text-muted small mb-0">No booking transactions recorded yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Property</th>
                  <th>Guest</th>
                  <th>Stay Dates</th>
                  <th>Gross Amount</th>
                  <th>Net Payout (90%)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => {
                  const gross = b.totalAmount || b.price || 0;
                  const net = Math.round(gross * 0.9);
                  return (
                    <tr key={b._id}>
                      <td>
                        <strong>{b.property?.propertyName || "Listing"}</strong>
                        <div className="small text-muted">{b.property?.address?.city}</div>
                      </td>
                      <td>
                        <div>{b.user?.name || "Guest"}</div>
                        <div className="small text-muted">{b.user?.email}</div>
                      </td>
                      <td className="small">
                        {new Date(b.fromDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}{" "}
                        –{" "}
                        {new Date(b.toDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </td>
                      <td>₹{gross.toLocaleString("en-IN")}</td>
                      <td className="fw-bold text-success">₹{net.toLocaleString("en-IN")}</td>
                      <td>
                        <span className="badge bg-success bg-opacity-10 text-success border border-success">
                          Paid
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default HostEarnings;

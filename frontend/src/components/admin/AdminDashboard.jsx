import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";
import LoadingSpinner from "../LoadingSpinner";
import toast from "react-hot-toast";
import "./Admin.css";

const AdminDashboard = () => {
  const { user } = useSelector((state) => state.user);
  const [activeTab, setActiveTab] = useState("overview"); // 'overview' | 'properties' | 'hosts' | 'reports' | 'coupons'

  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [reports, setReports] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Coupon Form state
  const [newCoupon, setNewCoupon] = useState({
    code: "",
    discountType: "percentage",
    discountValue: 10,
    minBookingAmount: 1000,
    maxDiscount: 2000,
    expiresAt: "",
    description: "",
  });
  const [showCouponModal, setShowCouponModal] = useState(false);

  const isAdmin = Boolean(user && user.role === "admin");

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/v1/rent/admin/analytics");
      if (res.data?.status === "success") {
        setAnalytics(res.data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to load admin analytics");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await axiosInstance.get("/v1/rent/admin/users");
      if (res.data?.status === "success") {
        setUsers(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchProperties = useCallback(async () => {
    try {
      const res = await axiosInstance.get("/v1/rent/listing");
      if (res.data) {
        setProperties(res.data.allProperties || res.data);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchReports = useCallback(async () => {
    try {
      const res = await axiosInstance.get("/v1/rent/reports");
      if (res.data?.status === "success") {
        setReports(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchCoupons = useCallback(async () => {
    try {
      const res = await axiosInstance.get("/v1/rent/coupons");
      if (res.data?.status === "success") {
        setCoupons(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) {
      toast.error("Access denied. Admin privileges required.");
      return;
    }
    fetchOverview();
    fetchUsers();
    fetchProperties();
    fetchReports();
    fetchCoupons();
  }, [isAdmin, fetchOverview, fetchUsers, fetchProperties, fetchReports, fetchCoupons]);

  // Protect admin route
  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  // Handlers for property verification
  const handleVerifyProperty = async (propertyId, status) => {
    try {
      const res = await axiosInstance.patch(`/v1/rent/admin/verify-property/${propertyId}`, { status });
      if (res.data?.status === "success") {
        toast.success(`Property marked as ${status}`);
        fetchProperties();
        fetchOverview();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update property");
    }
  };

  // Handlers for host verification
  const handleVerifyHost = async (userId, status) => {
    try {
      const res = await axiosInstance.patch(`/v1/rent/admin/verify-host/${userId}`, { status });
      if (res.data?.status === "success") {
        toast.success(`Host marked as ${status}`);
        fetchUsers();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update host");
    }
  };

  // Handlers for report moderation
  const handleReportStatus = async (reportId, status) => {
    try {
      const res = await axiosInstance.patch(`/v1/rent/reports/${reportId}/status`, { status });
      if (res.data?.status === "success") {
        toast.success(`Report status updated to ${status}`);
        fetchReports();
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update report status");
    }
  };

  // Coupon handlers
  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("/v1/rent/coupons", newCoupon);
      if (res.data?.status === "success") {
        toast.success("Coupon created successfully!");
        setShowCouponModal(false);
        setNewCoupon({
          code: "",
          discountType: "percentage",
          discountValue: 10,
          minBookingAmount: 1000,
          maxDiscount: 2000,
          expiresAt: "",
          description: "",
        });
        fetchCoupons();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create coupon");
    }
  };

  const handleToggleCoupon = async (couponId) => {
    try {
      const res = await axiosInstance.patch(`/v1/rent/coupons/${couponId}/toggle`);
      if (res.data?.status === "success") {
        toast.success("Coupon status toggled");
        fetchCoupons();
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to toggle coupon");
    }
  };

  const handleDeleteCoupon = async (couponId) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;
    try {
      const res = await axiosInstance.delete(`/v1/rent/coupons/${couponId}`);
      if (res.data?.status === "success") {
        toast.success("Coupon deleted");
        fetchCoupons();
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete coupon");
    }
  };

  return (
    <div className="container py-4 admin-dashboard-container">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-danger fs-2">shield_person</span>
            <h2 className="fw-bold mb-0">AVANYA Admin Portal</h2>
          </div>
          <p className="text-muted small mb-0">
            Platform governance, property verification, report moderation, and financial controls.
          </p>
        </div>

        <span className="badge bg-danger px-3 py-2 rounded-pill">Admin Master Access</span>
      </div>

      {/* Tabs */}
      <div className="admin-tabs-nav mb-4">
        {[
          { id: "overview", label: "Analytics Overview", icon: "dashboard" },
          { id: "properties", label: `Properties (${properties.length})`, icon: "apartment" },
          { id: "hosts", label: `Hosts & Users (${users.length})`, icon: "group" },
          { id: "reports", label: `Reports (${reports.length})`, icon: "report_problem" },
          { id: "coupons", label: `Coupons (${coupons.length})`, icon: "local_offer" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`admin-tab-btn ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="material-symbols-outlined">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* 1. Analytics Overview */}
      {activeTab === "overview" && (
        <div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              {/* KPI Cards */}
              <div className="row g-3 mb-4">
                <div className="col-md-3">
                  <div className="p-4 bg-white rounded-4 border shadow-sm">
                    <span className="text-muted small fw-bold text-uppercase d-block mb-1">
                      Total Platform Revenue
                    </span>
                    <h3 className="fw-bold text-success mb-1">
                      ₹{analytics?.totalRevenue?.toLocaleString("en-IN") || "0"}
                    </h3>
                    <span className="small text-muted">From verified bookings</span>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="p-4 bg-white rounded-4 border shadow-sm">
                    <span className="text-muted small fw-bold text-uppercase d-block mb-1">
                      Total Bookings
                    </span>
                    <h3 className="fw-bold text-dark mb-1">
                      {analytics?.totalBookings || 0}
                    </h3>
                    <span className="small text-muted">Reservations confirmed</span>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="p-4 bg-white rounded-4 border shadow-sm">
                    <span className="text-muted small fw-bold text-uppercase d-block mb-1">
                      Properties Listed
                    </span>
                    <h3 className="fw-bold text-dark mb-1">
                      {analytics?.totalProperties || 0}
                    </h3>
                    <span className="small text-muted">
                      {analytics?.verifiedProperties || 0} verified
                    </span>
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="p-4 bg-white rounded-4 border shadow-sm">
                    <span className="text-muted small fw-bold text-uppercase d-block mb-1">
                      Registered Users
                    </span>
                    <h3 className="fw-bold text-dark mb-1">
                      {analytics?.totalUsers || 0}
                    </h3>
                    <span className="small text-danger">
                      {analytics?.openReports || 0} open reports
                    </span>
                  </div>
                </div>
              </div>

              {/* Monthly Revenue Breakdown */}
              {analytics?.monthlyRevenue?.length > 0 && (
                <div className="bg-white p-4 rounded-4 border shadow-sm mb-4">
                  <h5 className="fw-bold mb-3">Monthly Revenue Stream</h5>
                  <div className="row g-3">
                    {analytics.monthlyRevenue.map((m, idx) => (
                      <div key={idx} className="col-6 col-md-3">
                        <div className="p-3 bg-light rounded-3 text-center border">
                          <span className="small text-muted d-block">{m.month}</span>
                          <strong className="text-success fs-5">
                            ₹{m.revenue?.toLocaleString("en-IN")}
                          </strong>
                          <div className="small text-muted">{m.bookings} bookings</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* 2. Properties Verification Tab */}
      {activeTab === "properties" && (
        <div className="bg-white p-4 rounded-4 border shadow-sm">
          <h5 className="fw-bold mb-3">Property Listing Moderation</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Property Name</th>
                  <th>Location</th>
                  <th>Price / night</th>
                  <th>Host</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <strong>{p.propertyName}</strong>
                      <div className="small text-muted">{p.propertyType}</div>
                    </td>
                    <td>{p.address?.city?.toUpperCase()}, {p.address?.state}</td>
                    <td>₹{p.price?.toLocaleString("en-IN")}</td>
                    <td>{p.userId?.name || p.userId || "Host"}</td>
                    <td>
                      <span
                        className={`badge ${
                          p.verificationStatus === "verified"
                            ? "bg-success"
                            : p.verificationStatus === "rejected"
                            ? "bg-danger"
                            : "bg-warning"
                        }`}
                      >
                        {p.verificationStatus || "verified"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-success"
                          onClick={() => handleVerifyProperty(p._id, "verified")}
                          disabled={p.verificationStatus === "verified"}
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleVerifyProperty(p._id, "rejected")}
                          disabled={p.verificationStatus === "rejected"}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Host Verification Tab */}
      {activeTab === "hosts" && (
        <div className="bg-white p-4 rounded-4 border shadow-sm">
          <h5 className="fw-bold mb-3">Host Verification & KYC Management</h5>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Host Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>
                      <strong>{u.name}</strong>
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === "admin" ? "bg-danger" : "bg-secondary"}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          u.isHostVerified === "verified"
                            ? "bg-success"
                            : u.isHostVerified === "pending"
                            ? "bg-warning"
                            : "bg-light text-dark border"
                        }`}
                      >
                        {u.isHostVerified || "unverified"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-success"
                          onClick={() => handleVerifyHost(u._id, "verified")}
                          disabled={u.isHostVerified === "verified"}
                        >
                          Verify Host
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleVerifyHost(u._id, "rejected")}
                          disabled={u.isHostVerified === "rejected"}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. Reports Moderation Tab */}
      {activeTab === "reports" && (
        <div className="bg-white p-4 rounded-4 border shadow-sm">
          <h5 className="fw-bold mb-3">User Reports & Moderation Queue</h5>
          {reports.length === 0 ? (
            <p className="text-muted small mb-0">No open reports. All listings are in good standing!</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Reported Property</th>
                    <th>Reason</th>
                    <th>Details</th>
                    <th>Reported By</th>
                    <th>Status</th>
                    <th>Moderate</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r) => (
                    <tr key={r._id}>
                      <td>
                        <strong>{r.property?.propertyName || "Listing"}</strong>
                      </td>
                      <td>
                        <span className="badge bg-warning text-dark">{r.reason}</span>
                      </td>
                      <td className="small" style={{ maxWidth: "250px" }}>
                        {r.description}
                      </td>
                      <td className="small">{r.reporter?.name || "User"}</td>
                      <td>
                        <span
                          className={`badge ${
                            r.status === "Resolved"
                              ? "bg-success"
                              : r.status === "Dismissed"
                              ? "bg-secondary"
                              : "bg-danger"
                          }`}
                        >
                          {r.status || "Pending"}
                        </span>
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm"
                          value={r.status || "Pending"}
                          onChange={(e) => handleReportStatus(r._id, e.target.value)}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Dismissed">Dismissed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 5. Coupons Management Tab */}
      {activeTab === "coupons" && (
        <div className="bg-white p-4 rounded-4 border shadow-sm">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h5 className="fw-bold mb-0">Coupons & Promotional Offers</h5>
            <button
              type="button"
              className="btn btn-success btn-sm fw-bold rounded-pill px-3"
              onClick={() => setShowCouponModal(true)}
            >
              + Create New Coupon
            </button>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Code</th>
                  <th>Discount</th>
                  <th>Min Booking</th>
                  <th>Max Cap</th>
                  <th>Expires</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((c) => (
                  <tr key={c._id}>
                    <td>
                      <strong className="text-success fs-6">{c.code}</strong>
                    </td>
                    <td>
                      {c.discountType === "percentage"
                        ? `${c.discountValue}% OFF`
                        : `₹${c.discountValue} FLAT`}
                    </td>
                    <td>₹{c.minBookingAmount?.toLocaleString("en-IN")}</td>
                    <td>₹{c.maxDiscount?.toLocaleString("en-IN")}</td>
                    <td className="small">
                      {new Date(c.expiresAt).toLocaleDateString("en-IN")}
                    </td>
                    <td>
                      <span className={`badge ${c.isActive ? "bg-success" : "bg-secondary"}`}>
                        {c.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => handleToggleCoupon(c._id)}
                        >
                          {c.isActive ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteCoupon(c._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Coupon Modal */}
      {showCouponModal && (
        <div className="report-modal-overlay" onClick={() => setShowCouponModal(false)}>
          <div className="report-modal-card shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="report-modal-header bg-success text-white">
              <h5 className="mb-0 text-white fw-bold">Create Promo Coupon</h5>
              <button
                type="button"
                className="report-close-btn text-white"
                onClick={() => setShowCouponModal(false)}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="report-modal-body">
              <div className="mb-3">
                <label className="form-label fw-bold small">Coupon Code</label>
                <input
                  type="text"
                  className="form-control text-uppercase fw-bold"
                  placeholder="e.g. DIWALI25"
                  value={newCoupon.code}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })
                  }
                  required
                />
              </div>

              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-bold small">Type</label>
                  <select
                    className="form-select"
                    value={newCoupon.discountType}
                    onChange={(e) =>
                      setNewCoupon({ ...newCoupon, discountType: e.target.value })
                    }
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount (₹)</option>
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label fw-bold small">Value</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newCoupon.discountValue}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        discountValue: Number(e.target.value),
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-bold small">Min Booking (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newCoupon.minBookingAmount}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        minBookingAmount: Number(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="col-6">
                  <label className="form-label fw-bold small">Max Cap (₹)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={newCoupon.maxDiscount}
                    onChange={(e) =>
                      setNewCoupon({
                        ...newCoupon,
                        maxDiscount: Number(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold small">Expiry Date</label>
                <input
                  type="date"
                  className="form-control"
                  min={new Date().toISOString().split("T")[0]}
                  value={newCoupon.expiresAt}
                  onChange={(e) =>
                    setNewCoupon({ ...newCoupon, expiresAt: e.target.value })
                  }
                  required
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowCouponModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-success fw-bold px-4">
                  Create Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

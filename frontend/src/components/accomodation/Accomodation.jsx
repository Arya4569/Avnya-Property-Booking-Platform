import React, { useCallback, useEffect, useState } from "react";
import "../../css/Accomodation.css";
import "./HostTools.css";
import ProgressSteps from "../ProgressSteps";
import MyAccomodation from "./MyAccomodation";
import HostCalendar from "./HostCalendar";
import HostEarnings from "./HostEarnings";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllAccomodation } from "../../store/Accomodation/Accomodation-action";
import LoadingSpinner from "../LoadingSpinner";

const Accomodation = () => {
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("listings"); // 'listings' | 'calendar' | 'earnings'

  const { accomodation, loading } = useSelector((state) => state.accomodation);

  const refreshAccommodations = useCallback(() => {
    dispatch(getAllAccomodation());
  }, [dispatch]);

  useEffect(() => {
    refreshAccommodations();
  }, [refreshAccommodations]);

  return (
    <>
      <ProgressSteps accomodation />
      <div className="accom-container" style={{ maxWidth: "1100px", margin: "0 auto", padding: "1.5rem" }}>
        {/* Top Header & Tab Controls */}
        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
          <div className="host-tabs-bar">
            <button
              type="button"
              className={`host-tab-btn ${activeTab === "listings" ? "active" : ""}`}
              onClick={() => setActiveTab("listings")}
            >
              <span className="material-symbols-outlined">apartment</span>
              <span>My Listings ({accomodation.length})</span>
            </button>
            <button
              type="button"
              className={`host-tab-btn ${activeTab === "calendar" ? "active" : ""}`}
              onClick={() => setActiveTab("calendar")}
            >
              <span className="material-symbols-outlined">calendar_month</span>
              <span>Calendar & Availability</span>
            </button>
            <button
              type="button"
              className={`host-tab-btn ${activeTab === "earnings" ? "active" : ""}`}
              onClick={() => setActiveTab("earnings")}
            >
              <span className="material-symbols-outlined">payments</span>
              <span>Earnings & Payouts</span>
            </button>
          </div>

          {activeTab === "listings" && (
            <Link to="/accomodationform">
              <button className="btn btn-success fw-bold rounded-pill px-4 py-2 d-flex align-items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined">add</span>
                <span>List New Property</span>
              </button>
            </Link>
          )}
        </div>

        {/* Tab 1: Listings */}
        {activeTab === "listings" && (
          <>
            {loading && <LoadingSpinner />}
            {accomodation.length === 0 && !loading && (
              <div className="p-5 text-center bg-white rounded-4 border">
                <span className="material-symbols-outlined display-4 text-muted mb-2">home_work</span>
                <h4>No properties listed yet</h4>
                <p className="text-muted">Start earning by sharing your space on AVANYA.</p>
                <Link to="/accomodationform" className="btn btn-success rounded-pill px-4 mt-2">
                  List Your Property
                </Link>
              </div>
            )}
            {accomodation.length > 0 && !loading && (
              <MyAccomodation accomodation={accomodation} loading={loading} />
            )}
          </>
        )}

        {/* Tab 2: Calendar Management */}
        {activeTab === "calendar" && (
          <HostCalendar
            properties={accomodation}
            onRefresh={refreshAccommodations}
          />
        )}

        {/* Tab 3: Earnings Dashboard */}
        {activeTab === "earnings" && <HostEarnings />}
      </div>
    </>
  );
};

export default Accomodation;

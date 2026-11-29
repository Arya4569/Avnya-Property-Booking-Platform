import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";

const EmptyState = ({ isSearchActive = false }) => {
  const dispatch = useDispatch();

  const handleResetFilters = () => {
    dispatch(propertyAction.updateSearchParams({}));
    dispatch(getAllProperties());
  };

  return (
    <div className="empty-state-wrapper">
      <div className="empty-state-card">
        <div className="empty-state-icon-circle">
          <span className="material-symbols-outlined empty-state-icon">
            {isSearchActive ? "travel_explore" : "holiday_village"}
          </span>
        </div>
        <h3 className="empty-state-title">
          {isSearchActive
            ? "No stays match your search criteria"
            : "No stays available right now"}
        </h3>
        <p className="empty-state-desc">
          {isSearchActive
            ? "Try changing your destination, expanding your budget, or clearing your selected filters."
            : "We are currently onboarding top-rated hosts in this region. Please check back soon!"}
        </p>
        {isSearchActive && (
          <button
            type="button"
            className="empty-state-reset-btn"
            onClick={handleResetFilters}
          >
            <span className="material-symbols-outlined">restart_alt</span>
            Clear all filters
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;

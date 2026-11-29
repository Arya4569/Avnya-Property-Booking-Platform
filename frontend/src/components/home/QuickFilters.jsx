import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";

const CATEGORIES = [
  { id: "all", label: "All Stays", icon: "cottage" },
  { id: "apartments", label: "Apartments", icon: "apartment", type: "Flat" },
  { id: "villas", label: "Villas & Houses", icon: "villa", type: "House" },
  { id: "hotels", label: "Hotels", icon: "hotel", type: "Hotel" },
  { id: "guesthouses", label: "Guest Houses", icon: "holiday_village", type: "Guest House" },
  { id: "budget", label: "Budget Stays (≤ ₹3,000)", icon: "savings", maxPrice: 3000 },
];

const QuickFilters = () => {
  const dispatch = useDispatch();
  const { searchParams } = useSelector((state) => state.properties);

  const activeCategory = (() => {
    if (searchParams?.maxPrice === 3000) return "budget";
    if (searchParams?.propertyType === "Flat") return "apartments";
    if (searchParams?.propertyType === "House") return "villas";
    if (searchParams?.propertyType === "Hotel") return "hotels";
    if (searchParams?.propertyType === "Guest House") return "guesthouses";
    return "all";
  })();

  const handleSelectCategory = (cat) => {
    let updated = { ...searchParams };

    if (cat.id === "all") {
      delete updated.propertyType;
      delete updated.maxPrice;
    } else if (cat.id === "budget") {
      delete updated.propertyType;
      updated.maxPrice = 3000;
    } else if (cat.type) {
      delete updated.maxPrice;
      updated.propertyType = cat.type;
    }

    dispatch(propertyAction.updateSearchParams(updated));
    dispatch(getAllProperties());
  };

  return (
    <div className="quick-filters-container">
      <div className="quick-filters-scroll">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              className={`filter-pill ${isActive ? "active" : ""}`}
              onClick={() => handleSelectCategory(cat)}
            >
              <span className="material-symbols-outlined filter-pill-icon">
                {cat.icon}
              </span>
              <span className="filter-pill-label">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickFilters;

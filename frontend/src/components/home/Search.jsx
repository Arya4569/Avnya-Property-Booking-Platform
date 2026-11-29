import React, { useState, useEffect } from "react";
import { DatePicker } from "antd";
import { useDispatch } from "react-redux";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";
import { useTranslation } from "../../utils/LanguageContext";
import moment from "moment";

const Search = () => {
  const { RangePicker } = DatePicker;
  const [city, setCity] = useState("");
  const [guests, setGuests] = useState(2);
  const [dateRange, setDateRange] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("avanya_recent_searches") || localStorage.getItem("homelyhub_recent_searches");
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const saveRecentSearch = (dest, guestNum) => {
    if (!dest) return;
    try {
      const item = { destination: dest, guests: guestNum || 2, time: Date.now() };
      const updated = [
        item,
        ...recentSearches.filter(
          (s) => s.destination.toLowerCase() !== dest.toLowerCase()
        ),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("avanya_recent_searches", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const executeSearch = (targetCity, targetGuests, targetDates) => {
    const searchObj = {};
    if (targetCity && targetCity.trim()) searchObj.city = targetCity.trim();
    if (targetGuests) searchObj.guests = Number(targetGuests);
    if (targetDates && targetDates[0] && targetDates[1]) {
      searchObj.dateIn = targetDates[0].format("YYYY-MM-DD");
      searchObj.dateOut = targetDates[1].format("YYYY-MM-DD");
    }

    dispatch(propertyAction.updateSearchParams(searchObj));
    dispatch(getAllProperties());

    const target = document.getElementById("recommended-stays-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (city.trim()) {
      saveRecentSearch(city.trim(), guests);
    }
    executeSearch(city, guests, dateRange);
  };

  const handleSelectRecent = (s) => {
    setCity(s.destination);
    setGuests(s.guests || 2);
    executeSearch(s.destination, s.guests || 2, dateRange);
  };

  const clearRecentSearches = (e) => {
    e.stopPropagation();
    setRecentSearches([]);
    localStorage.removeItem("avanya_recent_searches");
    localStorage.removeItem("homelyhub_recent_searches");
  };

  return (
    <div className="search-widget-container">
      <form className="hero-search-widget" onSubmit={handleSearchSubmit}>
        {/* 1. Location Input Section */}
        <div className="search-field-section">
          <span className="material-symbols-outlined search-field-icon">location_on</span>
          <div className="search-field-content">
            <label htmlFor="search_destination_hero" className="search-field-label">
              {t("whereTo")}
            </label>
            <input
              type="text"
              id="search_destination_hero"
              className="search-field-input"
              placeholder={t("searchPlaceholder")}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>

        <div className="search-divider" />

        {/* 2 & 3. Check-in & Check-out Date Section */}
        <div className="search-field-section date-section">
          <span className="material-symbols-outlined search-field-icon">calendar_month</span>
          <div className="search-field-content" style={{ width: "100%" }}>
            <div className="search-date-headers">
              <span className="search-field-label">{t("checkIn")}</span>
              <span className="search-field-label">{t("checkOut")}</span>
            </div>
            <RangePicker
              format="DD MMM YYYY"
              bordered={false}
              className="hero-range-picker"
              placeholder={[t("checkIn"), t("checkOut")]}
              disabledDate={(current) => current && current.isBefore(moment().startOf("day"))}
              onChange={(dates) => setDateRange(dates || [])}
            />
          </div>
        </div>

        <div className="search-divider" />

        {/* 4. Guests Section */}
        <div className="search-field-section guests-section">
          <span className="material-symbols-outlined search-field-icon">group</span>
          <div className="search-field-content">
            <label htmlFor="hero_guests_input" className="search-field-label">
              {t("guests")}
            </label>
            <select
              id="hero_guests_input"
              className="search-field-select"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
            >
              <option value={1}>1 {t("guests")}</option>
              <option value={2}>2 {t("guests")}</option>
              <option value={3}>3 {t("guests")}</option>
              <option value={4}>4 {t("guests")}</option>
              <option value={5}>5+ {t("guests")}</option>
            </select>
          </div>
        </div>

        {/* 5. Search Action Button */}
        <button type="submit" className="hero-search-btn">
          <span className="material-symbols-outlined">search</span>
          <span>{t("search")}</span>
        </button>
      </form>

      {/* Recent Searches Pills */}
      {recentSearches.length > 0 && (
        <div className="recent-searches-bar">
          <span className="recent-label">
            <span className="material-symbols-outlined fs-6">history</span>
            {t("recentSearches")}:
          </span>
          <div className="recent-chips">
            {recentSearches.map((s, idx) => (
              <button
                key={idx}
                type="button"
                className="recent-chip-btn"
                onClick={() => handleSelectRecent(s)}
              >
                <span className="material-symbols-outlined fs-6">place</span>
                <span>{s.destination} ({s.guests} {t("guests")})</span>
              </button>
            ))}
            <button
              type="button"
              className="recent-clear-link"
              onClick={clearRecentSearches}
              title="Clear recent searches"
            >
              {t("clearAll")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;

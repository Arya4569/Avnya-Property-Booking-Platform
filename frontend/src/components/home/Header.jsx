import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/User/user-action";
import toast from "react-hot-toast";
import { propertyAction } from "../../store/Property/property-slice";
import { getAllProperties } from "../../store/Property/property-action";
import LanguageSelector from "../common/LanguageSelector";
import NotificationDropdown from "../notifications/NotificationDropdown";
import { useTranslation } from "../../utils/LanguageContext";
import { assetUrl } from "../../utils/assetUrl";


const Header = () => {
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const { items: compareItems } = useSelector((state) => state.compare);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { t } = useTranslation();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logoutUser = () => {
    setDropdownOpen(false);
    dispatch(logout());
    toast.success("Logged out successfully");
    navigate("/");
  };

  const refreshFunction = () => {
    dispatch(propertyAction.updateSearchParams({}));
    dispatch(getAllProperties());
  };

  const handleNavFilter = (city) => {
    dispatch(propertyAction.updateSearchParams({ city }));
    dispatch(getAllProperties());
  };

  return (
    <nav className="header sticky-top">
      {/* Brand Logo */}
      <div className="header-left">
        <Link to="/" onClick={refreshFunction} className="logo-link">
          <img
            src={assetUrl("/assets/avanya-logo.svg")}
            alt="AVANYA — Find Your Perfect Stay"
            className="navbar-avanya-logo"
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="header-nav-center">
        <Link to="/" onClick={refreshFunction} className="header-nav-link">
          {t("explore")}
        </Link>
        <button
          type="button"
          onClick={() => handleNavFilter("")}
          className="header-nav-link text-btn"
        >
          {t("stays")}
        </button>
        <Link to="/ai-trip-planner" className="header-nav-link">
          {t("experiences")}
        </Link>
      </div>

      {/* Action Buttons */}
      <div className="header-right">
        {/* Language Selector */}
        <LanguageSelector />

        <Link
          to={isAuthenticated && user ? "/accomodationform" : "/login"}
          className="header-list-property-btn"
        >
          {t("listYourProperty")}
        </Link>

        {/* Compare quick link if items selected */}
        <Link
          to="/compare"
          className="header-icon-btn compare-nav-icon-btn"
          title={t("compare")}
        >
          <span className="material-symbols-outlined">compare_arrows</span>
          {compareItems?.length > 0 && (
            <span className="notification-badge-dot">{compareItems.length}</span>
          )}
        </Link>

        {/* Wishlist */}
        <Link to="/wishlist" className="header-icon-btn" title={t("wishlist")}>
          <span
            className="material-symbols-outlined"
            style={{ color: wishlistItems?.length > 0 ? "var(--primary)" : "inherit" }}
          >
            {wishlistItems?.length > 0 ? "favorite" : "favorite_border"}
          </span>
          {wishlistItems?.length > 0 && (
            <span className="notification-badge-dot">{wishlistItems.length}</span>
          )}
        </Link>

        {/* Notifications */}
        <NotificationDropdown />

        {!isAuthenticated && !user ? (
          <Link to="/login" className="header-login-pill">
            <span className="material-symbols-outlined">account_circle</span>
            <span>{t("login")}</span>
          </Link>
        ) : (
          <div className="dropdown" ref={dropdownRef} style={{ position: "relative" }}>
            <button
              type="button"
              className="user-avatar-trigger"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
            >
              {user.avatar?.url ? (
                <img
                  src={user.avatar.url}
                  className="user-img"
                  alt={user.name || "User Avatar"}
                />
              ) : (
                <span className="material-symbols-outlined default-avatar-icon">
                  account_circle
                </span>
              )}
              <span className="material-symbols-outlined arrow-icon">
                {dropdownOpen ? "keyboard_arrow_up" : "keyboard_arrow_down"}
              </span>
            </button>

            {dropdownOpen && (
              <div className="dropdown-menu shadow-lg">
                <div className="dropdown-header-user">
                  <strong>{user.name || "Account"}</strong>
                  <div className="user-email-text">{user.email}</div>
                  {user.role === "admin" && (
                    <span className="badge bg-danger mt-1 text-white">Admin</span>
                  )}
                </div>
                <div className="dropdown-divider-line" />
                <Link
                  className="dropdown-item"
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                >
                  <span className="material-symbols-outlined me-2 fs-6">person</span>
                  {t("myAccount")}
                </Link>
                <Link
                  className="dropdown-item"
                  to="/user/mybookings"
                  onClick={() => setDropdownOpen(false)}
                >
                  <span className="material-symbols-outlined me-2 fs-6">book_online</span>
                  {t("myBookings")}
                </Link>
                <Link
                  className="dropdown-item"
                  to="/wishlist"
                  onClick={() => setDropdownOpen(false)}
                >
                  <span className="material-symbols-outlined me-2 fs-6">favorite</span>
                  {t("wishlist")} ({wishlistItems?.length || 0})
                </Link>
                <Link
                  className="dropdown-item"
                  to="/messages"
                  onClick={() => setDropdownOpen(false)}
                >
                  <span className="material-symbols-outlined me-2 fs-6">chat</span>
                  {t("messages")}
                </Link>
                <Link
                  className="dropdown-item"
                  to="/accomodation"
                  onClick={() => setDropdownOpen(false)}
                >
                  <span className="material-symbols-outlined me-2 fs-6">apartment</span>
                  {t("myAccommodations")}
                </Link>

                {user.role === "admin" && (
                  <>
                    <div className="dropdown-divider-line" />
                    <Link
                      className="dropdown-item text-primary fw-bold"
                      to="/admin"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="material-symbols-outlined me-2 fs-6">shield_person</span>
                      {t("adminDashboard")}
                    </Link>
                  </>
                )}

                <div className="dropdown-divider-line" />
                <button
                  className="dropdown-item text-danger"
                  type="button"
                  onClick={logoutUser}
                >
                  <span className="material-symbols-outlined me-2 fs-6">logout</span>
                  {t("logout")}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;

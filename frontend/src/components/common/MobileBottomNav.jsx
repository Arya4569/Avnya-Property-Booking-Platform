import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "../../utils/LanguageContext";
import "./MobileBottomNav.css";

const MobileBottomNav = () => {
  const { isAuthenticated } = useSelector((state) => state.user);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const { items: compareItems } = useSelector((state) => state.compare);
  const { t } = useTranslation();

  return (
    <nav className="mobile-bottom-nav d-md-none">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `mobile-nav-item ${isActive ? "active" : ""}`
        }
      >
        <span className="material-symbols-outlined">search</span>
        <span className="mobile-nav-label">{t("explore")}</span>
      </NavLink>

      <NavLink
        to="/compare"
        className={({ isActive }) =>
          `mobile-nav-item ${isActive ? "active" : ""}`
        }
      >
        <div className="mobile-icon-wrap">
          <span className="material-symbols-outlined">compare_arrows</span>
          {compareItems?.length > 0 && (
            <span className="mobile-badge-count">{compareItems.length}</span>
          )}
        </div>
        <span className="mobile-nav-label">{t("compare")}</span>
      </NavLink>

      <NavLink
        to="/wishlist"
        className={({ isActive }) =>
          `mobile-nav-item ${isActive ? "active" : ""}`
        }
      >
        <div className="mobile-icon-wrap">
          <span className="material-symbols-outlined">
            {wishlistItems?.length > 0 ? "favorite" : "favorite_border"}
          </span>
          {wishlistItems?.length > 0 && (
            <span className="mobile-badge-count">{wishlistItems.length}</span>
          )}
        </div>
        <span className="mobile-nav-label">{t("wishlist")}</span>
      </NavLink>

      <NavLink
        to={isAuthenticated ? "/user/mybookings" : "/login"}
        className={({ isActive }) =>
          `mobile-nav-item ${isActive ? "active" : ""}`
        }
      >
        <span className="material-symbols-outlined">book_online</span>
        <span className="mobile-nav-label">{t("myBookings")}</span>
      </NavLink>

      <NavLink
        to={isAuthenticated ? "/profile" : "/login"}
        className={({ isActive }) =>
          `mobile-nav-item ${isActive ? "active" : ""}`
        }
      >
        <span className="material-symbols-outlined">person</span>
        <span className="mobile-nav-label">{isAuthenticated ? t("myAccount") : t("login")}</span>
      </NavLink>
    </nav>
  );
};

export default MobileBottomNav;

import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  fetchNotifications,
  markAsReadAction,
  markAllAsReadAction,
} from "../../store/Notification/notification-action";
import { useTranslation } from "../../utils/LanguageContext";
import "./Notification.css";

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();
  const { notifications, unreadCount, loading } = useSelector(
    (state) => state.notification
  );
  const { isAuthenticated } = useSelector((state) => state.user);
  const { t } = useTranslation();

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchNotifications());
      // Poll every 30s for notifications
      const interval = setInterval(() => {
        dispatch(fetchNotifications());
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, dispatch]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!isAuthenticated) return null;

  const handleMarkAll = (e) => {
    e.stopPropagation();
    dispatch(markAllAsReadAction());
  };

  const handleItemClick = (notification) => {
    if (!notification.isRead) {
      dispatch(markAsReadAction(notification._id));
    }
    setIsOpen(false);
  };

  const getIconForType = (type) => {
    switch (type) {
      case "booking_confirmed":
        return "check_circle";
      case "payment_successful":
        return "payments";
      case "booking_cancelled":
        return "cancel";
      case "new_message":
        return "chat";
      case "property_status":
        return "verified";
      default:
        return "notifications";
    }
  };

  return (
    <div className="notification-wrapper" ref={dropdownRef}>
      <button
        type="button"
        className="header-icon-btn notification-bell-btn"
        title="Notifications"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="material-symbols-outlined">notifications</span>
        {unreadCount > 0 && (
          <span className="notification-badge-count">{unreadCount > 9 ? "9+" : unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <div className="notification-panel shadow-lg">
          <div className="notification-header">
            <div className="d-flex align-items-center gap-2">
              <span className="notification-title">{t("notifications")}</span>
              {unreadCount > 0 && (
                <span className="unread-pill">{unreadCount} new</span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                className="mark-all-btn"
                onClick={handleMarkAll}
              >
                {t("markAllRead")}
              </button>
            )}
          </div>

          <div className="notification-body">
            {loading && notifications.length === 0 ? (
              <div className="notification-loading">Loading alerts...</div>
            ) : notifications.length === 0 ? (
              <div className="notification-empty">
                <span className="material-symbols-outlined empty-bell-icon">notifications_none</span>
                <p>{t("noNotifications")}</p>
              </div>
            ) : (
              <div className="notification-list">
                {notifications.map((item) => (
                  <Link
                    to={item.link || "#"}
                    key={item._id}
                    className={`notification-item ${!item.isRead ? "unread" : ""}`}
                    onClick={() => handleItemClick(item)}
                  >
                    <div className={`notification-icon-box ${item.type}`}>
                      <span className="material-symbols-outlined">
                        {getIconForType(item.type)}
                      </span>
                    </div>
                    <div className="notification-content">
                      <div className="notification-item-title">{item.title}</div>
                      <div className="notification-item-msg">{item.message}</div>
                      <div className="notification-time">
                        {new Date(item.createdAt).toLocaleDateString("en-IN", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    {!item.isRead && <span className="unread-dot" />}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;

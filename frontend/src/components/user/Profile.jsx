import React, { Fragment } from "react";
import { Link } from "react-router-dom";
import "../../css/Profile.css";
import { useSelector } from "react-redux";
import LoadingSpinner from "../LoadingSpinner";
import moment from "moment";

const Profile = () => {
  const { user, loading } = useSelector((state) => state.user);

  /* Initials fallback avatar */
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <Fragment>
      {/* Tab Navigation */}
      <div className="profile-tabs">
        <Link to="/profile" className="profile-tab active-tab">
          <span className="material-symbols-outlined">person</span>
          My Profile
        </Link>
        <Link to="/user/mybookings" className="profile-tab">
          <span className="material-symbols-outlined">book_online</span>
          My Bookings
        </Link>
        <Link to="/accomodation" className="profile-tab">
          <span className="material-symbols-outlined">apartment</span>
          My Accommodations
        </Link>
      </div>

      <div className="profile-page-bg">
        {loading && <LoadingSpinner />}
        {user && !loading && (
          <div className="profile-card">
            {/* Left — Avatar panel */}
            <div className="profile-avatar-panel">
              <div className="profile-avatar-wrap">
                {user.avatar?.url ? (
                  <img
                    src={user.avatar.url}
                    alt={user.name}
                    className="profile-avatar-img"
                  />
                ) : (
                  <div className="profile-avatar-initials">{initials}</div>
                )}
                {/* Camera overlay — takes user to edit profile */}
                <Link to="/editprofile" className="avatar-camera-btn" title="Change Photo">
                  <span className="material-symbols-outlined">photo_camera</span>
                </Link>
              </div>

              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-role-badge">
                {user.role === "admin" ? "Administrator" : "Member"}
              </p>
              <p className="profile-member-since">
                Member since {moment(user.createdAt).format("MMM YYYY")}
              </p>
            </div>

            {/* Right — Info panel */}
            <div className="profile-info-panel">
              <h3 className="profile-section-title">Account Details</h3>

              <div className="profile-info-grid">
                <div className="profile-info-item">
                  <span className="material-symbols-outlined profile-info-icon">badge</span>
                  <div>
                    <label>Full Name</label>
                    <p>{user.name}</p>
                  </div>
                </div>

                <div className="profile-info-item">
                  <span className="material-symbols-outlined profile-info-icon">mail</span>
                  <div>
                    <label>Email Address</label>
                    <p>{user.email}</p>
                  </div>
                </div>

                {user.phoneNumber && (
                  <div className="profile-info-item">
                    <span className="material-symbols-outlined profile-info-icon">phone</span>
                    <div>
                      <label>Phone Number</label>
                      <p>{user.phoneNumber}</p>
                    </div>
                  </div>
                )}

                <div className="profile-info-item">
                  <span className="material-symbols-outlined profile-info-icon">calendar_today</span>
                  <div>
                    <label>Joined On</label>
                    <p>{moment(user.createdAt).format("MMMM Do, YYYY")}</p>
                  </div>
                </div>
              </div>

              <div className="profile-action-btns">
                <Link to="/editprofile" className="profile-btn-primary">
                  <span className="material-symbols-outlined">edit</span>
                  Edit Profile
                </Link>
                <Link to="/user/updatepassword" className="profile-btn-outline">
                  <span className="material-symbols-outlined">lock</span>
                  Change Password
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default Profile;

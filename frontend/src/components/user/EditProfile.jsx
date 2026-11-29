import React, { Fragment, useEffect, useRef, useState } from "react";
import "../../css/Profile.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../store/User/user-action";
import { useForm } from "@tanstack/react-form";
import toast from "react-hot-toast";
import { userActions } from "../../store/User/user-slice";

const EditProfile = () => {
  const { user, errors, loading } = useSelector((state) => state.user);
  const [avatarPreview, setAvatarPreview] = useState(
    user?.avatar?.url || ""
  );
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  /* Initials fallback */
  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  const originalUserData = {
    name: user?.name || "",
    phoneNumber: user?.phoneNumber || "",
    avatar: user?.avatar?.url || "",
  };

  const onChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.readyState === 2) {
        setAvatarPreview(reader.result);
        form.setFieldValue("avatar", reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const form = useForm({
    defaultValues: { name: "", phoneNumber: "", avatar: "" },
    onSubmit: ({ value }) => {
      const updatedFields = {};
      if (value.name !== originalUserData.name) updatedFields.name = value.name;
      if (value.phoneNumber !== originalUserData.phoneNumber)
        updatedFields.phoneNumber = value.phoneNumber;
      if (value.avatar !== originalUserData.avatar)
        updatedFields.avatar = value.avatar;

      if (Object.keys(updatedFields).length === 0) {
        toast("No changes made");
        return;
      }
      dispatch(updateUser(updatedFields));
      navigate("/profile");
      toast.success("Profile Updated!");
    },
  });

  useEffect(() => {
    if (errors && errors.length > 0) {
      toast.error(errors);
      dispatch(userActions.clearErrors());
    }
  }, [errors, dispatch]);

  useEffect(() => {
    if (user) {
      form.setFieldValue("name", user.name);
      form.setFieldValue("phoneNumber", user.phoneNumber || "");
      form.setFieldValue("avatar", user.avatar?.url || "");
      setAvatarPreview(user.avatar?.url || "");
    }
  }, [user, form]);

  return (
    <Fragment>
      {/* Tab Navigation */}
      <div className="profile-tabs">
        <Link to="/profile" className="profile-tab">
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
        <div className="edit-profile-card">
          <h2 className="edit-profile-title">Edit Profile</h2>
          <p className="edit-profile-subtitle">Update your personal information</p>

          <form
            onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}
            encType="multipart/form-data"
          >
            {/* ── Avatar Upload ── */}
            <div className="edit-avatar-section">
              <div className="edit-avatar-wrap" onClick={() => fileInputRef.current?.click()}>
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Preview" className="edit-avatar-img" />
                ) : (
                  <div className="edit-avatar-initials">{initials}</div>
                )}
                <div className="edit-avatar-overlay">
                  <span className="material-symbols-outlined">photo_camera</span>
                  <span>Change Photo</span>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                id="avatarupdate"
                className="edit-avatar-file-input"
                onChange={onChange}
              />
              <p className="edit-avatar-hint">Click the photo to upload a new one</p>
            </div>

            {/* ── Name ── */}
            <form.Field name="name">
              {(field) => (
                <div className="edit-form-group">
                  <label htmlFor="name_field">
                    <span className="material-symbols-outlined">badge</span>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name_field"
                    className="edit-form-control"
                    placeholder="Your full name"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </div>
              )}
            </form.Field>

            {/* ── Phone ── */}
            <form.Field name="phoneNumber">
              {(field) => (
                <div className="edit-form-group">
                  <label htmlFor="phone_field">
                    <span className="material-symbols-outlined">phone</span>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone_field"
                    className="edit-form-control"
                    placeholder="+91 98765 43210"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </div>
              )}
            </form.Field>

            <div className="edit-profile-actions">
              <button type="submit" className="edit-save-btn" disabled={loading}>
                {loading
                  ? <><span className="material-symbols-outlined spin">autorenew</span> Saving…</>
                  : <><span className="material-symbols-outlined">save</span> Save Changes</>
                }
              </button>
              <Link to="/profile" className="edit-cancel-btn">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </Fragment>
  );
};

export default EditProfile;

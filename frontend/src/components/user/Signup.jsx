import React, { Fragment, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import "../../css/Login.css";
import {useDispatch, useSelector} from "react-redux"
import {getSignup} from "../../store/User/user-action"
import { userActions } from "../../store/User/user-slice";

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isAuthenticated, errors} = useSelector((state)=> state.user);

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    passwordConfirm: "",
    phoneNumber: "",
  });

  const { name, email, password, passwordConfirm, phoneNumber } = user;

  const submitHandler = (e) => {
    e.preventDefault();

    if (password !== passwordConfirm) {
      toast.error("Passwords do not match");
      return;
    }
    dispatch(getSignup(user))
    console.log(user);
  };
  const onChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };


  useEffect(()=>{
    if(errors && errors.length>0){
      toast.error(errors);
      dispatch(userActions.clearErrors())
    } else if(isAuthenticated){
      navigate("/");
      toast.success("User logged in successfully")
    }
  },[isAuthenticated,errors,navigate,dispatch])


  return (
    <Fragment>
      <div className="row wrapper ">
        <form
          onSubmit={submitHandler}
          encType="multipart/form-data"
          className="col-10 col-lg-5"
        >
          <h1 className="mb-3">Create Account</h1>
          <p className="auth-subtitle">Join AVANYA and start exploring</p>

          <div className="form-group">
            <label htmlFor="name_field">Full Name</label>
            <input
              type="text"
              id="name_field"
              className="form-control"
              name="name"
              placeholder="John Doe"
              value={name}
              onChange={onChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email_field">Email Address</label>
            <input
              type="email"
              id="email_field"
              className="form-control"
              name="email"
              placeholder="you@example.com"
              value={email}
              onChange={onChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password_field">Password</label>
            <input
              type="password"
              id="password_field"
              className="form-control"
              name="password"
              placeholder="Create a strong password"
              value={password}
              onChange={onChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="passwordConfirm_field">Confirm Password</label>
            <input
              type="password"
              id="passwordConfirm_field"
              className="form-control"
              name="passwordConfirm"
              placeholder="Repeat your password"
              value={passwordConfirm}
              onChange={onChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phoneNumber_field">Phone Number</label>
            <input
              type="text"
              id="phoneNumber_field"
              className="form-control"
              name="phoneNumber"
              placeholder="+91 98765 43210"
              value={phoneNumber}
              onChange={onChange}
            />
          </div>

          <button
            id="register_button"
            type="submit"
            className="loginbutton btn-block"
          >
            Create Account
          </button>

          <div className="auth-switch-row">
            <span>Already have an account?</span>
            <Link to="/login" className="auth-switch-link">
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </Fragment>
  );
};

export default Signup;

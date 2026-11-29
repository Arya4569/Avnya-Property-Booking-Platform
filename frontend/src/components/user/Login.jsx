import React, { Fragment, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../css/Login.css";
import toast from "react-hot-toast";
import LoadingSpinner from "../LoadingSpinner";

import {useDispatch, useSelector} from "react-redux";
import { getLogin } from "../../store/User/user-action";
import { userActions } from "../../store/User/user-slice";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  
  const dispatch = useDispatch();

  const { isAuthenticated, errors, loading} = useSelector((state) => state.user);

  const submitHandler =(e) =>{
    e.preventDefault();
    dispatch(getLogin({email,password}))
  }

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
      <div className="row wrapper">
        {loading && <LoadingSpinner />}
        {!loading && (
          <div className="col-10 col-lg-5">
            <form onSubmit={submitHandler}>
              <h1 className="mb-3">Welcome Back</h1>
              <p className="auth-subtitle">Sign in to your AVANYA account</p>

              <div className="form-group">
                <label htmlFor="email_field">Email Address</label>
                <input
                  type="email"
                  id="email_field"
                  className="form-control"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="password_field">Password</label>
                <input
                  type="password"
                  id="password_field"
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="auth-links-row">
                <Link to="/user/forgotPassword" className="auth-link-small">
                  Forgot Password?
                </Link>
              </div>

              <button
                id="login_button"
                type="submit"
                className="loginbutton btn-block"
              >
                Sign In
              </button>

              <div className="auth-switch-row">
                <span>Don't have an account?</span>
                <Link to="/signup" className="auth-switch-link">
                  Create Account
                </Link>
              </div>
            </form>
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default Login;

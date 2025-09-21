import React, { useState } from "react";
import "./LoginRegister.css";

import ConfirmInfor from "../ConfirmInfor/ConfirmInfor";

function LoginRegister() {
  const [LoginRegister, setLoginRegister] = useState("Login");
  const handleLoginRegister = () => {
    setLoginRegister(LoginRegister === "Login" ? "Register" : "Login");
  };

  const [dataUser, setDataUser] = useState({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setDataUser((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const [showConfirm, setShowConfirm] = useState(false);
  const handleConfirm = (e) => {
    e.preventDefault();
    setShowConfirm(true);
  };

  const handleClose = () => {
    setShowConfirm(false);
  };
  return (
    <div className="login-register-container">
      <form>
        <h1>{LoginRegister}</h1>
        {LoginRegister === "Register" && (
          <div className="login-register-input">
            <input
              type="text"
              placeholder="User Name"
              required=""
              name="userName"
              value={dataUser.userName}
              onChange={handleChange}
            />
          </div>
        )}
        <div className="login-register-input">
          <input
            type="email"
            placeholder="Email"
            required=""
            name="email"
            value={dataUser.email}
            onChange={handleChange}
          />
        </div>
        <div className="login-register-input">
          <input
            type="password"
            placeholder="Password"
            required=""
            name="password"
            value={dataUser.password}
            onChange={handleChange}
          />
        </div>
        {LoginRegister === "Register" && (
          <div className="login-register-input">
            <input
              type="password"
              placeholder="Confirm Password"
              required=""
              name="confirmPassword"
              value={dataUser.confirmPassword}
              onChange={handleChange}
            />
          </div>
        )}
        <div className="remember-forgot">
          <label>
            <input type="checkbox" />
            Remember me
          </label>
          <a href="#">Forgot Password?</a>
        </div>
        <button type="submit" className="btn" onClick={handleConfirm}>
          {LoginRegister}
        </button>
        <div className="register-link">
          {LoginRegister === "Login" ? (
            <p>
              Dont have an account?
              <span onClick={handleLoginRegister}>Register</span>
            </p>
          ) : (
            <p>
              Already have an account?
              <span onClick={handleLoginRegister}>Login</span>
            </p>
          )}
        </div>
      </form>
      {showConfirm && (
        <ConfirmInfor
          dataUser={dataUser}
          LoginRegister={LoginRegister}
          handleClose={handleClose}
        />
      )}
    </div>
  );
}

export default LoginRegister;

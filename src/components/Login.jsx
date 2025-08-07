// src/components/Login.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { loginSuccess, loginFail } from "../redux/actions/authActions";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const onLoginFormSubmit = async (formData) => {
    try {
      // IMPORTANT: In a real app, you NEVER send credentials like this.
      // You would send them to a secure backend endpoint to be verified.
      // For json-server, we fetch all users and check credentials locally.
      const res = await axios.get("http://localhost:8080/users");
      const users = res.data;

      const foundUser = users.find(
        (user) =>
          user.emailId === formData.email && user.password === formData.password
      );

      if (foundUser) {
        dispatch(loginSuccess(foundUser));
        // TODO: Log the login time to login_logs.json
        navigate("/"); // Navigate to home page on successful login
      } else {
        const errorMsg = "Invalid email or password.";
        dispatch(loginFail(errorMsg));
        setServerError(errorMsg);
      }
    } catch (error) {
      const errorMsg = "Failed to connect to the server.";
      dispatch(loginFail(errorMsg));
      setServerError(errorMsg);
      console.error("Login error:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg">
            <div className="card-body p-4">
              <h3 className="card-title text-center mb-4 text-primary">
                Login
              </h3>
              {serverError && (
                <div className="alert alert-danger">{serverError}</div>
              )}
              <form onSubmit={handleSubmit(onLoginFormSubmit)} noValidate>
                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    id="email"
                    placeholder="name@example.com"
                    {...register("email", { required: "Email is required" })}
                  />
                  <label htmlFor="email">Email address</label>
                  {errors.email && (
                    <div className="invalid-feedback">
                      {errors.email.message}
                    </div>
                  )}
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="password"
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    id="password"
                    placeholder="Password"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                  <label htmlFor="password">Password</label>
                  {errors.password && (
                    <div className="invalid-feedback">
                      {errors.password.message}
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary w-100 py-2">
                  Login
                </button>
              </form>
              <p className="text-center mt-3">
                Don't have an account? <Link to="/register">Register here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

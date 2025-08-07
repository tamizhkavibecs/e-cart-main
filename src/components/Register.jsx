// src/components/Register.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { registerSuccess } from "../redux/actions/authActions";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onRegisterFormSubmit = async (formData) => {
    try {
      // Set the role to 'user' by default for all new registrations
      const userData = { ...formData, role: "user" };

      await axios.post("http://localhost:8080/users", userData);
      dispatch(registerSuccess());
      navigate("/login"); // Redirect to login page after successful registration
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg">
            <div className="card-body p-4">
              <h3 className="card-title text-center mb-4 text-success">
                Register
              </h3>
              <form onSubmit={handleSubmit(onRegisterFormSubmit)} noValidate>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className={`form-control ${
                      errors.userName ? "is-invalid" : ""
                    }`}
                    id="userName"
                    placeholder="Full Name"
                    {...register("userName", {
                      required: "Username is required",
                    })}
                  />
                  <label htmlFor="userName">Username</label>
                  {errors.userName && (
                    <div className="invalid-feedback">
                      {errors.userName.message}
                    </div>
                  )}
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className={`form-control ${
                      errors.emailId ? "is-invalid" : ""
                    }`}
                    id="emailId"
                    placeholder="name@example.com"
                    {...register("emailId", { required: "Email is required" })}
                  />
                  <label htmlFor="emailId">Email address</label>
                  {errors.emailId && (
                    <div className="invalid-feedback">
                      {errors.emailId.message}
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
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                  />
                  <label htmlFor="password">Password</label>
                  {errors.password && (
                    <div className="invalid-feedback">
                      {errors.password.message}
                    </div>
                  )}
                </div>

                <button type="submit" className="btn btn-success w-100 py-2">
                  Register
                </button>
              </form>
              <p className="text-center mt-3">
                Already have an account? <Link to="/login">Login here</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;

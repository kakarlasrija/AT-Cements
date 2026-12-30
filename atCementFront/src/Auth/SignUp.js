import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { signUp } from "../Services/user-service";
import "./Login.css";

export default function FormDialog() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    data["role"] = ["user"];
    signUp(data)
      .then(() => {
        toast.success("Account created. Sign in to continue.");
        navigate("/login");
      })
      .catch(() => {
        toast.error("Registration failed. Check the entered details.");
      });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__head">
          <span className="spec-tag spec-tag--dark-emerald">New account</span>
          <h1>Register</h1>
          <p>Set up a contractor account for direct-from-mill pricing.</p>
        </div>

        <form className="auth-form" noValidate onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            <span>Username</span>
            <input
              type="text"
              className="field-input"
              placeholder="6 to 20 characters"
              {...register("username", {
                required: "Username must be 6 to 20 characters",
                minLength: { value: 6, message: "Minimum 6 characters" },
                maxLength: { value: 20, message: "Maximum 20 characters" },
              })}
            />
            {errors.username && <span className="field-error">{errors.username.message}</span>}
          </label>

          <label className="field-label">
            <span>Mobile number</span>
            <input
              type="tel"
              className="field-input mono"
              placeholder="10-digit mobile"
              {...register("mobile", {
                required: "10-digit mobile number required",
                pattern: { value: /^\d{10}$/, message: "Enter 10 digits" },
              })}
            />
            {errors.mobile && <span className="field-error">{errors.mobile.message}</span>}
          </label>

          <label className="field-label">
            <span>Email address</span>
            <input
              type="email"
              className="field-input"
              placeholder="name@company.com"
              {...register("email", {
                required: "Email address is required",
                pattern: {
                  value: /^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </label>

          <label className="field-label">
            <span>Password</span>
            <input
              type="password"
              className="field-input"
              placeholder="6 to 20 characters"
              {...register("password", {
                required: "Password must be 6 to 20 characters",
                minLength: { value: 6, message: "Minimum 6 characters" },
                maxLength: { value: 20, message: "Maximum 20 characters" },
              })}
            />
            {errors.password && <span className="field-error">{errors.password.message}</span>}
          </label>

          <label className="field-label">
            <span>Office or delivery address</span>
            <textarea
              rows="3"
              className="field-input field-textarea"
              placeholder="Street, city, pincode"
              {...register("address", {
                required: "Delivery address is required",
                minLength: { value: 5, message: "Please provide full address" },
              })}
            />
            {errors.address && <span className="field-error">{errors.address.message}</span>}
          </label>

          <button type="submit" className="btn-primary summary-cta">
            Create account
          </button>

          <div className="auth-card__foot">
            <span>Already registered?</span>
            <Link to="/login">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

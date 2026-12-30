import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { doLogin } from "./auth";
import { loginUser } from "../Services/user-service";
import "./Login.css";

export default function FormDialog() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    loginUser(data)
      .then((jwtTokenData) => {
        doLogin(jwtTokenData, () => { });
        toast.success("Signed in");
        navigate("/");
      })
      .catch((error) => {
        if (error.response?.status === 401 || error.response?.status === 404) {
          toast.error(error.response?.data?.message || "Invalid credentials");
        } else {
          toast.error("Unable to reach authentication server");
        }
      });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__head">
          <span className="spec-tag spec-tag--dark-emerald">Contractor portal</span>
          <h1>Sign in</h1>
          <p>Access live wholesale ordering and dispatch scheduling.</p>
        </div>

        <form className="auth-form" noValidate onSubmit={handleSubmit(onSubmit)}>
          <label className="field-label">
            <span>Username</span>
            <input
              type="text"
              autoComplete="username"
              className="field-input"
              placeholder="Enter username"
              {...register("username", { required: "Username is required" })}
            />
            {errors.username && <span className="field-error">{errors.username.message}</span>}
          </label>

          <label className="field-label">
            <span>Password</span>
            <input
              type="password"
              autoComplete="current-password"
              className="field-input"
              placeholder="Enter password"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && <span className="field-error">{errors.password.message}</span>}
          </label>

          <button type="submit" className="btn-primary summary-cta">
            Sign in
          </button>

          <div className="auth-card__foot">
            <span>New to AT Cements?</span>
            <Link to="/signUp">Create contractor account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

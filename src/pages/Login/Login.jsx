
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import LoginLoader from "../../components/LoginLoader/LoginLoader";

import {
  Play,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Film,
  Sparkles,
  CircleHelp,
} from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Other states
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // Handle login form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    if (isLoading) return;

    // Check empty fields
    if (!formData.email.trim() || !formData.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Frontend demo validation only
    setError("");

    // Start 3D logo loader
    setIsLoading(true);
  };

  // Automatically navigate after 3 seconds
  useEffect(() => {
    if (!isLoading) return;

    const timer = setTimeout(() => {
      navigate("/home", { replace: true });
    }, 3000);

    return () => clearTimeout(timer);
  }, [isLoading, navigate]);

  return (
    <main className="apna-login-page">

      {/* Background */}
      <div className="apna-login-background">
        <div className="apna-login-orb apna-login-orb-one"></div>
        <div className="apna-login-orb apna-login-orb-two"></div>
        <div className="apna-login-orb apna-login-orb-three"></div>
        <div className="apna-login-grid"></div>
      </div>

      {/* Navbar */}
      <header className="apna-login-navbar">

        <Link to="/" className="apna-login-logo">
          <span className="apna-login-logo-icon">
            <Play size={19} fill="white" />
          </span>

          <span>
            APNA<span>-VIDEO</span>
          </span>
        </Link>

        <Link to="/" className="apna-login-home">
          <ArrowRight
            size={15}
            className="apna-login-back-icon"
          />
          Back to Home
        </Link>

      </header>

      {/* Main Content */}
      <section className="apna-login-container">

        {/* Left Side */}
        <div className="apna-login-intro">

          <div className="apna-login-tag">
            <Sparkles size={14} />
            WELCOME BACK
          </div>

          <h1>
            Your World of
            <br />
            Entertainment
            <br />
            <span>Awaits You.</span>
          </h1>

          <p>
            Sign in to continue exploring your favourite
            entertainment and discover something new.
          </p>

          <div className="apna-login-benefits">

            <div className="apna-login-benefit">
              <span>
                <Film size={19} />
              </span>

              <div>
                <h4>Discover Entertainment</h4>
                <p>Explore movies, videos and more.</p>
              </div>
            </div>

            <div className="apna-login-benefit">
              <span>
                <ShieldCheck size={19} />
              </span>

              <div>
                <h4>Your Account</h4>
                <p>Access your personal experience.</p>
              </div>
            </div>

          </div>

        </div>

        {/* Login Card */}
        <div className="apna-login-card">

          <div className="apna-login-card-top">

            <div className="apna-login-card-icon">
              <Lock size={23} />
            </div>

            <span className="apna-login-secure-label">
              <ShieldCheck size={13} />
              SECURE LOGIN
            </span>

          </div>

          <h2>Welcome Back!</h2>

          <p className="apna-login-subtitle">
            Enter your details to access your account.
          </p>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="apna-login-field">

              <label htmlFor="login-email">
                Email Address
              </label>

              <div className="apna-login-input-wrap">

                <Mail size={18} />

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={isLoading}
                  required
                />

              </div>

            </div>

            {/* Password */}
            <div className="apna-login-field">

              <div className="apna-login-label-row">

                <label htmlFor="login-password">
                  Password
                </label>

                <button
                  type="button"
                  className="apna-login-forgot"
                  disabled={isLoading}
                  onClick={() =>
                    alert("Connect your password reset feature here.")
                  }
                >
                  Forgot Password?
                </button>

              </div>

              <div className="apna-login-input-wrap">

                <Lock size={18} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  disabled={isLoading}
                  required
                />

                <button
                  type="button"
                  className="apna-login-eye"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  disabled={isLoading}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* Remember Me */}
            <label className="apna-login-remember">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
                disabled={isLoading}
              />

              <span>Remember me</span>

            </label>

            {/* Error Message */}
            {error && (
              <p
                className="apna-login-error"
                role="alert"
              >
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="apna-login-submit"
              disabled={isLoading}
            >
              {isLoading ? "Please wait..." : "Sign In"}

              {!isLoading && (
                <ArrowRight size={18} />
              )}
            </button>

          </form>

          {/* Divider */}
          <div className="apna-login-divider">
            <span>OR</span>
          </div>

          {/* Signup Link */}
          <p className="apna-login-register">
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </p>

          {/* Card Footer */}
          <div className="apna-login-card-footer">
            <ShieldCheck size={14} />
            Your account details are protected.
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="apna-login-footer">

        <p>
          © {new Date().getFullYear()} Apna-Video.
          All rights reserved.
        </p>

        <span>
          <CircleHelp size={14} />
          Your entertainment starts here.
        </span>

      </footer>

      {/* 3D Login Loader */}
      {isLoading && <LoginLoader />}

    </main>
  );
}

export default Login;

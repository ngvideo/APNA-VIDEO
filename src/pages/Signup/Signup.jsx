
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Play,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Clapperboard,
  Film,
} from "lucide-react";

import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    fullName: "",
    email: location.state?.email || "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
    } = formData;

    if (!fullName.trim() || !email.trim() || !phone.trim() ||
        !password || !confirmPassword) {
      setError("Please fill in all the required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)) {
      setError("Use uppercase, lowercase and at least one number in your password.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }

    // Demo signup only. Connect your backend here.
    alert("Signup form validated successfully! Connect your backend to create an account.");

    navigate("/login", {
      state: { email },
    });
  };

  return (
    <main className="apna-signup-page">

      {/* Background */}
      <div className="apna-signup-background">
        <div className="apna-signup-glow apna-signup-glow-one"></div>
        <div className="apna-signup-glow apna-signup-glow-two"></div>
        <div className="apna-signup-glow apna-signup-glow-three"></div>
        <div className="apna-signup-stars"></div>
      </div>

      {/* Navbar */}
      <header className="apna-signup-navbar">

        <Link to="/" className="apna-signup-logo">
          <span className="apna-signup-logo-icon">
            <Play size={19} fill="white" />
          </span>

          <span>
            APNA<span>-VIDEO</span>
          </span>
        </Link>

        <div className="apna-signup-nav-right">
          <span>Already a member?</span>
          <Link to="/login">Sign In</Link>
        </div>

      </header>

      {/* Main Signup Layout */}
      <section className="apna-signup-container">

        {/* Left Promotional Panel */}
        <div className="apna-signup-promo">

          <div className="apna-signup-promo-badge">
            <Sparkles size={14} />
            JOIN THE EXPERIENCE
          </div>

          <h1>
            Discover More.
            <br />
            Watch More.
            <br />
            <span>Enjoy More.</span>
          </h1>

          <p>
            Create your Apna-Video account and step into
            a world of entertainment, discovery and creativity.
          </p>

          <div className="apna-signup-promo-art">

            <div className="apna-signup-art-card art-card-one">
              <Film size={28} />
              <span>Movies</span>
            </div>

            <div className="apna-signup-art-card art-card-two">
              <Clapperboard size={30} />
              <span>Reels</span>
            </div>

            <div className="apna-signup-art-card art-card-three">
              <Play size={30} fill="white" />
              <span>Explore</span>
            </div>

            <div className="apna-signup-art-circle"></div>

          </div>

          <div className="apna-signup-promo-note">
            <CheckCircle2 size={16} />
            <span>One account. A new entertainment experience.</span>
          </div>

        </div>

        {/* Signup Form Card */}
        <div className="apna-signup-card">

          <div className="apna-signup-card-heading">

            <div className="apna-signup-card-icon">
              <User size={23} />
            </div>

            <div>
              <span className="apna-signup-small-label">CREATE YOUR ACCOUNT</span>
              <h2>Get Started!</h2>
              <p>Fill in your details to join Apna-Video.</p>
            </div>

          </div>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="apna-signup-field">

              <label htmlFor="signup-name">Full Name</label>

              <div className="apna-signup-input-wrap">
                <User size={17} />

                <input
                  id="signup-name"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                />
              </div>

            </div>

            {/* Email */}
            <div className="apna-signup-field">

              <label htmlFor="signup-email">Email Address</label>

              <div className="apna-signup-input-wrap">
                <Mail size={17} />

                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

            </div>

            {/* Phone */}
            <div className="apna-signup-field">

              <label htmlFor="signup-phone">Mobile Number</label>

              <div className="apna-signup-input-wrap">
                <Phone size={17} />

                <input
                  id="signup-phone"
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(event) => {
                    const digits = event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10);

                    setFormData((previous) => ({
                      ...previous,
                      phone: digits,
                    }));

                    setError("");
                  }}
                  autoComplete="tel-national"
                  maxLength={10}
                  inputMode="numeric"
                  required
                />
              </div>

            </div>

            {/* Password */}
            <div className="apna-signup-field">

              <label htmlFor="signup-password">Password</label>

              <div className="apna-signup-input-wrap">
                <Lock size={17} />

                <input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="apna-signup-eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <span className="apna-signup-hint">
                Minimum 8 characters, uppercase, lowercase and number.
              </span>

            </div>

            {/* Confirm Password */}
            <div className="apna-signup-field">

              <label htmlFor="signup-confirm-password">
                Confirm Password
              </label>

              <div className="apna-signup-input-wrap">
                <ShieldCheck size={17} />

                <input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="apna-signup-eye"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>

            </div>

            {/* Terms */}
            <label className="apna-signup-terms">

              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(event) => {
                  setAgreeTerms(event.target.checked);
                  setError("");
                }}
              />
              
              <span>
                I agree to the <a href="#terms">Terms & Conditions</a>
                {" "}and <a href="#privacy">Privacy Policy</a>.
              </span>

            </label>

            {/* Error */}
            {error && (
              <p className="apna-signup-error">{error}</p>
            )}

            {/* Submit */}
            <button type="submit" className="apna-signup-submit">
              Create Account
              <ArrowRight size={18} />
            </button>

          </form>

          <div className="apna-signup-login-link">
            Already have an account?
            <Link to="/login"> Login here</Link>
          </div>

          <div className="apna-signup-secure">
            <ShieldCheck size={14} />
            Your information is handled securely.
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="apna-signup-footer">
        <p>© {new Date().getFullYear()} Apna-Video. All rights reserved.</p>
        <Link to="/">Back to Home</Link>
      </footer>

    </main>
  );
}

export default Signup;

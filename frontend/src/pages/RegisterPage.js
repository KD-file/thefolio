// frontend/src/pages/RegisterPage.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Add Link back
import API from "../api/axios";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
    confirmPassword: "",
    dob: "",
    interest: "",
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // Add success message state
  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName) newErrors.fullName = "Full Name is required";
    if (!formData.username) newErrors.username = "Email is required";
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.dob) newErrors.dob = "Date of Birth is required";
    if (!formData.interest)
      newErrors.interest = "Please select an interest category";
    if (!formData.terms) newErrors.terms = "You must agree to the terms";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setErrors({});
      setError("");
      setSuccessMessage("");

      try {
        // Send to backend
        const { data } = await API.post("/auth/register", {
          name: formData.fullName,
          email: formData.username,
          password: formData.password,
        });

        // Show success message
        setSuccessMessage(
          "Account created successfully! Redirecting to login page..."
        );

        // Clear the form
        setFormData({
          fullName: "",
          username: "",
          password: "",
          confirmPassword: "",
          dob: "",
          interest: "",
          terms: false,
        });

        // Redirect to login after 2 seconds
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Registration failed. Please try again."
        );
      }
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <main>
      <section className="section">
        <h1>
          Join the <span>Community</span>
        </h1>
        <p style={{ textAlign: "center", marginBottom: "30px" }}>
          Sign up to receive the latest updates, game reviews, and exclusive
          digital content.
        </p>

        {/* Success Message */}
        {successMessage && (
          <div
            style={{
              background: "rgba(16, 185, 129, 0.2)",
              color: "#10b981",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {successMessage}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div
            style={{
              background: "rgba(220, 38, 38, 0.2)",
              color: "#dc2626",
              padding: "10px",
              borderRadius: "5px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {error}
          </div>
        )}

        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          <div style={{ flex: "1.2", minWidth: "300px" }}>
            <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
              {errors.fullName && (
                <span className="error-text">{errors.fullName}</span>
              )}

              <label>Email (Username)</label>
              <input
                type="email"
                placeholder="gamer123@email.com"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />
              {errors.username && (
                <span className="error-text">{errors.username}</span>
              )}

              <label>Password (min 6 characters)</label>
              <input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
              {errors.password && (
                <span className="error-text">{errors.password}</span>
              )}

              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
              />
              {errors.confirmPassword && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}

              <label>Date of Birth</label>
              <input
                type="date"
                value={formData.dob}
                onChange={(e) =>
                  setFormData({ ...formData, dob: e.target.value })
                }
              />
              {errors.dob && <span className="error-text">{errors.dob}</span>}

              <div style={{ marginTop: "20px" }}>
                <label>Interest Category</label>
                <div style={{ display: "flex", gap: "15px", marginTop: "5px" }}>
                  <label style={{ margin: 0, fontWeight: "normal" }}>
                    <input
                      type="radio"
                      name="interest"
                      value="Beginner"
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      style={{ width: "auto", marginRight: "5px" }}
                    />{" "}
                    Beginner
                  </label>
                  <label style={{ margin: 0, fontWeight: "normal" }}>
                    <input
                      type="radio"
                      name="interest"
                      value="Intermediate"
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      style={{ width: "auto", marginRight: "5px" }}
                    />{" "}
                    Intermediate
                  </label>
                  <label style={{ margin: 0, fontWeight: "normal" }}>
                    <input
                      type="radio"
                      name="interest"
                      value="Expert"
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      style={{ width: "auto", marginRight: "5px" }}
                    />{" "}
                    Expert
                  </label>
                </div>
                {errors.interest && (
                  <span className="error-text">{errors.interest}</span>
                )}
              </div>

              <div style={{ marginTop: "20px" }}>
                <label
                  style={{
                    fontWeight: "normal",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={formData.terms}
                    onChange={(e) =>
                      setFormData({ ...formData, terms: e.target.checked })
                    }
                    style={{ width: "auto", marginRight: "10px" }}
                  />{" "}
                  I agree to the terms and conditions
                </label>
                {errors.terms && (
                  <span className="error-text">{errors.terms}</span>
                )}
              </div>

              <button
                type="submit"
                className="theme-toggle"
                style={{
                  marginTop: "25px",
                  width: "100%",
                  padding: "15px",
                  fontWeight: "bold",
                }}
              >
                Create Account
              </button>
            </form>

            <p style={{ textAlign: "center", marginTop: "20px" }}>
              Already have an account?{" "}
              <Link to="/login" style={{ color: "var(--accent-color)" }}>
                Login here
              </Link>
            </p>
          </div>

          <div style={{ flex: "0.8", minWidth: "300px", textAlign: "center" }}>
            <img
              src="/assets/community.png"
              alt="community"
              style={{
                width: "100%",
                borderRadius: "15px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            />
            <div
              style={{
                marginTop: "20px",
                padding: "20px",
                background: "var(--card-color)",
                borderRadius: "10px",
              }}
            >
              <h3>What you'll receive:</h3>
              <ul
                style={{
                  textAlign: "left",
                  marginTop: "10px",
                  marginLeft: "10px",
                }}
              >
                <li>Gaming news and updates</li>
                <li>Game recommendations</li>
                <li>Tips and strategies</li>
                <li>Community invitations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>Contact: example@email.com | © 2026 My Gaming World</p>
      </footer>
    </main>
  );
};

export default RegisterPage;

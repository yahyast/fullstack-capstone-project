import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config.js";

function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleRegister(event) {
    event.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      // Register the user with the backend registration API
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Registration failed. Please try again.");
        return;
      }

      sessionStorage.setItem("authtoken", data.authtoken);
      sessionStorage.setItem("userName", data.userName);
      sessionStorage.setItem("userEmail", data.userEmail);
      navigate("/main");
    } catch (err) {
      setError("Unable to reach the server. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page">
      <div className="auth-card">
        <h1>Create your GiftLink account</h1>
        <p className="auth-subtitle">
          Join the community to share items and find free gifts near you.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="form-grid">
            <label className="field">
              First name
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Yahya"
                required
              />
            </label>
            <label className="field">
              Last name
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Setiawan"
                required
              />
            </label>
            <label className="field full">
              Email address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="field">
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                minLength="6"
                required
              />
            </label>
            <label className="field">
              Confirm password
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat your password"
                minLength="6"
                required
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Registering..." : "Register"}
            </button>
            <span className="page-subtitle" style={{ margin: 0 }}>
              Already have an account? <Link to="/login">Log in</Link>
            </span>
          </div>
        </form>
      </div>
    </main>
  );
}

export default RegisterPage;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config.js";

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const token = sessionStorage.getItem("authtoken") || "";

    try {
      // Authenticate with the backend login API
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Login failed. Please try again.");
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
        <h1>Welcome back</h1>
        <p className="auth-subtitle">
          Log in to your GiftLink account to manage your profile.
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-grid">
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
            <label className="field full">
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Your password"
                required
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Logging in..." : "Log in"}
            </button>
            <span className="page-subtitle" style={{ margin: 0 }}>
              New to GiftLink? <Link to="/register">Create an account</Link>
            </span>
          </div>
        </form>
      </div>
    </main>
  );
}

export default LoginPage;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config.js";

function Profile() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("authtoken");
  const storedName = sessionStorage.getItem("userName") || "";
  const storedEmail = sessionStorage.getItem("userEmail") || "";

  const [formData, setFormData] = useState({
    firstName: storedName.split(" ")[0] || "",
    lastName: storedName.split(" ").slice(1).join(" ") || "",
    email: storedEmail,
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem("authtoken")) {
      navigate("/login");
    }
  }, [navigate]);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleUpdate(event) {
    event.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Could not update your profile.");
        return;
      }

      sessionStorage.setItem("userName", data.userName);
      sessionStorage.setItem("userEmail", data.userEmail);
      setMessage("Your profile has been updated.");
    } catch (err) {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page">
      <div className="auth-card">
        <h1>Your Profile</h1>
        <p className="auth-subtitle">
          Signed in as <strong>{storedName}</strong> ({storedEmail})
        </p>

        {message && <div className="success-message">{message}</div>}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleUpdate}>
          <div className="form-grid">
            <label className="field">
              First name
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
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
                required
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Profile;

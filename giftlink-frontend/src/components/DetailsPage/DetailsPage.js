import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL } from "../../config.js";

function DetailsPage() {
  const { id } = useParams();
  const [gift, setGift] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadGift() {
      try {
        const response = await fetch(`${API_URL}/api/gifts/${id}`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Gift not found");
        }
        if (active) {
          setGift(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load this gift.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGift();
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="page">
      <p className="page-subtitle">
        <Link to="/main" className="gift-card-link">
          &larr; Back to all gifts
        </Link>
      </p>

      {loading && <div className="empty-state">Loading gift details...</div>}
      {error && !loading && <div className="error-message">{error}</div>}

      {gift && !loading && (
        <article className="detail-card">
          <img className="detail-image" src={gift.image} alt={gift.name} />
          <div className="detail-body">
            <div className="gift-card-meta">
              <span className="tag">{gift.category}</span>
              <span className="tag tag-condition">{gift.condition}</span>
            </div>
            <h1 className="detail-title">{gift.name}</h1>
            <p className="detail-description">{gift.description}</p>

            <ul className="detail-list">
              <li>
                <strong>Category</strong>
                {gift.category}
              </li>
              <li>
                <strong>Condition</strong>
                {gift.condition}
              </li>
              <li>
                <strong>Age</strong>
                {gift.age_years} {gift.age_years === 1 ? "year" : "years"} old
              </li>
              <li>
                <strong>Status</strong>
                {gift.status}
              </li>
              <li>
                <strong>Listed on</strong>
                {gift.date_added}
              </li>
              <li>
                <strong>Gift ID</strong>
                {gift._id}
              </li>
            </ul>

            <Link to="/main" className="btn btn-primary">
              Browse more gifts
            </Link>
          </div>
        </article>
      )}
    </main>
  );
}

export default DetailsPage;

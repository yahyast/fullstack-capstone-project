import { useEffect, useState } from "react";
import { API_URL } from "../../config.js";
import GiftCard from "../GiftCard.js";

function MainPage() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadGifts() {
      try {
        const response = await fetch(`${API_URL}/api/gifts`);
        if (!response.ok) {
          throw new Error("Unable to load gifts");
        }
        const data = await response.json();
        if (active) {
          setGifts(data);
        }
      } catch (err) {
        if (active) {
          setError("Could not load the gift listings. Please try again later.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadGifts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="page">
      <h1 className="page-heading">Available Gifts</h1>
      <p className="page-subtitle">
        Browse household items shared by the GiftLink community. Select any gift
        to see its details.
      </p>

      {error && <div className="error-message">{error}</div>}
      {loading && <div className="empty-state">Loading gifts...</div>}

      {!loading && !error && gifts.length === 0 && (
        <div className="empty-state">No gifts are available right now.</div>
      )}

      {!loading && !error && gifts.length > 0 && (
        <div className="gift-grid">
          {gifts.map((gift) => (
            <GiftCard key={gift._id} gift={gift} />
          ))}
        </div>
      )}
    </main>
  );
}

export default MainPage;

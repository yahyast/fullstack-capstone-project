import { useEffect, useState } from "react";
import { API_URL } from "../../config.js";
import GiftCard from "../GiftCard.js";

const CATEGORIES = [
  "Electronics",
  "Furniture",
  "Books",
  "Clothing",
  "Kitchen",
  "Toys",
  "Sports",
  "Music",
  "Home Decor",
];

const CONDITIONS = ["New", "Like New", "Good", "Fair"];

function SearchPage() {
  const [filters, setFilters] = useState({
    name: "",
    category: "",
    condition: "",
    age_years: "",
  });
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  async function runSearch(activeFilters) {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value !== "") {
          params.set(key, value);
        }
      });
      const response = await fetch(`${API_URL}/api/search?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Search request failed");
      }
      const data = await response.json();
      setGifts(data);
      setSearched(true);
    } catch (err) {
      setError("Could not search for gifts. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch({});
  }, []);

  function handleChange(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    runSearch(filters);
  }

  function handleReset() {
    const empty = { name: "", category: "", condition: "", age_years: "" };
    setFilters(empty);
    runSearch(empty);
  }

  return (
    <main className="page">
      <h1 className="page-heading">Search Gifts</h1>
      <p className="page-subtitle">
        Filter the listings by name, category, condition or the maximum age of
        the item.
      </p>

      <form className="search-form" onSubmit={handleSubmit}>
        <label className="field">
          Gift name
          <input
            type="text"
            name="name"
            value={filters.name}
            onChange={handleChange}
            placeholder="e.g. guitar"
          />
        </label>
        <label className="field">
          Category
          <select name="category" value={filters.category} onChange={handleChange}>
            <option value="">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Condition
          <select name="condition" value={filters.condition} onChange={handleChange}>
            <option value="">Any condition</option>
            {CONDITIONS.map((condition) => (
              <option key={condition} value={condition}>
                {condition}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Max age (years)
          <input
            type="number"
            name="age_years"
            min="0"
            value={filters.age_years}
            onChange={handleChange}
            placeholder="Any"
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
          <button type="button" className="btn btn-outline" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>

      {error && <div className="error-message">{error}</div>}

      {searched && !loading && !error && (
        <p className="page-subtitle">
          {gifts.length} {gifts.length === 1 ? "gift matches" : "gifts match"} your
          search.
        </p>
      )}

      {searched && !loading && !error && gifts.length === 0 && (
        <div className="empty-state">
          No gifts matched your search. Try a different name or category.
        </div>
      )}

      {gifts.length > 0 && (
        <div className="gift-grid">
          {gifts.map((gift) => (
            <GiftCard key={gift._id} gift={gift} />
          ))}
        </div>
      )}
    </main>
  );
}

export default SearchPage;

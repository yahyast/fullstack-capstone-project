import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="hero-badge">Community gift-sharing platform</span>
            <h1 className="hero-title">GiftLink</h1>
            <p className="hero-tagline">
              Give away household items you no longer need, and find free ones
              instead of buying new.
            </p>
            <p className="hero-description">
              GiftLink connects generous neighbours who want to pass on items they
              no longer use with people who love to recycle, reuse and discover
              something useful for free.
            </p>
            <div className="hero-actions">
              <Link to="/main" className="btn btn-primary btn-large">
                Get Started
              </Link>
              <Link to="/search" className="btn btn-outline btn-large">
                Search gifts
              </Link>
            </div>
          </div>

          <div className="hero-card" aria-label="Preview of available gifts">
            <div className="hero-card-header">
              <span className="hero-card-title">Freshly listed near you</span>
              <span className="hero-pill">16 gifts available</span>
            </div>
            <div className="hero-card-grid">
              <div className="hero-mini-gift">
                <strong>Acoustic Guitar</strong>
                <span>Music - Good condition</span>
              </div>
              <div className="hero-mini-gift">
                <strong>Stand Mixer</strong>
                <span>Kitchen - Like New</span>
              </div>
              <div className="hero-mini-gift">
                <strong>Wooden Coffee Table</strong>
                <span>Furniture - Good condition</span>
              </div>
              <div className="hero-mini-gift">
                <strong>Sci-Fi Book Collection</strong>
                <span>Books - Fair condition</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features" aria-label="How GiftLink works">
        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            1
          </div>
          <h3>Discover free items</h3>
          <p>
            Browse household items shared by people in your community, from
            furniture and books to kitchen gear and electronics.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            2
          </div>
          <h3>Search what you need</h3>
          <p>
            Filter gifts by name, category, condition and age to find the items
            that match your taste and needs.
          </p>
        </div>
        <div className="feature-card">
          <div className="feature-icon" aria-hidden="true">
            3
          </div>
          <h3>Share more, waste less</h3>
          <p>
            Register an account, list items you no longer need and give them a
            second life with someone who will treasure them.
          </p>
        </div>
      </section>
    </main>
  );
}

export default HomePage;

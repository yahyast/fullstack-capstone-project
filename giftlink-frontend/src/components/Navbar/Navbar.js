import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  // Reading the location makes the navbar re-render after login, logout or navigation.
  useLocation();
  const navigate = useNavigate();

  const token = sessionStorage.getItem("authtoken");
  const userName = sessionStorage.getItem("userName");

  function handleLogout() {
    sessionStorage.removeItem("authtoken");
    sessionStorage.removeItem("userName");
    sessionStorage.removeItem("userEmail");
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-brand-mark" aria-hidden="true">
          G
        </span>
        GiftLink
      </Link>

      <nav className="navbar-links" aria-label="Main navigation">
        <Link to="/main">Browse Gifts</Link>
        <Link to="/search">Search</Link>
        {token && <Link to="/profile">Profile</Link>}
      </nav>

      <div className="navbar-auth">
        {token ? (
          <>
            <span className="navbar-user">Hi, {userName}</span>
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline">
              Log in
            </Link>
            <Link to="/register" className="btn btn-primary">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;

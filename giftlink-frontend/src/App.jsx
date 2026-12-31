import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.js";
import HomePage from "./components/HomePage/HomePage.js";
import MainPage from "./components/MainPage/MainPage.js";
import SearchPage from "./components/SearchPage/SearchPage.js";
import DetailsPage from "./components/DetailsPage/DetailsPage.js";
import RegisterPage from "./components/RegisterPage/RegisterPage.js";
import LoginPage from "./components/LoginPage/LoginPage.js";
import Profile from "./components/Profile/Profile.js";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/app" element={<Navigate to="/main" replace />} />
        <Route path="/main" element={<MainPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/details/:id" element={<DetailsPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer className="footer">
        GiftLink - Share more, waste less. Built as the IBM Full Stack JavaScript
        capstone project.
      </footer>
    </div>
  );
}

export default App;

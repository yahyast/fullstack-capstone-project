const express = require("express");
const cors = require("cors");

const giftRoutes = require("./routes/giftRoutes");
const searchRoutes = require("./routes/searchRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3060;

app.use(cors());
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "giftlink-backend" });
});

// Search service: primary route and legacy alias served by app.js
app.use("/api/search", searchRoutes);
app.use("/api/gifts/search", searchRoutes);

// Gift listing and details service
app.use("/api/gifts", giftRoutes);

// Registration, login and profile update service
app.use("/api/auth", authRoutes);

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }
  return res.status(500).json({ error: "Internal server error" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GiftLink backend listening on port ${PORT}`);
  });
}

module.exports = app;

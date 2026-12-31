const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 9000;

const buildDir = path.join(__dirname, "build");
app.use(express.static(buildDir));

// Serve the React single-page application for every route
app.get("*", (req, res) => {
  res.sendFile(path.join(buildDir, "index.html"));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GiftLink front-end deployed on port ${PORT}`);
  });
}

module.exports = app;

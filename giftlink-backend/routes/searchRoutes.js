const express = require("express");
const { connectToDatabase } = require("../models/db");

const router = express.Router();

// GET /api/search - filter gifts by name, category, condition and age
router.get("/", async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const query = {};

    if (req.query.name) {
      query.name = { $regex: req.query.name, $options: "i" };
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    if (req.query.condition) {
      query.condition = req.query.condition;
    }

    if (req.query.age_years) {
      const maxAge = parseInt(req.query.age_years, 10);
      if (!Number.isNaN(maxAge)) {
        query.age_years = { $lte: maxAge };
      }
    }

    const gifts = await db.collection("gifts").find(query).toArray();
    res.status(200).json(gifts);
  } catch (e) {
    next(e);
  }
});

module.exports = router;

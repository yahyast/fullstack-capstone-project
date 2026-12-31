const express = require("express");
const { ObjectId } = require("mongodb");
const { connectToDatabase } = require("../models/db");

const router = express.Router();

// GET /api/gifts - list every gift in the collection
router.get("/", async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const gifts = await db.collection("gifts").find({}).toArray();
    res.status(200).json(gifts);
  } catch (e) {
    next(e);
  }
});

// GET /api/gifts/:id - retrieve a single gift by its product ID
router.get("/:id", async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    let gift = null;

    if (ObjectId.isValid(req.params.id)) {
      gift = await db
        .collection("gifts")
        .findOne({ _id: new ObjectId(req.params.id) });
    }

    if (!gift) {
      return res.status(404).json({ error: "No gift found with that id" });
    }

    return res.status(200).json(gift);
  } catch (e) {
    return next(e);
  }
});

module.exports = router;

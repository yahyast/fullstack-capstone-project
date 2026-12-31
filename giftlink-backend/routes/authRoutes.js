const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { connectToDatabase } = require("../models/db");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "giftlink-development-secret";

function createAuthToken(user) {
  const payload = {
    user: {
      id: user._id.toString(),
      email: user.email,
    },
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });
}

// POST /api/auth/register - register a new user
router.post("/register", async (req, res, next) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res
        .status(400)
        .json({ error: "First name, last name, email and password are required" });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return res.status(400).json({ error: "Invalid email format" });
    }

    const db = await connectToDatabase();
    const collection = db.collection("users");

    // Look up the user first to make sure the email is not already registered
    const existingUser = await collection.findOne({ email: email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await collection.insertOne({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: hashedPassword,
      createdAt: new Date(),
    });

    const newUser = {
      _id: result.insertedId,
      firstName: firstName,
      lastName: lastName,
      email: email,
    };

    const authtoken = createAuthToken(newUser);
    const userName = `${firstName} ${lastName}`.trim();

    return res.status(200).json({ authtoken, userName, userEmail: email });
  } catch (e) {
    return next(e);
  }
});

// POST /api/auth/login - authenticate an existing user
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const db = await connectToDatabase();
    const collection = db.collection("users");

    // Locate the current user in the database
    const theUser = await collection.findOne({ email: email });

    if (!theUser) {
      return res.status(404).json({ error: "User not found" });
    }

    const passwordMatches = await bcrypt.compare(password, theUser.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid password" });
    }

    const userName = `${theUser.firstName} ${theUser.lastName}`.trim();
    const authtoken = createAuthToken(theUser);

    return res.status(200).json({
      authtoken,
      userName,
      userEmail: theUser.email,
    });
  } catch (e) {
    return next(e);
  }
});

// PUT /api/auth/update - update the current user's profile
router.put("/update", async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: "Authorization token is required" });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ error: "Invalid or expired token" });
    }

    const db = await connectToDatabase();
    const collection = db.collection("users");
    const currentUser = await collection.findOne({ email: decoded.user.email });

    if (!currentUser) {
      return res.status(404).json({ error: "User not found" });
    }

    const updates = {};
    if (req.body.firstName) updates.firstName = req.body.firstName;
    if (req.body.lastName) updates.lastName = req.body.lastName;
    if (req.body.email) updates.email = req.body.email;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No profile fields to update" });
    }

    await collection.updateOne({ _id: currentUser._id }, { $set: updates });

    const updatedUser = await collection.findOne({ _id: currentUser._id });
    return res.status(200).json({
      userName: `${updatedUser.firstName} ${updatedUser.lastName}`.trim(),
      userEmail: updatedUser.email,
    });
  } catch (e) {
    return next(e);
  }
});

module.exports = router;

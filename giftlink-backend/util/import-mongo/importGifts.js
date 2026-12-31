const fs = require("fs");
const path = require("path");
const { connectToDatabase, closeDatabase } = require("../../models/db");

// Load the seed data that ships with the repository and insert it into MongoDB.
const gifts = JSON.parse(
  fs.readFileSync(path.join(__dirname, "gifts.json"), "utf8")
);

async function importGifts() {
  try {
    const db = await connectToDatabase();
    const collection = db.collection("gifts");

    await collection.deleteMany({});
    const result = await collection.insertMany(gifts);

    console.log(`Inserted ${result.insertedCount} documents into giftdb.gifts`);
    const count = await collection.countDocuments();
    console.log(`Total documents in giftdb.gifts: ${count}`);
  } catch (e) {
    console.error("Failed to import gifts:", e);
    process.exitCode = 1;
  } finally {
    await closeDatabase();
  }
}

importGifts();

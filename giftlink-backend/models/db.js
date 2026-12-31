const { MongoClient } = require("mongodb");
require("dotenv").config();

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "giftdb";

let client = null;
let db = null;

/**
 * Connect to MongoDB and return the giftdb database handle.
 * Reuses the existing connection when one is already open.
 */
async function connectToDatabase() {
  if (db) {
    return db;
  }

  client = new MongoClient(MONGO_URL);
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`Connected to MongoDB database "${DB_NAME}"`);
  return db;
}

async function closeDatabase() {
  if (client) {
    await client.close();
    client = null;
    db = null;
  }
}

module.exports = { connectToDatabase, closeDatabase };

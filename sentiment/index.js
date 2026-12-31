const express = require("express");
const natural = require("natural");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

const analyzer = new natural.SentimentAnalyzer(
  "English",
  natural.PorterStemmer,
  "afinn"
);
const tokenizer = new natural.WordTokenizer();

// POST /sentiment - score the sentiment of a short piece of text
app.post("/sentiment", (req, res) => {
  const sentence = req.body && req.body.sentence;
  if (!sentence || typeof sentence !== "string") {
    return res.status(400).json({ error: "A sentence is required" });
  }

  const tokens = tokenizer.tokenize(sentence);
  const score = analyzer.getSentiment(tokens);
  let classification = "neutral";
  if (score > 0) classification = "positive";
  if (score < 0) classification = "negative";

  return res.status(200).json({ sentence, score, classification });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "giftlink-sentiment" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GiftLink sentiment service listening on port ${PORT}`);
  });
}

module.exports = app;

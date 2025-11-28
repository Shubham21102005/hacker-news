// src/lib/sentiment.js - Local sentiment analysis with API fallback
import axios from "axios";

const options = {
  method: "POST",
  url: "https://twinword-sentiment-analysis.p.rapidapi.com/analyze/",
  headers: {
    "content-type": "application/json",
    "x-rapidapi-key": import.meta.env.VITE_RAPID_API_KEY,
    "x-rapidapi-host": "twinword-sentiment-analysis.p.rapidapi.com",
  },
  data: { text: "" },
};

// Simple keyword-based sentiment analysis
const analyzeLocalSentiment = (text) => {
  const lowerText = text.toLowerCase();

  const positiveWords = [
    "breakthrough",
    "amazing",
    "excellent",
    "great",
    "awesome",
    "innovative",
    "revolutionary",
    "success",
    "win",
    "best",
    "beautiful",
    "perfect",
    "love",
    "incredible",
    "fantastic",
    "brilliant",
    "outstanding",
    "superior",
    "impressive",
    "wonderful",
    "stellar",
    "remarkable",
    "exceptional",
    "good",
    "achievement",
    "advance",
    "improved",
    "boost",
    "gains",
    "milestone",
    "celebrate",
    "victory",
    "triumph",
    "efficient",
    "elegant",
    "powerful",
  ];

  const negativeWords = [
    "fail",
    "failure",
    "worst",
    "terrible",
    "awful",
    "bad",
    "poor",
    "broken",
    "problem",
    "issue",
    "bug",
    "crash",
    "error",
    "wrong",
    "concern",
    "threat",
    "warning",
    "危险",
    "risk",
    "危",
    "危机",
    "crisis",
    "disaster",
    "harm",
    "damage",
    "flaw",
    "vulnerable",
    "attack",
    "breach",
    "leak",
    "scandal",
    "controversy",
    "protest",
    "ban",
    "lawsuit",
    "illegal",
    "fraud",
    "scam",
    "layoff",
    "shutdown",
    "decline",
    "loss",
    "losing",
    "killed",
    "death",
    "suffering",
    "pain",
    "struggle",
    "difficult",
    "impossible",
    "unfortunate",
  ];

  let score = 0;

  // Count positive and negative words
  positiveWords.forEach((word) => {
    if (lowerText.includes(word)) score += 0.3;
  });

  negativeWords.forEach((word) => {
    if (lowerText.includes(word)) score -= 0.3;
  });

  // Determine type based on score
  let type = "neutral";
  if (score > 0.2) type = "positive";
  else if (score < -0.2) type = "negative";

  return { type, score };
};

export const analyzeSentiment = async (text) => {
  if (!text || text.trim().length < 3) {
    return { type: "neutral", score: 0 };
  }

  // Try API first, fallback to local if it fails
  try {
    const { data } = await axios({ ...options, data: { text: text.trim() } });
    console.log(
      "Sentiment API response for:",
      text.substring(0, 50),
      "->",
      data
    );
    return {
      type: data.type,
      score: data.score,
    };
  } catch (error) {
    // If API fails (rate limit, network error, etc), use local analysis
    console.log(
      "Using local sentiment analysis for:",
      text.substring(0, 50),
      "(API unavailable)"
    );
    return analyzeLocalSentiment(text);
  }
};

export const analyzeSentiment = async (text) => {
  if (!text || text.trim().length < 3) {
    return "neutral";
  }
  try {
    const response = fetch("http://text-processing.com/api/sentiment/", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ text: text.trim() }), // Simple form data
    });

    const data = await response.json();
    let type;
    if (data.label === "pos") {
      type = "positive";
    } else if (data.label === "neg") {
      type = "negative";
    } else {
      type = "neutral";
    }
    const probs = data.probability;
    const score = Math.max(probs.neg, probs.neutral, probs.pos);
    return { type, score };
  } catch (error) {
    console.error("Error analyzing sentiment:", error);
    return { type: "neutral", score: 0 };
  }
};

const express = require("express");
const { analyzeContent } = require("../services/ai");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { text, imageData } = req.body;

    if (!text && !imageData) {
      return res.status(400).json({ error: "No content provided for analysis" });
    }

    console.log("Analysis started...");
    const result = await analyzeContent(text, imageData || null);
    console.log("Analysis complete");

    res.json(result);
  } catch (err) {
    console.error("Analysis error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze content" });
  }
});

module.exports = router;

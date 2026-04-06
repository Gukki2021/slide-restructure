const express = require("express");
const { generateSlides } = require("../services/ai");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { summary, keyPoints, structure, styleId } = req.body;

    if (!structure) {
      return res.status(400).json({ error: "No structure provided" });
    }

    console.log(`Slide generation started (style: ${styleId || "default"})...`);
    const result = await generateSlides(summary, keyPoints, structure, styleId);
    console.log(`Slide generation complete: ${result.slides.length} slides`);

    res.json(result);
  } catch (err) {
    console.error("Generation error:", err);
    res.status(500).json({ error: err.message || "Failed to generate slides" });
  }
});

module.exports = router;

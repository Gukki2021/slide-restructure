const express = require("express");
const { generatePptxBuffer } = require("../services/pptx");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { slides, style } = req.body;

    if (!slides || !Array.isArray(slides) || slides.length === 0) {
      return res.status(400).json({ error: "No slides provided for export" });
    }

    console.log(`PPTX export started: ${slides.length} slides`);
    const buffer = await generatePptxBuffer(slides, style || {});
    console.log("PPTX export complete");

    res.set({
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition": 'attachment; filename="presentation.pptx"',
      "Content-Length": buffer.length,
    });

    res.send(buffer);
  } catch (err) {
    console.error("Export error:", err);
    res.status(500).json({ error: err.message || "Failed to export PPTX" });
  }
});

module.exports = router;

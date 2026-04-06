const express = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { parseFile } = require("../services/parser");

const router = express.Router();

const storage = multer.diskStorage({
  destination: path.join(__dirname, "..", "uploads"),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB
  fileFilter: (_req, file, cb) => {
    const allowed = [".pdf", ".docx", ".pptx", ".png", ".jpg", ".jpeg", ".txt"];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${ext} is not supported`));
    }
  },
});

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const { originalname, mimetype, path: filePath } = req.file;
    const ext = path.extname(originalname).toLowerCase();

    console.log(`File uploaded: ${originalname} (${mimetype})`);

    const parsed = await parseFile(filePath, ext);

    const id = uuidv4();
    const fileType = ext.replace(".", "");

    res.json({
      id,
      fileName: originalname,
      fileType,
      text: parsed.text,
      ...(parsed.isImage && { imageData: parsed.imageData }),
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message || "Failed to process uploaded file" });
  }
});

// Handle multer errors
router.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File size exceeds 20MB limit" });
    }
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: err.message || "Upload failed" });
});

module.exports = router;

const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const AdmZip = require("adm-zip");

/**
 * Parse an uploaded file and extract its text content.
 * @param {string} filePath - Absolute path to the uploaded file
 * @param {string} ext - File extension (e.g. ".pdf", ".docx")
 * @returns {{ text: string, isImage: boolean, imageData?: string }}
 */
async function parseFile(filePath, ext) {
  switch (ext) {
    case ".pdf":
      return parsePdf(filePath);
    case ".docx":
      return parseDocx(filePath);
    case ".pptx":
      return parsePptx(filePath);
    case ".png":
    case ".jpg":
    case ".jpeg":
      return parseImage(filePath, ext);
    case ".txt":
      return parseTxt(filePath);
    default:
      throw new Error(`Unsupported file type: ${ext}`);
  }
}

async function parsePdf(filePath) {
  const buffer = fs.readFileSync(filePath);
  const data = await pdfParse(buffer);
  return { text: data.text.trim(), isImage: false };
}

async function parseDocx(filePath) {
  const result = await mammoth.extractRawText({ path: filePath });
  return { text: result.value.trim(), isImage: false };
}

async function parsePptx(filePath) {
  const zip = new AdmZip(filePath);
  const entries = zip.getEntries();

  // Collect slide XML entries and sort by slide number
  const slideEntries = entries
    .filter((entry) => /^ppt\/slides\/slide\d+\.xml$/.test(entry.entryName))
    .sort((a, b) => {
      const numA = parseInt(a.entryName.match(/slide(\d+)/)[1], 10);
      const numB = parseInt(b.entryName.match(/slide(\d+)/)[1], 10);
      return numA - numB;
    });

  const texts = [];

  for (const entry of slideEntries) {
    const xml = entry.getData().toString("utf-8");
    // Strip all XML tags and decode common entities
    const text = xml
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
      .replace(/\s+/g, " ")
      .trim();

    if (text) {
      const slideNum = entry.entryName.match(/slide(\d+)/)[1];
      texts.push(`[Slide ${slideNum}] ${text}`);
    }
  }

  return { text: texts.join("\n\n"), isImage: false };
}

async function parseImage(filePath, ext) {
  const buffer = fs.readFileSync(filePath);
  const base64 = buffer.toString("base64");

  const mediaTypeMap = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
  };

  return {
    text: "[IMAGE_CONTENT]",
    isImage: true,
    imageData: base64,
    mediaType: mediaTypeMap[ext] || "image/png",
  };
}

async function parseTxt(filePath) {
  const text = fs.readFileSync(filePath, "utf-8");
  return { text: text.trim(), isImage: false };
}

module.exports = { parseFile };

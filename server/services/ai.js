const Anthropic = require("@anthropic-ai/sdk");
const {
  ANALYZE_SYSTEM_PROMPT,
  GENERATE_SYSTEM_PROMPT,
  analyzePrompt,
  generatePrompt,
} = require("../utils/prompts");

const client = new Anthropic();
const MODEL = "claude-sonnet-4-20250514";

/**
 * Strip markdown code fences from a string if present.
 */
function stripCodeFences(text) {
  let cleaned = text.trim();
  // Remove ```json ... ``` or ``` ... ```
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\s*\n?/, "").replace(/\n?```\s*$/, "");
  }
  return cleaned.trim();
}

/**
 * Safely parse JSON from an AI response, handling code fences.
 */
function safeJsonParse(text) {
  const cleaned = stripCodeFences(text);
  try {
    return JSON.parse(cleaned);
  } catch (err) {
    // Try to find the first { and last } for a fallback
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      const substring = cleaned.slice(firstBrace, lastBrace + 1);
      return JSON.parse(substring);
    }
    throw new Error(`Failed to parse AI response as JSON: ${err.message}`);
  }
}

/**
 * Analyze content and return structured breakdown.
 * @param {string} text - Extracted text content
 * @param {string|null} imageData - Base64 image data (for image uploads)
 * @returns {{ summary: string, keyPoints: string[], structures: object[] }}
 */
async function analyzeContent(text, imageData = null) {
  const userContent = [];

  if (imageData) {
    // Determine media type from base64 header or default to png
    const mediaType = "image/png";
    userContent.push({
      type: "image",
      source: {
        type: "base64",
        media_type: mediaType,
        data: imageData,
      },
    });
    userContent.push({
      type: "text",
      text: analyzePrompt(
        text === "[IMAGE_CONTENT]"
          ? "Please analyze the image content above."
          : text
      ),
    });
  } else {
    userContent.push({
      type: "text",
      text: analyzePrompt(text),
    });
  }

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    system: ANALYZE_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: userContent,
      },
    ],
  });

  const rawText = response.content[0].text;
  const result = safeJsonParse(rawText);

  // Validate expected shape
  if (!result.summary || !result.keyPoints || !result.structures) {
    throw new Error("AI response missing required fields (summary, keyPoints, structures)");
  }

  return result;
}

/**
 * Generate slide content from a chosen structure.
 * @param {string} summary
 * @param {string[]} keyPoints
 * @param {object} structure
 * @param {string} styleId
 * @returns {{ slides: object[] }}
 */
async function generateSlides(summary, keyPoints, structure, styleId) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 4096,
    system: GENERATE_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: generatePrompt(summary, keyPoints, structure),
      },
    ],
  });

  const rawText = response.content[0].text;
  const result = safeJsonParse(rawText);

  if (!result.slides || !Array.isArray(result.slides)) {
    throw new Error("AI response missing slides array");
  }

  return { slides: result.slides };
}

module.exports = { analyzeContent, generateSlides };

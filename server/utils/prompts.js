/**
 * System prompt for content analysis.
 */
const ANALYZE_SYSTEM_PROMPT =
  "You are a senior management consultant at McKinsey. You specialize in transforming raw content into structured, insight-driven presentations. Always think in terms of the MECE principle, pyramid structure, and 'so what' logic elevation.";

/**
 * System prompt for slide generation.
 */
const GENERATE_SYSTEM_PROMPT =
  "You are a presentation designer who creates consulting-quality slide decks. Generate detailed content for each slide following the given structure. Every slide must be clear, concise, and action-oriented.";

/**
 * Build the user prompt for content analysis.
 * @param {string} text - The extracted text content
 * @returns {string}
 */
function analyzePrompt(text) {
  return `Analyze the following content and produce a structured breakdown for a presentation.

Return ONLY valid JSON (no markdown code fences, no extra text) matching this exact schema:

{
  "summary": "A concise 2-3 sentence executive summary of the content",
  "keyPoints": ["array of 5-10 key insights extracted from the content"],
  "structures": [
    {
      "id": "unique-id-string",
      "name": "Structure Name (e.g. Pyramid Principle)",
      "description": "Brief description of why this structure fits the content",
      "outline": [
        {
          "slideNumber": 1,
          "title": "Slide title",
          "purpose": "What this slide accomplishes",
          "keyPoints": ["key point 1", "key point 2"]
        }
      ]
    }
  ]
}

Requirements:
- Provide exactly 3 different structures. Choose the 3 most appropriate from: "Pyramid Principle", "MECE Framework", "Situation-Complication-Resolution", "Problem-Solution-Impact", "Executive Summary Flow".
- Each structure should have 6-12 slides in the outline.
- Each id should be a unique string like "struct-1", "struct-2", "struct-3".
- Key points in the outline should be concise phrases, not full sentences.

CONTENT TO ANALYZE:
${text}`;
}

/**
 * Build the user prompt for slide generation.
 * @param {string} summary
 * @param {string[]} keyPoints
 * @param {object} structure - The chosen structure with its outline
 * @returns {string}
 */
function generatePrompt(summary, keyPoints, structure) {
  return `Generate detailed slide content for a consulting-quality presentation.

Context:
- Summary: ${summary}
- Key Points: ${JSON.stringify(keyPoints)}
- Structure: ${structure.name}
- Outline: ${JSON.stringify(structure.outline)}

Return ONLY valid JSON (no markdown code fences, no extra text) matching this exact schema:

{
  "slides": [
    {
      "slideNumber": 1,
      "layout": "title-slide",
      "title": "Presentation Title",
      "subtitle": "Subtitle or tagline",
      "bullets": ["bullet 1", "bullet 2", "bullet 3"],
      "notes": "Speaker notes for this slide"
    }
  ]
}

Requirements:
- Follow the structure outline for slide count, titles, and purpose.
- The first slide MUST have layout "title-slide".
- The last slide MUST have layout "key-takeaway".
- Other slides should use layouts from: "section-header", "content", "two-column".
- Use "section-header" for transition slides between major sections.
- Each slide must have 3-5 bullets (concise, action-oriented phrases).
- Subtitle can be an empty string if not needed.
- Speaker notes should be 1-3 sentences guiding the presenter.
- Valid layout values: "title-slide", "section-header", "content", "two-column", "key-takeaway"`;
}

module.exports = {
  ANALYZE_SYSTEM_PROMPT,
  GENERATE_SYSTEM_PROMPT,
  analyzePrompt,
  generatePrompt,
};

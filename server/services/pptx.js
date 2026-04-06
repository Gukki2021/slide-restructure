const PptxGenJS = require("pptxgenjs");

const DEFAULT_STYLE = {
  primary: "#003A70",
  secondary: "#0078D4",
  accent: "#00BCF2",
  background: "#FFFFFF",
  text: "#1A1A1A",
  font: "Calibri",
};

/**
 * Generate a PPTX buffer from slides and style configuration.
 * @param {object[]} slides - Array of slide objects
 * @param {object} style - Visual style settings
 * @returns {Buffer}
 */
async function generatePptxBuffer(slides, style = {}) {
  const s = { ...DEFAULT_STYLE, ...style };
  const pres = new PptxGenJS();

  pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 inches
  pres.author = "Slide Restructure AI";
  pres.subject = "AI-Generated Presentation";

  for (const slideData of slides) {
    const slide = pres.addSlide();
    slide.background = { fill: s.background };

    switch (slideData.layout) {
      case "title-slide":
        renderTitleSlide(slide, slideData, s);
        break;
      case "section-header":
        renderSectionHeader(slide, slideData, s);
        break;
      case "content":
        renderContentSlide(slide, slideData, s);
        break;
      case "two-column":
        renderTwoColumn(slide, slideData, s);
        break;
      case "key-takeaway":
        renderKeyTakeaway(slide, slideData, s);
        break;
      default:
        renderContentSlide(slide, slideData, s);
    }

    // Slide numbers (except title slide)
    if (slideData.layout !== "title-slide") {
      slide.addText(String(slideData.slideNumber), {
        x: 12.3,
        y: 7.0,
        w: 0.8,
        h: 0.35,
        fontSize: 10,
        color: "999999",
        align: "right",
        fontFace: s.font,
      });
    }

    // Speaker notes
    if (slideData.notes) {
      slide.addNotes(slideData.notes);
    }
  }

  const buffer = await pres.write({ outputType: "nodebuffer" });
  return buffer;
}

function renderTitleSlide(slide, data, s) {
  // Title
  slide.addText(data.title || "Untitled Presentation", {
    x: 0.8,
    y: 2.0,
    w: 11.7,
    h: 1.5,
    fontSize: 44,
    fontFace: s.font,
    color: s.primary.replace("#", ""),
    bold: true,
    align: "center",
    valign: "middle",
  });

  // Subtitle
  if (data.subtitle) {
    slide.addText(data.subtitle, {
      x: 1.5,
      y: 3.6,
      w: 10.3,
      h: 0.9,
      fontSize: 20,
      fontFace: s.font,
      color: s.text.replace("#", ""),
      align: "center",
      valign: "middle",
    });
  }

  // Bottom color bar
  slide.addShape("rect", {
    x: 0,
    y: 6.7,
    w: 13.33,
    h: 0.8,
    fill: { color: s.primary.replace("#", "") },
  });
}

function renderSectionHeader(slide, data, s) {
  // Accent line
  slide.addShape("rect", {
    x: 5.6,
    y: 3.0,
    w: 2.1,
    h: 0.06,
    fill: { color: s.accent.replace("#", "") },
  });

  // Title centered
  slide.addText(data.title || "", {
    x: 1.0,
    y: 3.2,
    w: 11.3,
    h: 1.5,
    fontSize: 36,
    fontFace: s.font,
    color: s.primary.replace("#", ""),
    bold: true,
    align: "center",
    valign: "middle",
  });

  // Subtitle if present
  if (data.subtitle) {
    slide.addText(data.subtitle, {
      x: 2.0,
      y: 4.7,
      w: 9.3,
      h: 0.7,
      fontSize: 18,
      fontFace: s.font,
      color: s.text.replace("#", ""),
      align: "center",
    });
  }
}

function renderContentSlide(slide, data, s) {
  // Title bar area
  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.06,
    fill: { color: s.primary.replace("#", "") },
  });

  // Title
  slide.addText(data.title || "", {
    x: 0.8,
    y: 0.3,
    w: 11.7,
    h: 0.8,
    fontSize: 28,
    fontFace: s.font,
    color: s.primary.replace("#", ""),
    bold: true,
    valign: "middle",
  });

  // Subtitle
  if (data.subtitle) {
    slide.addText(data.subtitle, {
      x: 0.8,
      y: 1.1,
      w: 11.7,
      h: 0.5,
      fontSize: 16,
      fontFace: s.font,
      color: "666666",
      italic: true,
    });
  }

  // Bullets
  const bullets = (data.bullets || []).map((b) => ({
    text: b,
    options: {
      fontSize: 16,
      fontFace: s.font,
      color: s.text.replace("#", ""),
      bullet: { code: "2022" },
      paraSpaceAfter: 8,
    },
  }));

  if (bullets.length > 0) {
    slide.addText(bullets, {
      x: 0.8,
      y: 1.8,
      w: 11.0,
      h: 4.8,
      valign: "top",
      lineSpacingMultiple: 1.3,
    });
  }
}

function renderTwoColumn(slide, data, s) {
  // Top accent line
  slide.addShape("rect", {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.06,
    fill: { color: s.primary.replace("#", "") },
  });

  // Title
  slide.addText(data.title || "", {
    x: 0.8,
    y: 0.3,
    w: 11.7,
    h: 0.8,
    fontSize: 28,
    fontFace: s.font,
    color: s.primary.replace("#", ""),
    bold: true,
    valign: "middle",
  });

  // Split bullets into two columns
  const allBullets = data.bullets || [];
  const mid = Math.ceil(allBullets.length / 2);
  const leftBullets = allBullets.slice(0, mid);
  const rightBullets = allBullets.slice(mid);

  const makeBullets = (items) =>
    items.map((b) => ({
      text: b,
      options: {
        fontSize: 16,
        fontFace: s.font,
        color: s.text.replace("#", ""),
        bullet: { code: "2022" },
        paraSpaceAfter: 8,
      },
    }));

  // Left column
  if (leftBullets.length > 0) {
    slide.addText(makeBullets(leftBullets), {
      x: 0.8,
      y: 1.6,
      w: 5.5,
      h: 5.0,
      valign: "top",
      lineSpacingMultiple: 1.3,
    });
  }

  // Divider line
  slide.addShape("rect", {
    x: 6.6,
    y: 1.8,
    w: 0.03,
    h: 4.5,
    fill: { color: "CCCCCC" },
  });

  // Right column
  if (rightBullets.length > 0) {
    slide.addText(makeBullets(rightBullets), {
      x: 7.0,
      y: 1.6,
      w: 5.5,
      h: 5.0,
      valign: "top",
      lineSpacingMultiple: 1.3,
    });
  }
}

function renderKeyTakeaway(slide, data, s) {
  // Accent background band
  slide.addShape("rect", {
    x: 0.5,
    y: 1.5,
    w: 12.33,
    h: 5.0,
    fill: { color: s.accent.replace("#", "") + "18" },
    rectRadius: 0.1,
  });

  // Title
  slide.addText(data.title || "Key Takeaways", {
    x: 1.0,
    y: 0.5,
    w: 11.3,
    h: 1.0,
    fontSize: 32,
    fontFace: s.font,
    color: s.primary.replace("#", ""),
    bold: true,
    align: "center",
    valign: "middle",
  });

  // Key bullets centered and large
  const bullets = (data.bullets || []).map((b) => ({
    text: b,
    options: {
      fontSize: 20,
      fontFace: s.font,
      color: s.text.replace("#", ""),
      bullet: { code: "2713" },
      paraSpaceAfter: 12,
      align: "center",
    },
  }));

  if (bullets.length > 0) {
    slide.addText(bullets, {
      x: 1.5,
      y: 2.0,
      w: 10.3,
      h: 4.2,
      valign: "top",
      lineSpacingMultiple: 1.4,
    });
  }
}

module.exports = { generatePptxBuffer };

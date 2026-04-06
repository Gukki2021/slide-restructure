# SlideAI — AI-Powered Slide Restructuring Tool

## 1. Product Information Architecture

```
SlideAI
├── Input Layer
│   ├── File Upload (PPT, Word, PDF, Image)
│   ├── Raw Text Paste
│   └── Content Parser (extracts text from any format)
├── Intelligence Layer
│   ├── Content Analysis (Claude AI)
│   │   ├── Summary Extraction
│   │   ├── Key Point Identification
│   │   └── Structure Proposal (3 options)
│   └── Slide Generation (Claude AI)
│       ├── Content-to-Slide Mapping
│       ├── Layout Assignment
│       └── Speaker Notes Generation
├── Presentation Layer
│   ├── Structure Selection UI
│   ├── Visual Style Selection
│   ├── Slide Preview & Editor
│   └── Export Engine (PPTX)
└── Output Layer
    └── Downloadable .pptx File
```

## 2. User Flow

```
[Start]
   │
   ▼
[Step 1: Upload Content]
   │  Upload file (drag & drop) OR paste raw text
   │  → System parses and extracts text
   │  → Auto-triggers AI analysis
   ▼
[Step 2: Review & Select Structure]
   │  View AI-generated summary & key points
   │  Choose from 3 consulting-style structures:
   │    - e.g., Pyramid Principle
   │    - e.g., Situation-Complication-Resolution
   │    - e.g., MECE Framework
   ▼
[Step 3: Choose Visual Style]
   │  Pick from 4 visual themes:
   │    - McKinsey Blue (corporate, clean)
   │    - Bain Red (bold, structured)
   │    - Minimal Dark (modern, sleek)
   │    - Modern Gradient (creative, vibrant)
   │  → Auto-triggers slide generation
   ▼
[Step 4: Preview & Edit]
   │  View generated slide deck
   │  Edit any slide (title, bullets, notes, layout)
   │  Navigate between slides via thumbnails
   ▼
[Step 5: Export]
   │  Click "Export as .pptx"
   │  → Download editable PowerPoint file
   ▼
[Done] — or [Start Over]
```

## 3. Page Wireframes

### Step 1: Upload
```
┌──────────────────────────────────────────────────┐
│  SlideAI                    ① ─ ② ─ ③ ─ ④ ─ ⑤  │
├──────────────────────────────────────────────────┤
│                                                  │
│         ┌──────────────────────────┐             │
│         │                          │             │
│         │     📁 Drop your file    │             │
│         │     or click to browse   │             │
│         │                          │             │
│         │  PDF, DOCX, PPTX, Image  │             │
│         └──────────────────────────┘             │
│                                                  │
│         ── Or paste your content ──              │
│         ┌──────────────────────────┐             │
│         │                          │             │
│         │     [textarea]           │             │
│         │                          │             │
│         └──────────────────────────┘             │
│         [Analyze Text]                           │
│                                                  │
└──────────────────────────────────────────────────┘
```

### Step 2: Structure Selection
```
┌──────────────────────────────────────────────────┐
│  SlideAI                    ① ─ ② ─ ③ ─ ④ ─ ⑤  │
├──────────────────────────────────────────────────┤
│  Summary: "This content covers..."               │
│  Key Points: • Point 1  • Point 2  • Point 3    │
│──────────────────────────────────────────────────│
│  Choose a Structure:                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐         │
│  │ Pyramid  │ │  SCR     │ │  MECE    │         │
│  │ Principle│ │ Framework│ │ Breakdown│         │
│  │          │ │          │ │          │         │
│  │ 1. Title │ │ 1. Title │ │ 1. Title │         │
│  │ 2. Setup │ │ 2. Sit.  │ │ 2. Cat A │         │
│  │ 3. Args  │ │ 3. Comp. │ │ 3. Cat B │         │
│  │ 4. Close │ │ 4. Res.  │ │ 4. Cat C │         │
│  │ [Select] │ │ [Select] │ │ [Select] │         │
│  └──────────┘ └──────────┘ └──────────┘         │
└──────────────────────────────────────────────────┘
```

### Step 3: Style Selection
```
┌──────────────────────────────────────────────────┐
│  SlideAI                    ① ─ ② ─ ③ ─ ④ ─ ⑤  │
├──────────────────────────────────────────────────┤
│  Choose a Visual Style:                          │
│  ┌────────────────┐  ┌────────────────┐          │
│  │ ████████████   │  │ ████████████   │          │
│  │ McKinsey Blue  │  │ Bain Red       │          │
│  │ ■ ■ ■          │  │ ■ ■ ■          │          │
│  └────────────────┘  └────────────────┘          │
│  ┌────────────────┐  ┌────────────────┐          │
│  │ ████████████   │  │ ████████████   │          │
│  │ Minimal Dark   │  │ Modern Gradient│          │
│  │ ■ ■ ■          │  │ ■ ■ ■          │          │
│  └────────────────┘  └────────────────┘          │
└──────────────────────────────────────────────────┘
```

### Step 4: Preview & Edit
```
┌──────────────────────────────────────────────────┐
│  SlideAI                    ① ─ ② ─ ③ ─ ④ ─ ⑤  │
├──────────┬───────────────────────────────────────┤
│ Slides   │                                       │
│ ┌──────┐ │  ┌─────────────────────────────────┐  │
│ │  1   │ │  │                                 │  │
│ └──────┘ │  │     [Slide Preview Area]        │  │
│ ┌──────┐ │  │                                 │  │
│ │  2 ● │ │  │     Title: "Key Findings"       │  │
│ └──────┘ │  │     • Bullet 1                  │  │
│ ┌──────┐ │  │     • Bullet 2                  │  │
│ │  3   │ │  │     • Bullet 3                  │  │
│ └──────┘ │  │                                 │  │
│ ┌──────┐ │  └─────────────────────────────────┘  │
│ │  4   │ │  Speaker Notes ▼                      │
│ └──────┘ │  [✏️ Edit]                             │
│          │                                       │
│          │  [████ Export as .pptx ████]           │
│          │  [Start Over]                         │
└──────────┴───────────────────────────────────────┘
```

## 4. Frontend Component Structure

```
<AppProvider>                    # React Context + Reducer
  <Layout>                       # Shell: header + step indicator + main
    ├── <UploadZone />           # Step 1: drag-drop + text paste
    ├── <StructureSelector>      # Step 2: structure cards
    │   └── <ParsedSummary />    #   AI summary + key points
    ├── <StyleSelector />        # Step 3: 4 visual theme cards
    ├── <SlidePreview>           # Step 4: deck viewer
    │   ├── Slide thumbnails     #   Left sidebar nav
    │   ├── Slide renderer       #   Center preview (layout-aware)
    │   ├── <SlideEditor />      #   Modal for editing a slide
    │   └── <ExportButton />     #   Download .pptx
    └── Loading / Error overlays
```

### State Flow
```
AppContext State:
  step (1-5) → controls which component renders
  file → set after upload
  parsedText → extracted content
  analysis → { summary, keyPoints, structures[] }
  selectedStructure → user's choice
  selectedStyle → user's theme choice
  slides[] → generated deck content
  loading / loadingMessage → overlay control
  error → toast display
```

## 5. Backend Architecture

```
Express Server (port 3001)
│
├── POST /api/upload
│   └── Multer → Parser Service
│       ├── PDF → pdf-parse
│       ├── DOCX → mammoth
│       ├── PPTX → adm-zip (extract slide XML)
│       ├── Image → base64 encode (for Claude vision)
│       └── TXT → fs.readFile
│
├── POST /api/analyze
│   └── AI Service → Claude API (claude-sonnet-4-20250514)
│       ├── System: Senior consultant persona
│       ├── Input: extracted text (or image via vision)
│       └── Output: summary + keyPoints + 3 structures
│
├── POST /api/generate
│   └── AI Service → Claude API
│       ├── Input: summary + keyPoints + selected structure + style
│       └── Output: slides[] with layout, content, notes
│
└── POST /api/export
    └── PPTX Service → pptxgenjs
        ├── Apply visual style (colors, fonts)
        ├── Render each slide by layout type
        └── Return .pptx buffer as download
```

## 6. Data Schema

### ParsedContent
```javascript
{
  id: "uuid",
  fileName: "quarterly-report.pdf",
  fileType: "application/pdf",
  text: "Full extracted text...",
  isImage: false,
  imageData: null  // base64 if image
}
```

### AnalysisResult
```javascript
{
  summary: "This document presents...",
  keyPoints: [
    "Revenue grew 15% YoY",
    "Three new market segments identified",
    "Operational efficiency improved by 8%"
  ],
  structures: [
    {
      id: "struct-1",
      name: "Pyramid Principle",
      description: "Lead with the conclusion, then support with arguments",
      outline: [
        { slideNumber: 1, title: "Executive Summary", purpose: "Key conclusion upfront", keyPoints: ["..."] },
        { slideNumber: 2, title: "Supporting Argument 1", purpose: "First pillar", keyPoints: ["..."] },
        // ...
      ]
    },
    // 2 more structures
  ]
}
```

### GeneratedSlide
```javascript
{
  slideNumber: 1,
  layout: "title-slide",  // title-slide | section-header | content | two-column | key-takeaway
  title: "Q3 Strategic Review",
  subtitle: "Driving Growth Through Innovation",
  bullets: [
    "Revenue exceeded targets by 12%",
    "Three new partnerships established",
    "Market expansion into APAC"
  ],
  notes: "Speaker notes for this slide..."
}
```

### VisualStyle
```javascript
{
  id: "mckinsey",
  name: "McKinsey Blue",
  primary: "#003A70",
  secondary: "#0078D4",
  accent: "#00BCF2",
  background: "#FFFFFF",
  text: "#1A1A1A",
  font: "Calibri"
}
```

## 7. Prompt Workflow

### Stage 1: Content Analysis Prompt

**System:**
> You are a senior management consultant at McKinsey. You specialize in transforming raw content into structured, insight-driven presentations. Always think in terms of the MECE principle, pyramid structure, and 'so what' logic elevation.

**User:**
> Analyze the following content and extract structured insights for a consulting-style presentation.
>
> Return a JSON object with:
> - `summary`: 2-3 sentence overview
> - `keyPoints`: array of 5-10 key insights (concise, action-oriented)
> - `structures`: array of exactly 3 different consulting frameworks, each with:
>   - `id`, `name`, `description`
>   - `outline`: array of slide objects { slideNumber, title, purpose, keyPoints[] }
>
> Structures should represent genuinely different approaches (e.g., Pyramid Principle, SCR, MECE breakdown).
> Each structure should have 5-10 slides.
>
> Content: {extracted_text}

### Stage 2: Slide Generation Prompt

**System:**
> You are a presentation designer who creates consulting-quality slide decks. Generate detailed content for each slide following the given structure. Focus on clarity, logic elevation, and the 'so what' for each point.

**User:**
> Generate a complete slide deck following this structure.
>
> Summary: {summary}
> Key Points: {keyPoints}
> Structure: {selected_structure_outline}
>
> For each slide provide:
> - `slideNumber`, `layout` (title-slide|section-header|content|two-column|key-takeaway)
> - `title`, `subtitle`, `bullets` (3-5 concise points), `notes` (speaker notes)
>
> First slide must be "title-slide", last must be "key-takeaway".
> Bullets should be insight-driven, not just descriptive.

### Fallback Strategy
- If content is too short (< 100 chars): generate a simpler 3-5 slide deck
- If content is messy/unparseable: use whatever text was extracted, note uncertainty in summary
- If Claude returns invalid JSON: strip markdown fences, retry parse, return error if still fails
- If image: use Claude vision to describe then analyze

## 8. MVP Build Plan

### Phase 1: Foundation (Core Infrastructure)
- [x] Express server with CORS, body parsing, error handling
- [x] File upload route with Multer
- [x] Content parser (PDF, DOCX, PPTX, TXT, Image)
- [x] React + Vite + TailwindCSS setup
- [x] App context with state management

### Phase 2: AI Pipeline (Intelligence Layer)
- [x] Claude API integration
- [x] Content analysis prompt & parsing
- [x] Slide generation prompt & parsing
- [x] Prompt templates with JSON schema examples

### Phase 3: User Interface (Interaction Layer)
- [x] Upload zone (drag-drop + text paste)
- [x] Parsed summary display
- [x] Structure selector (3 cards)
- [x] Style selector (4 themes)
- [x] Slide preview with layout rendering
- [x] Slide editor modal
- [x] Step indicator and navigation

### Phase 4: Export (Output Layer)
- [x] PPTX generation with pptxgenjs
- [x] Style-aware slide rendering
- [x] Layout-specific formatting
- [x] Download trigger

### Future Enhancements (Post-MVP)
- Chart/diagram generation
- Image search & placement
- Custom brand upload (logo, colors, fonts)
- Collaborative editing
- Template library
- Version history
- AI-powered slide notes enhancement
- Drag-and-drop slide reordering

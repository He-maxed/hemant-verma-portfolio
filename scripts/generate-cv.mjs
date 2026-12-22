/**
 * Generates public/Hemant-Verma-CV.pdf from verified profile and project facts.
 * Run with: npm run cv
 */
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = resolve(ROOT, "public/Hemant-Verma-CV.pdf");

const profile = {
  name: "Hemant Verma",
  positioning: "AI / ML Engineer | NLP | Python | Applied AI | Backend Engineering",
  email: "hemantioriverma@gmail.com",
  github: "github.com/He-maxed",
  linkedin: "linkedin.com/in/hemaxed",
  intro:
    "AI / ML Engineer working on applied NLP, Python backend systems, local-LLM tooling, and native Android ECG signal processing. M.Tech in Artificial Intelligence & Data Science. Focused on explainable, resilient software with documented trade-offs.",
  education: [
    {
      degree: "M.Tech, Artificial Intelligence & Data Science",
      institution: "C-DAC Noida / GGSIPU",
      detail:
        "Research and coursework across deep neural networks, NLP, LLMs, machine learning, and computer vision.",
    },
    {
      degree: "B.Tech, Information Technology",
      detail: "Foundations in software engineering, data systems, and computing.",
    },
  ],
  experience: [
    {
      title: "Software Engineering - Business & Product Analytics",
      detail:
        "Software engineering work involving business analytics, product performance, sales analysis, and data-driven decision-making.",
    },
    {
      title: "AI / NLP Projects & Internship - OCR and Speech AI",
      detail:
        "Project and internship experience working on OCR and speech AI problems, alongside applied ML/NLP development.",
    },
  ],
  certifications: [
    ["AI Platform: Qwik Start", "Google Cloud Community India (Nov 2022)"],
    ["Introduction to SQL for BigQuery and Cloud SQL", "Google Cloud Community India (Nov 2022)"],
    ["Computer System Security", "Indian Institute of Technology, Kanpur (Mar 2021)"],
  ],
  skills: [
    ["Languages", "Python, Kotlin, SQL, TypeScript, Java, C++"],
    [
      "AI & ML",
      "PyTorch, FastAI, NLP, AWD_LSTM text classification, Local LLMs (Ollama), structured extraction, scikit-learn, OCR & speech AI",
    ],
    ["Backend & Data", "Django, Django REST Framework, Flask, PostgreSQL, SQLite, Room, Pandas"],
    [
      "Android & DSP",
      "Jetpack Compose, Bluetooth LE / GATT, Polar BLE SDK, Butterworth filtering, Pan-Tompkins QRS detection, HRV (SDNN, RMSSD, pNN50)",
    ],
    [
      "Delivery",
      "Docker & Docker Compose, GitHub Actions, Pytest, Ruff, Playwright, Gunicorn / WhiteNoise, Next.js & Tailwind CSS",
    ],
  ],
  projects: [
    {
      name: "AI-Job-Search-auto-Apply",
      subtitle: "Provider-agnostic job-hunting intelligence layer (Python)",
      bullets: [
        "7 public ATS adapters behind a JobSource interface; verified board discovery with caching and rate limiting.",
        "Deterministic 0-100 fit score with A-D tiers and hard blockers; optional local Ollama enrichment.",
        "Provenance-validated resume tailoring, reviewable application packets, and a Playwright assistant with no submit action. Documented 472-test pytest suite.",
      ],
    },
    {
      name: "TaskFlow AI",
      subtitle: "Full-stack intelligent task management platform (Python / Docker)",
      bullets: [
        "Django + DRF backend with per-user isolation, Kanban board, productivity analytics, and PostgreSQL + Docker Compose.",
        "Compact FastAI AWD_LSTM priority classifier served by Flask with a 3s timeout, non-blocking fallback, manual override, and prediction audit log.",
        "16 passing pytest tests, Ruff clean, CI/CD, and v1.0.5 multi-platform GitHub releases.",
      ],
    },
    {
      name: "Polar-APP",
      subtitle: "Real-time ECG & HRV analysis for Polar H10 (Kotlin / Compose)",
      bullets: [
        "130 Hz raw ECG BLE streaming via Polar BLE SDK with Butterworth filters, 50/60 Hz notch, and Pan-Tompkins QRS energy integration.",
        "Adaptive R-peak detection, HRV metrics (SDNN, RMSSD, pNN50, lnRMSSD), and ECG-derived respiration.",
        "Room persistence, Compose UI with live ECG canvas and charts, Robolectric tests, and automated APK releases.",
      ],
    },
    {
      name: "Polar-Open-Source-App",
      subtitle: "Native Holter-style ECG recorder with PDF reporting (Kotlin)",
      bullets: [
        "Device-source abstraction with real H10 BLE and simulated P-QRS-T waveform sources through one pipeline.",
        "Foreground recording service, RR filtering, HRV metrics, ectopic beat labeling, Room storage, custom canvases, and native PDF export.",
      ],
    },
    {
      name: "PolarECG-APP",
      subtitle: "Polar H10 ECG logger with clinical-format PDF export (Kotlin)",
      bullets: [
        "BLE scan, live 8-second 130 Hz scrolling ECG, Room recording history, and iText 5 multi-strip PDF export with dual ECG/HR axes.",
      ],
    },
  ],
};

const clean = (s) =>
  s
    .replace(/[\u2014\u2013]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, "|")
    .replace(/\u2192/g, "->")
    .replace(/[^\x20-\x7E]/g, "");

const doc = await PDFDocument.create();
doc.setTitle("Hemant Verma - Curriculum Vitae");
doc.setAuthor(profile.name);
doc.setSubject("AI / ML Engineer CV");
doc.setCreator("hemant-verma-portfolio");

const font = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const mono = await doc.embedFont(StandardFonts.Courier);

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;
const ink = rgb(0.09, 0.11, 0.14);
const muted = rgb(0.35, 0.39, 0.45);
const accent = rgb(0.24, 0.35, 0.74);

let page = doc.addPage([PAGE_W, PAGE_H]);
let y = PAGE_H - MARGIN;

function newPage() {
  page = doc.addPage([PAGE_W, PAGE_H]);
  y = PAGE_H - MARGIN;
}

function ensure(space) {
  if (y - space < MARGIN + 12) newPage();
}

function drawText(text, x, yPos, size, type = font, color = ink) {
  page.drawText(clean(text), { x, y: yPos, size, font: type, color });
}

function wrap(text, width, size, type = font) {
  const words = clean(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (type.widthOfTextAtSize(candidate, size) <= width) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function paragraph(text, options = {}) {
  const {
    size = 9.2,
    lineHeight = 13,
    color = muted,
    x = MARGIN,
    width = CONTENT_W,
    indent = 0,
    type = font,
  } = options;
  for (const line of wrap(text, width - indent, size, type)) {
    ensure(lineHeight);
    drawText(line, x + indent, y, size, type, color);
    y -= lineHeight;
  }
}

function sectionTitle(title) {
  ensure(38);
  y -= 8;
  page.drawLine({
    start: { x: MARGIN, y: y + 14 },
    end: { x: PAGE_W - MARGIN, y: y + 14 },
    thickness: 0.6,
    color: rgb(0.82, 0.84, 0.88),
  });
  drawText(title.toUpperCase(), MARGIN, y, 8.5, bold, accent);
  y -= 16;
}

// Header
drawText(profile.name, MARGIN, y, 24, bold, ink);
y -= 17;
drawText(profile.positioning, MARGIN, y, 9.5, bold, accent);
y -= 16;
drawText(`${profile.email}   |   ${profile.github}   |   ${profile.linkedin}`, MARGIN, y, 8.5, mono, muted);
y -= 10;

sectionTitle("Profile");
paragraph(profile.intro);
y -= 4;

sectionTitle("Education");
for (const edu of profile.education) {
  paragraph(edu.degree, { size: 10, lineHeight: 14, color: ink, type: bold });
  if (edu.institution) paragraph(edu.institution, { size: 9.2, lineHeight: 13, color: accent });
  if (edu.detail) paragraph(edu.detail, { size: 9, lineHeight: 12.5 });
  y -= 6;
}

sectionTitle("Experience");
for (const exp of profile.experience) {
  paragraph(exp.title, { size: 10, lineHeight: 14, color: ink });
  paragraph(exp.detail, { size: 9, lineHeight: 12.5 });
  y -= 6;
}

sectionTitle("Certifications");
for (const [name, issuer] of profile.certifications) {
  paragraph(`${name} - ${issuer}`, { size: 8.8, lineHeight: 12 });
}

sectionTitle("Selected Projects");
for (const p of profile.projects) {
  paragraph(p.name, { size: 10, lineHeight: 14, color: ink });
  paragraph(p.subtitle, { size: 8.8, lineHeight: 12, color: accent });
  for (const b of p.bullets) {
    paragraph(`- ${b}`, { size: 8.8, lineHeight: 12, indent: 8 });
  }
  y -= 6;
}

sectionTitle("Technical Skills");
for (const [group, items] of profile.skills) {
  paragraph(`${group}: ${items}`, { size: 8.8, lineHeight: 12.5, color: muted });
}

// Footer on each page
const pages = doc.getPages();
pages.forEach((p, i) => {
  p.drawLine({
    start: { x: MARGIN, y: 34 },
    end: { x: PAGE_W - MARGIN, y: 34 },
    thickness: 0.5,
    color: rgb(0.85, 0.87, 0.9),
  });
  p.drawText(clean(`${profile.name}  -  Curriculum Vitae`), {
    x: MARGIN,
    y: 22,
    size: 7.5,
    font: mono,
    color: muted,
  });
  p.drawText(`${i + 1} / ${pages.length}`, {
    x: PAGE_W - MARGIN - 34,
    y: 22,
    size: 7.5,
    font: mono,
    color: muted,
  });
});

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, await doc.save());
console.log(`Wrote ${OUT} (${pages.length} pages)`);

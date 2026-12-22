export type ProjectCategory =
  | "AI & Agents"
  | "Full-Stack ML"
  | "Android & Signal Processing";

export type ProjectStatus =
  | "Functional CLI application"
  | "Released full-stack application"
  | "Android application"
  | "Early implementation"
  | "Exploratory prototype";

export type DiagramKind =
  | "agent-pipeline"
  | "taskflow"
  | "polar-ble"
  | "holter"
  | "ecg-logger"
  | "experiment";

export interface Project {
  slug: string;
  name: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  period: string;
  featured: boolean;
  summary: string;
  githubUrl: string;
  docsUrl?: string;
  releaseUrl?: string;
  demoUrl?: string;
  stack: string[];
  highlights: string[];
  problem: string;
  implementation: string[];
  architecture: {
    caption: string;
    stages: { title: string; detail: string }[];
  };
  diagram: DiagramKind;
  challenges: { title: string; resolution: string }[];
  verification: string[];
  note?: string;
  visuals?: { src: string; alt: string; caption: string }[];
}

const GH = "https://github.com/He-maxed";

export const projects: Project[] = [
  {
    slug: "job-agent",
    name: "AI-Job-Search-auto-Apply",
    subtitle: "Provider-agnostic job-hunting intelligence layer",
    category: "AI & Agents",
    status: "Functional CLI application",
    period: "2026",
    featured: true,
    summary:
      "A Python CLI that discovers jobs across public ATS APIs, enriches them with an optional local LLM, ranks them with an explainable deterministic scoring model, and prepares provenance-validated application drafts — with automated submission deliberately disabled.",
    githubUrl: `${GH}/AI-Job-Search-auto-Apply`,
    docsUrl: `${GH}/AI-Job-Search-auto-Apply/blob/master/docs/USER_MANUAL.md`,
    stack: [
      "Python 3.11+",
      "SQLite",
      "Ollama (optional)",
      "Playwright (optional)",
      "Pytest",
      "Stdlib HTTP clients",
    ],
    highlights: [
      "7 job-source adapters behind a single JobSource interface",
      "5-component deterministic fit score (0–100) with A–D tiers and hard blockers",
      "Provenance-validated resume tailoring with versioned SQLite drafts",
      "Human-in-the-loop browser assistant with no submit capability",
      "Documented 472-test pytest suite across 22 test modules",
    ],
    problem:
      "Job-search automation is often opaque: it invents experience, bypasses site controls, or quietly submits applications without the candidate's review. At the same time, collecting and comparing postings across many company career boards is tedious and error-prone.",
    implementation: [
      "Designed a provider-neutral JobSource interface emitting a normalized Job model, with adapters for Greenhouse, Lever, Ashby, Remotive, Jobicy, Adzuna, and an optional JobGPT source. Multi-source aggregation isolates failures so one broken feed never drops the rest.",
      "Built board discovery (discover) that resolves company names into verified board candidates against each ATS vendor's documented public API, caches them in a gitignored catalog with 24-hour freshness, applies polite rate limiting, and backs off on HTTP 429.",
      "Implemented an end-to-end pipeline: normalize, deduplicate by source-namespaced stable ID, persist to SQLite, apply work-mode and geography gates, optionally enrich with a local Ollama model, score deterministically, and rank a shortlist.",
      "Built a 0–100 fit model weighted across role fit (30), technical skill fit (25), domain evidence (15), requirements (15), and location eligibility (15), with hard blockers for clearance or citizenship constraints.",
      "Added structured job analysis and resume tailoring that accept only facts explicitly present in the posting or profile. A strict validator rejects invented employers, titles, degrees, skills, certifications, publications, and metrics; drafts are versioned in SQLite.",
      "Created apply-prep to assemble a reviewable packet (resume, cover letter, answers.json, job.json), flagging unknown fields as requires_user_input, and a Playwright-based apply assistant that fills only provenance-backed fields and halts at a review screen.",
    ],
    architecture: {
      caption:
        "Deterministic core with two swappable provider layers. The LLM is optional and never overrides hard rules.",
      stages: [
        { title: "Discover", detail: "ATS public APIs + verified board catalog" },
        { title: "Normalize & dedupe", detail: "Source-namespaced stable IDs" },
        { title: "Gate", detail: "Work mode, geography, hard blockers" },
        { title: "Optional LLM", detail: "Local Ollama structured extraction" },
        { title: "Score & rank", detail: "Deterministic 0–100, A–D tiers" },
        { title: "Human review", detail: "Packet + browser assist, no submit" },
      ],
    },
    diagram: "agent-pipeline",
    challenges: [
      {
        title: "Preventing hallucinated resumes",
        resolution:
          "Every generated claim must trace back to a profile fact. A strict schema validator rejects invented entities and metrics, with one repair retry followed by a deterministic profile-facts fallback.",
      },
      {
        title: "Keeping the core usable without paid APIs",
        resolution:
          "Ingestion, deduplication, scoring, memory, and packet preparation have zero required third-party runtime dependencies. The LLM layer defaults to none; local Ollama is opt-in and GPU-prioritized via num_gpu=-1.",
      },
      {
        title: "Ethical boundary for application automation",
        resolution:
          "The submit action does not exist in the browser surface, there is no auto-submit flag, and CAPTCHA, MFA, or OTP triggers an immediate stop with manual fallback.",
      },
    ],
    verification: [
      "472 documented pytest cases across 22 test modules (scoring, memory, adapters, analysis, resume, packet, assistant)",
      "CLI entry point installed via pyproject.toml (python -m job_agent)",
      "No credentials or generated profile data committed to the repository",
    ],
    note: "Local CLI tool — no hosted live demo. Auto-apply is intentionally disabled.",
  },
  {
    slug: "taskflow-ai",
    name: "TaskFlow AI",
    subtitle: "Full-stack intelligent task management platform",
    category: "Full-Stack ML",
    status: "Released full-stack application",
    period: "2026",
    featured: true,
    summary:
      "A Django + DRF task platform with a drag-and-drop Kanban board, productivity analytics, and FastAI priority predictions served by an independently deployed Flask microservice — packaged for Docker, desktop, and Android.",
    githubUrl: `${GH}/TaskFlow-AI`,
    releaseUrl: `${GH}/TaskFlow-AI/releases/tag/v1.0.5`,
    stack: [
      "Python",
      "Django & DRF",
      "Flask",
      "FastAI / PyTorch",
      "PostgreSQL",
      "Docker Compose",
      "Bootstrap 5",
      "Pytest & Ruff",
    ],
    highlights: [
      "Decoupled Django web app and Flask ML microservice over HTTP with a 3-second timeout",
      "Compact FastAI AWD_LSTM text classifier for LOW / MEDIUM / HIGH priority",
      "Non-blocking fallback, manual override, and PriorityPredictionLog audit trail",
      "16 passing pytest tests, Ruff clean, and CI/CD + multi-platform GitHub releases",
    ],
    problem:
      "Task tools usually keep workflow management and intelligent prioritization separate, and ML recommendations often block the user experience when a model is slow or unavailable. Priority decisions also need to be inspectable and overridable.",
    implementation: [
      "Built a Django application with registration, password validation, session handling, and strict per-user data isolation across Category, Task, and PriorityPredictionLog models.",
      "Implemented task CRUD, deadline and overdue indicators, keyword search, multi-criteria filtering, and a three-column Kanban board (Pending, In Progress, Completed) with drag-and-drop and dropdown transitions persisted through DRF PATCH /api/tasks/{id}/.",
      "Trained a compact FastAI AWD_LSTM text classifier (emb_sz=64, n_hid=128, n_layers=1, pretrained=False) exported as priority_model.pkl, and exposed POST /predict-priority, GET /health, and GET /model-info through a Flask microservice.",
      "Wrote tasks/services/ml_client.py with a configurable 3-second timeout, payload validation, and graceful non-blocking fallback so task persistence never depends on ML uptime. Manual priority overrides and prediction history are recorded in PriorityPredictionLog.",
      "Added ORM-based productivity analytics (totals, completion rate, overdue counts, priority distribution, AI acceptance vs. override rate) and Docker Compose orchestration for PostgreSQL 16, Gunicorn + WhiteNoise, and the Flask service, plus GitHub Actions CI/CD and desktop/Android packaging.",
    ],
    architecture: {
      caption:
        "Web and ML services are deployed independently; a timeout-bounded HTTP boundary keeps the product responsive.",
      stages: [
        { title: "Browser", detail: "Bootstrap 5 templates + Kanban/JS" },
        { title: "Django + DRF", detail: "Auth, tasks, analytics, audit log" },
        { title: "PostgreSQL", detail: "Users, tasks, prediction logs" },
        { title: "HTTP / 3s timeout", detail: "ml_client.py + fallback" },
        { title: "Flask service", detail: "/predict-priority, /health, /model-info" },
        { title: "FastAI model", detail: "Compact AWD_LSTM classifier" },
      ],
    },
    diagram: "taskflow",
    challenges: [
      {
        title: "Model size in a memory-constrained container",
        resolution:
          "The default pretrained AWD_LSTM exceeded 4 GB RAM. Configured a compact architecture with pretrained=False and single-threaded torch inference to produce a ~640 KB exported learner.",
      },
      {
        title: "ML outages must not break task management",
        resolution:
          "ML calls are timeout-bounded and validated; on timeout, 5xx, or malformed responses the client returns available=False and the UI falls back to manual selection without blocking persistence.",
      },
      {
        title: "Static assets under DEBUG=False in Docker",
        resolution:
          "Added WhiteNoise middleware and collectstatic to the Django Dockerfile so production images serve CSS and JS through Gunicorn.",
      },
    ],
    verification: [
      "16 pytest unit/integration/E2E tests passed; Ruff reported 0 errors (sandbox run with DB_ENGINE=sqlite)",
      "Live Flask + Django HTTP integration verified /health, /model-info, and predictions",
      "Synthetic validation accuracy 1.0 on 72 rows — explicitly a demonstration dataset, not a production benchmark",
      "v1.0.5 release publishes Android APK, Windows executables, and Linux archives",
    ],
    visuals: [
      {
        src: "/images/taskflow-board.png",
        alt: "TaskFlow AI interface preview from the repository assets",
        caption: "Interface asset from the TaskFlow AI repository (public/assets/aistudio)",
      },
      {
        src: "/images/taskflow-analytics.png",
        alt: "TaskFlow AI analytics preview from the repository assets",
        caption: "Analytics concept asset included in the repository",
      },
    ],
    note: "PostgreSQL and Docker paths are configured in the repository; the documented sandbox test run used SQLite.",
  },
  {
    slug: "polar-app",
    name: "Polar-APP",
    subtitle: "Real-time ECG & HRV analysis for Polar H10",
    category: "Android & Signal Processing",
    status: "Android application",
    period: "2026",
    featured: true,
    summary:
      "A native Kotlin + Jetpack Compose application that streams 130 Hz raw ECG from the Polar H10 over BLE and performs on-device filtering, adaptive R-peak detection, HRV metrics, and ECG-derived respiration.",
    githubUrl: `${GH}/Polar-APP`,
    releaseUrl: `${GH}/Polar-APP/releases/tag/debug-10`,
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Polar BLE SDK",
      "Room",
      "Kotlin Flows",
      "Gradle",
      "Robolectric",
      "GitHub Actions",
    ],
    highlights: [
      "130 Hz raw ECG BLE streaming with 2nd-order Butterworth high-pass/low-pass and 50/60 Hz notch filtering",
      "Pan–Tompkins QRS energy integration and adaptive R-peak detection in 8-second sliding blocks",
      "HRV time-domain metrics (SDNN, RMSSD, pNN50, lnRMSSD) and ECG-derived respiration",
      "Compose UI with real-time ECG canvas, HRV, activity, wave analysis, and saved sessions",
      "Automated debug APK builds and GitHub Releases via CI",
    ],
    problem:
      "Raw ECG streams from wearable chest straps need transparent, on-device digital signal processing before they can produce interpretable HRV and respiration estimates. Most companion apps hide that pipeline behind closed behavior.",
    implementation: [
      "Wrapped the Polar BLE SDK in a layered BLE service (PolarBleSdkWrapper, PolarH10BleManager, PolarH10BleService) exposing sensor streams to the UI through Kotlin Flows.",
      "Implemented a dedicated DSP package: 2nd-order Butterworth high-pass (0.5 Hz) for baseline wander, low-pass (40 Hz) for EMG noise, a 50/60 Hz notch, and moving-window QRS energy integration following the Pan–Tompkins approach.",
      "Built an adaptive R-peak detector that recomputes its threshold over 8-second sliding blocks, applies a 0.26 s refractory period, and refines peak location in a local amplitude window.",
      "Computed HRV time-domain parameters (mean RR, average HR, SDNN, RMSSD, pNN50, lnRMSSD) from artifact-filtered 300–2000 ms RR intervals and estimated respiration from R-wave amplitude modulation (EDR).",
      "Created the Compose interface (real-time ECG canvas, heart-rate trend chart, clinical navigation, and Oscilloscope / HRV / Activity / Wave Analysis / Periodic Research views) backed by a MainViewModel and Room persistence, with Robolectric unit and screenshot tests.",
    ],
    architecture: {
      caption:
        "BLE ingestion, signal-processing pipeline, persistence, and Compose UI are separated into explicit layers.",
      stages: [
        { title: "Polar H10", detail: "130 Hz ECG / RR / HR over BLE GATT" },
        { title: "BLE wrapper", detail: "Polar BLE SDK → Kotlin Flows" },
        { title: "DSP", detail: "Butterworth → QRS energy → R-peaks" },
        { title: "Analysis", detail: "HRV metrics + ECG-derived respiration" },
        { title: "State & storage", detail: "MainViewModel + Room repository" },
        { title: "Compose UI", detail: "Live canvas, charts, saved sessions" },
      ],
    },
    diagram: "polar-ble",
    challenges: [
      {
        title: "Baseline wander and motion noise on live ECG",
        resolution:
          "Cascaded zero-phase-stable biquad Butterworth high-pass and low-pass stages plus a mains notch before QRS energy computation.",
      },
      {
        title: "Threshold drift during long recordings",
        resolution:
          "Dynamic per-block thresholds anchored to a median block maximum with a refractory period, instead of a single fixed global amplitude threshold.",
      },
      {
        title: "Artifact-contaminated RR intervals",
        resolution:
          "Rejects intervals outside a 300–2000 ms physiological range before computing SDNN, RMSSD, and pNN50.",
      },
    ],
    verification: [
      "Robolectric unit, instrumented, and screenshot test classes present in app/src/test",
      "Automated GitHub Actions workflow builds a debug APK and publishes it to GitHub Releases (debug-10)",
    ],
    note: "Research and engineering project; not a certified medical device.",
  },
  {
    slug: "polar-open-source-app",
    name: "Polar-Open-Source-App",
    subtitle: "Native Holter-style ECG recorder with PDF reporting",
    category: "Android & Signal Processing",
    status: "Android application",
    period: "2026",
    featured: true,
    summary:
      "A Kotlin Android Holter workflow with a hardware/simulator source abstraction, background foreground recording, RR/HRV and ectopic beat analysis, Room storage, custom waveform canvases, and native PDF report export.",
    githubUrl: `${GH}/Polar-Open-Source-App`,
    releaseUrl: `${GH}/Polar-Open-Source-App/releases/tag/v1.0.14`,
    stack: [
      "Kotlin",
      "Android SDK",
      "Polar BLE SDK",
      "Room",
      "Foreground Service",
      "PdfDocument",
      "GitHub Actions",
    ],
    highlights: [
      "PolarDeviceSource abstraction with real H10 BLE and simulated P-QRS-T waveform sources",
      "Foreground recording service for uninterrupted background sessions",
      "On-device RR filtering, SDNN/RMSSD/pNN50/pNN200/lnRMSSD and beat labeling",
      "Four inspection screens with custom QRS, activity, respiration, and graph canvases",
      "Native multi-page PDF report exporter and offline H10 reference guide",
    ],
    problem:
      "Developing and demonstrating a long-running ECG recording workflow is difficult when every test requires physical hardware, and recorded sessions need an inspectable, exportable clinical-style report.",
    implementation: [
      "Defined PolarDeviceSource with two implementations: PolarBleDeviceSource for physical Polar H10 GATT services (130 Hz raw ECG PMD, 1024 Hz RR intervals, HR service 0x180D) and PolarSimulatedDeviceSource feeding synthetic P-QRS-T waveforms, R-peak variation, and movement vectors through the identical pipeline.",
      "Implemented PolarRecordingService as a foreground service with a persistent notification so multi-hour sessions continue with the screen off.",
      "Built EcgAnalysisEngine with Butterworth high-pass filtering, R-peak detection, RR interval filtering, SDNN, RMSSD, lnRMSSD, pNN50, pNN200, and beat classification into normal, PVC, and PAC labels.",
      "Stored sessions, computed metrics, and flagged events in Room alongside PolarRecorder-compatible raw .txt data files.",
      "Built four custom inspection views (summary results, HRV and respiration, physical activity and heart zones, and ectopic-beat QRS waveform inspection) plus a native android.graphics.pdf.PdfDocument multi-page report exporter and a bundled offline H10 HTML guide.",
    ],
    architecture: {
      caption:
        "A single device-source contract lets the exact same recording and analysis pipeline run on hardware or synthetic data.",
      stages: [
        { title: "Source", detail: "Polar H10 BLE or simulator" },
        { title: "Foreground service", detail: "Persistent background recording" },
        { title: "EcgAnalysisEngine", detail: "Filter → R-peaks → HRV / beat labels" },
        { title: "Room + raw files", detail: "Sessions, metrics, flagged events" },
        { title: "Inspection UI", detail: "4 custom canvas screens" },
        { title: "Export", detail: "Native multi-page PDF report" },
      ],
    },
    diagram: "holter",
    challenges: [
      {
        title: "Hardware-independent development and demos",
        resolution:
          "Introduced a device-source interface with a simulator producing physiologically shaped P-QRS-T samples, so DSP and UI work can be verified without a chest strap.",
      },
      {
        title: "Continuity during screen-off recording",
        resolution:
          "Moved sampling and persistence into an Android foreground service with a persistent notification and a repository layer decoupling storage from UI lifecycle.",
      },
      {
        title: "Inspecting ectopic beats at waveform resolution",
        resolution:
          "Custom Canvas views draw R-peak markers and highlighted ectopic couplets with temporal navigation and zoom controls.",
      },
    ],
    verification: [
      "GitHub Actions workflow builds the debug APK on main/master and publishes a GitHub Release (v1.0.14)",
      "Automated release includes the compiled app-debug.apk artifact",
    ],
    note: "Research/engineering software; reference display values are not clinical measurements, and the app is not a certified medical device.",
  },
  {
    slug: "polarecg-app",
    name: "PolarECG-APP",
    subtitle: "Polar H10 ECG logger with clinical-format PDF export",
    category: "Android & Signal Processing",
    status: "Early implementation",
    period: "2026",
    featured: true,
    summary:
      "An earlier native Android ECG logger that scans for Polar H10 sensors, renders a live scrolling waveform and heart rate, records sessions into Room, and exports multi-strip PDFs with dual ECG/HR axes.",
    githubUrl: `${GH}/PolarECG-APP`,
    stack: [
      "Kotlin",
      "Polar BLE SDK 5.7.0",
      "MPAndroidChart",
      "iText 5",
      "Room",
      "RxJava3",
    ],
    highlights: [
      "BLE scan and automatic Polar H10 discovery",
      "Live 8-second scrolling ECG window at 130 Hz with real-time BPM overlay",
      "Unlimited REC / STOP recording stored in a local Room database",
      "iText 5 PDF export: A4 landscape, 4 strips × 8 s per page, dual mV / bpm axes",
    ],
    problem:
      "Capture a raw ECG stream from a Polar H10 chest strap and produce a printable, timestamped record with both waveform and heart-rate context without relying on a cloud service.",
    implementation: [
      "Integrated Polar BLE SDK 5.7.0 behind PolarManager, converting SDK callbacks into Kotlin Flows while an EcgForegroundService keeps the BLE connection alive during recording.",
      "Used a ring buffer in EcgViewModel to drive an 8-second scrolling MPAndroidChart waveform at 130 Hz with a once-per-second heart-rate overlay.",
      "Persisted recordings and sessions through a Room database and EcgRepository, with device scan, live monitor, and session history activities.",
      "Implemented EcgPdfExporter with iText 5 to generate A4 landscape pages of four 8-second strips, dual Y-axes (ECG mV and HR 0–200 bpm), mm:ss.SSS timestamps at 0.5 s intervals, and per-page session headers.",
    ],
    architecture: {
      caption:
        "A compact four-layer Android app: BLE ingestion, state/ring buffer, Room persistence, and PDF rendering.",
      stages: [
        { title: "Polar BLE SDK", detail: "H10 scan + ECG / HR stream" },
        { title: "Foreground service", detail: "Keeps BLE alive while recording" },
        { title: "EcgViewModel", detail: "Ring buffer, live 8 s window, save" },
        { title: "Room", detail: "Sessions and ECG samples" },
        { title: "UI activities", detail: "Scan, monitor, history" },
        { title: "iText 5 exporter", detail: "4 strips/page, dual axes" },
      ],
    },
    diagram: "ecg-logger",
    challenges: [
      {
        title: "Rendering high-frequency samples without UI jank",
        resolution:
          "Bounded the live view to an 8-second ring buffer rather than re-rendering the full recording, and decoupled BLE callbacks from UI state via Flows.",
      },
      {
        title: "Maintaining BLE connection across screen-off",
        resolution:
          "Used a foreground service so Android does not suspend the recording connection.",
      },
    ],
    verification: [
      "Build instructions documented for Android Studio and ./gradlew assembleDebug",
      "Dependencies pinned in gradle/libs.versions.toml",
    ],
    note: "Foundational iteration of the Polar H10 work; superseded in DSP depth by Polar-APP and Polar-Open-Source-App.",
  },
  {
    slug: "laughing-carnival",
    name: "laughing-carnival",
    subtitle: "Compose-based Polar H10 exploration",
    category: "Android & Signal Processing",
    status: "Exploratory prototype",
    period: "2026",
    featured: false,
    summary:
      "A fast Kotlin/Compose exploration of Polar H10 extrasystole visualization, with real and simulated BLE API implementations, ECG classification, live plotting, and daily record storage.",
    githubUrl: `${GH}/laughing-carnival`,
    stack: ["Kotlin", "Jetpack Compose", "BLE", "Gradle", "GitHub Actions"],
    highlights: [
      "PolarBleApi interface with RealPolarBleApi and SimulatedPolarBleApi",
      "ECG classifier, live plotter, accelerometer manager, and extrasystole canvases",
      "Compose screens for live ECG, heart rate, activity, and results",
    ],
    problem:
      "Rapidly prototype alternative Compose UX and classification ideas for Polar H10 beat inspection without committing to the main application architecture.",
    implementation: [
      "Structured the app around a PolarBleApi abstraction with physical and simulated implementations, sensor data models, and a foreground BLE service.",
      "Added analysis utilities (ECGUtils, EcgClassifier, EcgLivePlotter, AccManager) and Compose screens for live streaming, heart rate, activity, and results, with local daily record models.",
    ],
    architecture: {
      caption: "Exploratory Compose prototype with swappable BLE data sources.",
      stages: [
        { title: "BLE API", detail: "Real or simulated Polar source" },
        { title: "Analysis", detail: "ECG classification + live plotting" },
        { title: "Repository", detail: "Daily / ECG records" },
        { title: "Compose UI", detail: "Live, HR, activity, results screens" },
      ],
    },
    diagram: "experiment",
    challenges: [
      {
        title: "Iterating on UI without hardware",
        resolution: "Provided a simulated BLE implementation behind the same interface.",
      },
    ],
    verification: ["GitHub Actions Android build workflow configured in .github/workflows/android.yml"],
    note: "Described by the repository itself as a vibe-coded Polar 10 experiment; included for completeness, not presented as a production app.",
  },
  {
    slug: "kaibot",
    name: "KAIBOT",
    subtitle: "Modular Python Discord bot",
    category: "AI & Agents",
    status: "Exploratory prototype",
    period: "2025",
    featured: false,
    summary:
      "An early Python Discord bot with a SQLite-backed coin economy, shop, leaderboards, auctions, trivia, and upvote tracking organized into command and feature modules.",
    githubUrl: `${GH}/KAIBOT`,
    stack: ["Python", "SQLite", "Discord bot libraries"],
    highlights: [
      "Modular commands/ and features/ layout with JSON-backed shop, tickets, and trivia data",
      "SQLite persistence for balances and economy state",
      "Auction, trivia, shop, leaderboard, and upvote subsystems",
    ],
    problem:
      "Build a community bot with persistent state and multiple independent interactive features that can be extended without a monolithic main file.",
    implementation: [
      "Split functionality into commands (balance, cointoss, leaderboard, shop, admin give) and features (auction, trivia, upvote), with database helpers wrapping SQLite and JSON files.",
    ],
    architecture: {
      caption: "Command dispatcher over shared SQLite and JSON state.",
      stages: [
        { title: "main.py", detail: "Bot entry point" },
        { title: "commands/", detail: "Balance, shop, leaderboard, admin" },
        { title: "features/", detail: "Auction, trivia, upvote" },
        { title: "database/", detail: "SQLite + JSON persistence" },
      ],
    },
    diagram: "experiment",
    challenges: [
      {
        title: "Keeping independent features maintainable",
        resolution: "Separated command handlers, feature modules, and persistence helpers.",
      },
    ],
    verification: ["Public repository with 1 star; early personal project"],
    note: "Early 2025 project predating the AI systems work featured above.",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

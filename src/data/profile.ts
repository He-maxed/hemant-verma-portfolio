export const profile = {
  name: "Hemant Verma",
  initials: "HV",
  role: "AI / ML Engineer",
  positioning: "AI / ML Engineer | NLP | Python | Applied AI | Backend Engineering",
  headline: "I build applied AI systems and the engineering around them.",
  intro:
    "I work on machine learning, NLP, and backend systems that turn messy real-world signals and workflows into reliable software. My projects span local-LLM job-search tooling, full-stack ML applications, and native Android ECG signal processing.",
  location: "India",
  email: "hemantioriverma@gmail.com",
  links: {
    github: "https://github.com/He-maxed",
    linkedin: "https://www.linkedin.com/in/hemaxed",
    cv: "/Hemant-Verma-CV.pdf",
  },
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
      title: "Software Engineering — Business & Product Analytics",
      detail:
        "Software engineering work involving business analytics, product performance, sales analysis, and data-driven decision-making.",
      tags: ["Analytics", "Data-driven decision-making", "Backend"],
    },
    {
      title: "AI / NLP Projects & Internship — OCR and Speech AI",
      detail:
        "Project and internship experience working on OCR and speech AI problems, alongside applied ML/NLP development.",
      tags: ["OCR", "Speech AI", "NLP"],
    },
  ],
  certifications: [
    {
      name: "AI Platform: Qwik Start",
      issuer: "Google Cloud Community India",
      date: "Nov 2022",
    },
    {
      name: "Introduction to SQL for BigQuery and Cloud SQL",
      issuer: "Google Cloud Community India",
      date: "Nov 2022",
    },
    {
      name: "Computer System Security",
      issuer: "Indian Institute of Technology, Kanpur",
      date: "Mar 2021",
    },
  ],
  interests: [
    "Applied NLP and local-LLM workflows with provenance guarantees",
    "Production ML services with graceful degradation and audit trails",
    "Signal processing and on-device biomedical data analysis",
    "Clean Python backends, data modeling, and reproducible engineering",
  ],
  skills: [
    {
      group: "Languages",
      items: ["Python", "Kotlin", "SQL", "TypeScript", "Java", "C++"],
    },
    {
      group: "AI & Machine Learning",
      items: [
        "PyTorch",
        "FastAI",
        "NLP",
        "AWD_LSTM text classification",
        "Local LLMs (Ollama)",
        "Structured extraction",
        "scikit-learn",
        "OCR & speech AI",
      ],
    },
    {
      group: "Backend & Data",
      items: [
        "Django",
        "Django REST Framework",
        "Flask",
        "PostgreSQL",
        "SQLite",
        "Room",
        "Pandas",
      ],
    },
    {
      group: "Android & Signal Processing",
      items: [
        "Jetpack Compose",
        "Bluetooth LE / GATT",
        "Polar BLE SDK",
        "Butterworth filtering",
        "Pan–Tompkins QRS detection",
        "HRV (SDNN, RMSSD, pNN50)",
        "Custom Canvas charts",
      ],
    },
    {
      group: "Engineering & Delivery",
      items: [
        "Docker & Docker Compose",
        "GitHub Actions",
        "Pytest",
        "Ruff",
        "Playwright",
        "Gunicorn / WhiteNoise",
        "Next.js & Tailwind CSS",
      ],
    },
  ],
} as const;

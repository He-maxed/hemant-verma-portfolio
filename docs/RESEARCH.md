# Portfolio Research (verified from GitHub)

Source: https://github.com/He-maxed (inspected 2026-12-23 via GitHub API + raw source).

## Repository inventory

| Repo | Status | Primary stack | Files | Commits | Notable verified facts |
|---|---|---:|---:|---:|---|
| AI-Job-Search-auto-Apply | Functional CLI | Python (478,284 B) | 96 (75 .py) | 21 | 7 source adapters; deterministic 0-100 fit score (A-D); provenance-validated resume tailoring; apply-prep packet; human-in-loop browser assist (no submit); 472 pytest tests collected in local workspace (`tests/`, 22 modules). |
| TaskFlow-AI | Released full-stack app | Python/HTML/TS/JS/Kotlin/Docker (139,668 B) | 158 | 9 | Django+DRF+PostgreSQL+Flask+FastAI AWD_LSTM priority classifier; 3s timeout + non-blocking fallback + PriorityPredictionLog; 16 pytest tests + Ruff clean (per docs); Docker Compose; v1.0.5 release assets (APK, Win, Linux). |
| Polar-APP | Android app | Kotlin (374,237 B) | 106 (33 .kt) | 7 | Polar H10 BLE 130Hz ECG; Butterworth HP/LP + 50/60Hz notch; Pan-Tompkins-style QRS energy + adaptive R-peak detection; HRV (SDNN/RMSSD/pNN50/lnRMSSD) + EDR; Compose UI + Room; GitHub Actions debug APK releases. |
| Polar-Open-Source-App | Android app | Kotlin/HTML (68,487 B) | 58 (20 .kt) | 15 | PolarDeviceSource abstraction (real BLE + simulated P-QRS-T); foreground recording service; EcgAnalysisEngine (RR/HRV/beat labels); Room + raw .txt; 4 custom canvas screens; native PdfDocument report export; v1.0.14 release APK. |
| PolarECG-APP | Early implementation | Kotlin (51,432 B) | 45 (10 .kt) | 1 | Polar BLE SDK 5.7.0; live 8s 130Hz ECG (MPAndroidChart); Room sessions; iText5 A4 landscape PDF (4 strips x 8s, dual mV/HR axes). |
| laughing-carnival | Exploratory prototype | Kotlin (138,584 B) | 78 (37 .kt) | 5 | Compose Polar H10 experiment; Real/Simulated BLE API; ECG classifier/live plotter; extrasystole canvases; Android CI workflow. Repo describes itself as "vibe coded". |
| KAIBOT | Exploratory prototype | Python (95,550 B) | 43 (22 .py) | 3 | Discord bot with modular commands/features; SQLite coin DB; trivia/auction/shop/upvote modules. |
| port | Empty | n/a | 0 | 0 | Empty repo ("porting lib"). Not showcased. |
| he-maxed | Profile repo | n/a | 1 | n/a | Profile README only. |

Repos requested but not present under `He-maxed` at inspection time (HTTP 404 / not found): `TACTICAL-WAR-GAME`, `WDAS`. They are not claimed or fabricated on the site.

## Per-project visual storytelling opportunities (grounded)

- **AI-Job-Search-auto-Apply**: animated ATS discovery -> normalize/dedupe -> gate -> optional LLM -> deterministic score -> human review; score-weight chart (30/25/15/15/15); adapter matrix; provenance/guardrail diagram; "no submit" safety boundary.
- **TaskFlow-AI**: Django<->Flask/ML boundary with 3s timeout + fallback; Kanban/analytics screenshots; priority-probability demo chart (illustrative UI of model output shape) labeled non-benchmark; release/platform matrix.
- **Polar-APP**: real DSP pipeline (filter -> energy -> adaptive R-peak -> HRV/EDR); interactive ECG canvas (schematic) with stage toggles; HRV metric explainer.
- **Polar-Open-Source-App**: hardware-vs-simulator source abstraction; foreground recording lifecycle; analysis/export flow; beat-label concept.
- **PolarECG-APP**: compact logger pipeline and PDF strip layout (4x8s, dual axis) as schematic.

## Confidentiality / accuracy rules applied
- No model weights, private datasets, secrets, or credentials exposed.
- TaskFlow ML evaluation (accuracy 1.0, 72-row validation) is from synthetic demonstration dataset per repo docs; must be labeled as such.
- Polar apps are engineering/research software, not certified medical devices.
- No fake users, accuracy claims, benchmarks, or business metrics.

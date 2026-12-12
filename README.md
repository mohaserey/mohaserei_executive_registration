# msn_executive_committee_registration_form
# Mohaserei Executive Committee Registration Form (`MSN-EC-2026`)

Web registration form for **Mohaserei MSN Business Center** and **Mohaserei MSN Ecosystems** under the **Life Bridge Academy Business** (`កម្មវិធី មេរៀនស្ពានជីវិត`) program, built with separated `index.html`, `style.css`, and `script.js` files and a live **Khmer (`km`) / English (`en`)** language toggle.

## Overview

This application digitizes the 2-page Executive Committee registration form (`ទម្រង់ចុះឈ្មោះសមាជិកគណៈកម្មាធិការប្រតិបត្តិ_មហាសិរី_MSN.pdf`) so applicants can fill out profiles, committee roles, strategic goals, and leadership pledges digitally, save drafts locally, export JSON payloads, or print clean A4 copies for physical signatures.

### Form Sections & Capabilities

* **Header & Secretariat Metadata:** Displays **Mohaserei MSN Business Center** and **Mohaserei MSN Ecosystems** (`Life Bridge Academy Business`), leadership titles (`ឯ.ឧ មេណ្ឌក៏ មុនី` — Founder & Chairman of the Board; `លោក ប៉ោង សោភ័ណ` — CEO), secretariat contact numbers (`088 368 3999 / 096 352 6656`), and an auto-generated `MSN-EC-2026-XXXX` registration code.
* **Section 1 — Detailed Executive Profile:** Captures Khmer and Latin names, gender and date of birth, National ID / Passport number, phone/Telegram/WhatsApp contact, current address (`ភូមិ`, `ឃុំ/សង្កាត់`, `ស្រុក/ខណ្ឌ`, `រាជធានី/ខេត្ត`), education/specialization, occupation and experience, plus a `4x6` photo upload preview.
* **Section 2 — Executive Committee Role:** Supports selecting committee roles (chair/vice chair, department/office head, capital/provincial representative, local community representative, or custom role) and assigning a province, capital, or national/international zone.
* **Section 3 — Goal Plan & Shared Value:** Provides structured inputs for vision and purpose, 3-month (Q1), 6-month (H1), and 1-year KPI targets, and shared-value resources/networks (workforce & leadership, expertise & training, premises/warehouse/logistics, market & member network, plus additional notes).
* **Section 4 — Leadership Commitment Pledge & Signatures:** Includes the Vision 2045 pledge (2 million young family-head entrepreneurs, transparency, and sustainability), confirmation checkbox, auto-synced applicant signature name, and a 3-column approval and signature block.
* **Bilingual Switcher & Utilities:** Switches UI labels, placeholders, and pledge text between Khmer and English (`toggleLanguage()`), saves/restores drafts via `localStorage`, exports `.json` files, and formats `@media print` output for A4 printing.

## Project Structure

mohaserei-executive-registration/
├── index.html
├── style.css
├── script.js
└── assets/
    └── mohaserei-logo.png
Local Setup & Usage
Place your logo image at assets/mohaserei-logo.png (a fallback MSN badge is shown automatically if the image is not yet present).

Serve or open index.html in a modern web browser (for example, using VS Code Live Server or python3 -m http.server).

Use the top toolbar to switch between Khmer and English, save a draft, download a JSON record, or print/save as PDF.

Notes
Client-Side Storage: Drafts and submissions are currently stored in browser localStorage (msn_exec_committee_draft_2026) and exported as JSON; connect handleFormSubmit() in script.js to a backend API when wiring up server-side persistence.

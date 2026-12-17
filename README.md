![Project cover](assets/cover.png)

<div align="center">

<!-- Animated Header Wave Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=1E1B4B,4338CA,6366F1,06B6D4&height=200&section=header&text=JobMatch%20AI%20%E2%80%A2%20ATS%20Suite&fontSize=40&fontAlignY=38&fontColor=ffffff&desc=Production-Grade%20ATS%20Resume%20Builder%2C%20Diagnostic%20Scanner%20%26%20AI%20Cover%20Letter%20Platform&descAlignY=58&descAlign=50&descSize=15&animation=twinkling" width="100%" alt="JobMatch AI Banner" />

<!-- Animated Typing SVG -->
<p align="center">
  <a href="https://ai-resume-nine-tau.vercel.app/">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=19&duration=2500&pause=1000&color=6366F1&center=true&vCenter=true&multiline=false&width=620&height=42&lines=%E2%9A%A1+Client-Side+Privacy-First+PDF+Parsing;%F0%9F%8E%AF+400%2B+Cataloged+Industry+Skills+Matrix;%F0%9F%93%84+Standard+ATS-Compliant+A4+PDF+Exports;%F0%9F%A4%96+Deterministic+AI+Cover+Letter+Synthesizer" alt="JobMatch AI Capabilities" />
  </a>
</p>

<!-- Tech Stack Badges -->
[![Live Application](https://img.shields.io/badge/Live%20Demo-ai--resume.vercel.app-4338CA?style=for-the-badge&logo=vercel&logoColor=white)](https://ai-resume-nine-tau.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

<!-- Animated Skill Icons -->
<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,mongodb,nodejs,express,vitest&theme=dark" alt="Core Technologies" />
</p>

**[Explore Live Demo](https://ai-resume-nine-tau.vercel.app/)** • **[⚡ One-Click Instant Guest Demo](#-instant-guest-access)** • **[Architecture Guide](#-system-architecture)** • **[Features](#-key-features)**

</div>

---

## 🏛️ System Architecture

```mermaid
flowchart TD
  subgraph Client ["Client Layer (Zero-Downtime Privacy)"]
    direction TB
    BUILDER["Resume Builder UI (Dynamic 13 Sections & Themes)"]
    WORKER["In-Browser Web Worker (pdfExtractor.ts)"]
    PREVIEW["Live ISO A4 Standard Document Renderer"]
  end

  subgraph Engine ["ATS Diagnostic & AI Engine"]
    direction TB
    PARSER["Semantic Keyword & Metric Density Parser"]
    SKILLS["400+ Cataloged Industry Skills Database"]
    SCORER["Deterministic ATS Scorer (0-100 Benchmark)"]
    SYNTH["Bilingual AI Cover Letter Synthesizer (4 Tone Presets)"]
  end

  subgraph Backend ["Backend & Persistence"]
    direction TB
    API["Next.js Route Handlers (SSRF Protection & Rate-Limiting)"]
    AUTH["JWT Session Manager & Guest Sandbox Guards"]
    DB[("MongoDB Atlas (Resumes, Reports, User Portals)")]
  end

  Client --> Engine
  Engine --> Backend
```

---

## 🌐 Instant Guest Access

- **Live URL:** [https://ai-resume-nine-tau.vercel.app/](https://ai-resume-nine-tau.vercel.app/)
- **⚡ Try Demo Instantly (`⚡ جرّب النظام فوراً`):**
  Navigate to `/login` and click the prominent amber **"⚡ Try Demo Instantly"** button. You will be authenticated immediately with zero registration required. The demo session is pre-seeded with:
  1. A complete **Junior Full-Stack Developer** resume that renders in the builder.
  2. A realistic **ATS Diagnostic Report** with an overall score of `88` ("Strong Match"), keyword analysis, and formatting suggestions.
  3. A tailored **AI Cover Letter Draft** formatted for cloud engineering applications.

---

## ✨ Key Features

### 📄 ATS Resume Builder
- **Battle-Tested Layouts:** Single and two-column standard formats engineered specifically to pass Taleo, Workday, Greenhouse, and standard HR parsers.
- **Dynamic Theme Controls:** Real-time font sizing, accent color palette selectors, and section reordering.
- **Academic & Executive CV (13 Sections PRO):** Extended multi-page layout supporting publications, honors, research grants, certifications, and leadership history.

### 🔍 Algorithmic ATS Diagnostic Scanner
- **100% Client-Side Privacy:** Local PDF parsing executes entirely inside your browser via client-side Web Workers (`pdfExtractor.ts`). No resume text is transmitted to external servers until you explicitly click analyze.
- **400+ Cataloged Industry Skills:** Algorithmic comparison evaluates contact details, reverse-chronological layout, metric density, and missing high-priority keywords.
- **Deterministic Scoring:** Provides actionable sub-scores (Keywords, Formatting, Structure, Content Quality) and keyword gap recommendations.

### ✍️ AI Cover Letter Generator
- **Bilingual Synthesis (Arabic & English):** Authentic, high-impact cover letter generation with automated RTL/LTR directionality.
- **4 Professional Tone Presets:**
  - `Formal`: Enterprise, banking, corporate, and governmental applications.
  - `Technical`: Developers, engineering leads, data scientists, and analysts.
  - `Leadership`: Directors, product managers, and executive leaders.
  - `Enthusiastic`: High-growth startups and innovative teams.
- **Keyword Extraction:** Automatic skill extraction from raw job description text or direct URL fetching with SSRF protection.
- **Zero-Downtime Fallback Engine:** If external AI keys are omitted, rate-limited, or offline, the platform seamlessly activates its built-in algorithmic ATS synthesizer without failing or interrupting the user experience.

### ⚡ Guest Demo System & Security
- **Idempotent Seeding:** Pre-populates clean demonstration data without creating duplicate documents on repeated clicks.
- **Hardened Demo Guards:** Demo accounts are locked in exploration mode; credentials cannot be modified, accounts cannot be deleted, and paid credits cannot be drained.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (or 20+)
- MongoDB Atlas connection string or local MongoDB instance

### Installation
```bash
git clone https://github.com/ga5e8je99/AI-Resume.git
cd AI-Resume
npm install
```

### Environment Configuration
Create a `.env.local` file:
```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_jwt_secret_key
NEXTAUTH_URL=http://localhost:3000
```

### Development
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 License
This project is licensed under the MIT License.

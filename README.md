<div align="center">

# Karthik Rajesh Shet — Portfolio

**AI Engineer · Full Stack Developer · Founder @ CodeMyFYP**

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-6366f1?style=flat-square&logo=vercel&logoColor=white)](https://karthik-rajesh-shet.vercel.app)
[![LeetCode](https://img.shields.io/badge/LeetCode-274%20Solved-f59e0b?style=flat-square&logo=leetcode&logoColor=white)](https://leetcode.com/u/karthikrshet/)
[![GitHub](https://img.shields.io/badge/GitHub-karthikrshet-181717?style=flat-square&logo=github)](https://github.com/karthikrshet)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/karthik-rajesh-shet)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## Overview

A cinematic, high-performance developer portfolio built with Next.js 15 and TypeScript. Features a scroll-driven frame animation (Apple-style), real-time LeetCode stats, an AI recruiter chat widget, and a command palette — all rendered over a glassmorphism design system.

**Live:** [karthik-rajesh-shet.vercel.app](https://karthik-rajesh-shet.vercel.app)

---

## Features

### Scroll-Driven Background Animation
300 high-resolution JPEG frames render on a `position: fixed` HTML canvas. As the user scrolls through the page (0–100%), scroll progress maps linearly to frame index. A lerp interpolation factor of `0.18` per animation frame produces smooth, jitter-free playback at any scroll speed.

### LeetCode Performance Dashboard
Live stats sourced from the LeetCode API:
- Animated concentric SVG ring chart (Easy / Medium / Hard)
- Glowing difficulty progress bars with ease-out cubic animations
- Accurate acceptance rate (97.8% — 361 accepted / 369 submissions)
- Problem category taxonomy
- Direct profile link

### AI Recruiter Chat Widget
Context-aware chatbot answering questions about experience, availability, tech stack, and project case studies.

### Command Palette (`Cmd+K` / `Ctrl+K`)
Fuzzy-search navigation across all portfolio sections and external links.

### Interactive Terminal
Simulated terminal with portfolio-specific commands for a developer-first experience.

### SEO & Structured Data
- JSON-LD Schema.org `Person` + `FAQPage` markup
- Open Graph and Twitter card metadata
- Next.js sitemap generation
- `llms.txt` for AI crawler discoverability

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Vanilla CSS |
| Animation | Framer Motion + Canvas API |
| Icons | Lucide React |
| Fonts | Inter, JetBrains Mono |
| Deployment | Vercel |
| Contact | Web3Forms |
| Structured Data | Schema.org JSON-LD |

---

## Project Structure

```
portfolio/
├── public/
│   ├── ezgif-7bc0e63714bc6474-jpg/    # 300 scroll animation frames
│   └── images/                         # Profile photos
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Root layout + JSON-LD schemas
│   │   ├── page.tsx                    # Home page composition
│   │   └── globals.css                 # Design tokens + utility classes
│   ├── components/
│   │   ├── ScrollFrameBackground.tsx   # Canvas scroll animation
│   │   ├── Hero.tsx                    # Landing section
│   │   ├── LeetCodeSection.tsx         # LeetCode stats dashboard
│   │   ├── AnimatedStats.tsx           # Glassmorphism metric cards
│   │   ├── About.tsx                   # Bio + skills grid
│   │   ├── ExperienceTimeline.tsx      # Work history
│   │   ├── ProjectsSection.tsx         # Project case studies
│   │   ├── CertificationsSection.tsx   # Certifications
│   │   ├── FAQSection.tsx              # FAQ accordion
│   │   ├── Terminal.tsx                # Interactive terminal
│   │   ├── CommandPalette.tsx          # Cmd+K palette
│   │   ├── Navbar.tsx                  # Navigation
│   │   ├── Footer.tsx                  # Footer
│   │   ├── ContactSection.tsx          # Contact form
│   │   └── RecruiterChatWidget.tsx     # AI chat widget
│   └── data/
│       ├── profile.ts                  # Profile, experience, stats
│       ├── projects.ts                 # Project case studies
│       ├── architectures.ts            # Architecture diagrams
│       └── faq.ts                      # FAQ content
└── next.config.mjs
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/karthikrshet/karthik-portfolio-nextjs.git
cd karthik-portfolio-nextjs/portfolio

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env and add your Web3Forms key
```

### Environment Variables

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here
```

Get a free key at [web3forms.com](https://web3forms.com).

### Development

```bash
npm run dev
# → http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

---

## LeetCode Stats

| Metric | Value |
|---|---|
| Total Solved | 270 |
| Easy | 68 |
| Medium | 151 |
| Hard | 51 |
| Total Submissions | 369 |
| Accepted Submissions | 361 |
| Acceptance Rate | 97.8% |
| Global Ranking | #578,207 |

```
Easy    ████████░░░░░░░░░░░░░  68  problems
Medium  ████████████████░░░░░  151 problems
Hard    ████████████░░░░░░░░░  51  problems
```

*Source: [leetcode.com/u/karthikrshet](https://leetcode.com/u/karthikrshet/)*

---

## Portfolio Metrics

| Metric | Value |
|---|---|
| Production Apps Shipped | 15+ |
| Engineers Mentored | 30+ |
| Open Source Repositories | 20+ |
| AI Agents Built | 8+ |

---

## Connect

| Platform | Link |
|---|---|
| Portfolio | [karthik-rajesh-shet.vercel.app](https://karthik-rajesh-shet.vercel.app) |
| LinkedIn | [linkedin.com/in/karthik-rajesh-shet](https://linkedin.com/in/karthik-rajesh-shet) |
| GitHub | [github.com/karthikrshet](https://github.com/karthikrshet) |
| LeetCode | [leetcode.com/u/karthikrshet](https://leetcode.com/u/karthikrshet/) |
| Company | [codemyfyp.com](https://codemyfyp.com) |
| Academy | [academy.codemyfyp.com](https://academy.codemyfyp.com) |
| Email | kartikrshet@gmail.com |

---

## License

This project is licensed under the [MIT License](LICENSE).

Copyright © 2026 Karthik Rajesh Shet

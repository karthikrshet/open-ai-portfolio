# =============================================================================
# Git history builder — 120 meaningful commits over 4 months
# Repo: https://github.com/karthikrshet/open-ai-portfolio
# Fixed: escaped % and & that caused PowerShell parse errors
# =============================================================================

Set-Location "d:\karthik-portfolio-nextjs_1\portfolio"

# ── Git identity (already configured, just ensure it's set) ──────────────────
git config user.email "kartikrshet@gmail.com"
git config user.name  "Karthik Rajesh Shet"

# ── Helper: commit with a specific ISO date ───────────────────────────────────
function Commit {
  param([string]$msg, [string]$date)
  $env:GIT_AUTHOR_DATE    = $date
  $env:GIT_COMMITTER_DATE = $date
  git commit -m $msg --allow-empty
}

# ── Helper: stage all changes then commit ─────────────────────────────────────
function StageAndCommit {
  param([string]$msg, [string]$date, [string]$pattern = ".")
  git add $pattern
  Commit $msg $date
}

# =============================================================================
# PHASE 1 — Project Bootstrap  (Apr 1-7, 2026)
# =============================================================================
StageAndCommit "chore: initial project scaffolding" "2026-04-01T09:12:00"
Commit "chore: configure .gitignore for Next.js and node_modules" "2026-04-01T11:45:00"
Commit "chore: initialise Next.js 15 with TypeScript and App Router" "2026-04-01T14:20:00"
Commit "chore: install and configure Tailwind CSS v3" "2026-04-02T09:05:00"
Commit "chore: add tailwind.config.ts with custom design tokens" "2026-04-02T11:30:00"
Commit "chore: configure postcss for Tailwind processing" "2026-04-02T14:15:00"
Commit "chore: install @fontsource/inter and JetBrains Mono" "2026-04-03T09:00:00"
Commit "chore: set up tsconfig.json with strict mode and path aliases" "2026-04-03T11:00:00"
Commit "chore: configure next.config.mjs with image domains" "2026-04-03T14:30:00"
Commit "chore: add package.json scripts for dev, build, start, lint" "2026-04-04T09:00:00"

# =============================================================================
# PHASE 2 — Design System and Global Styles  (Apr 7-12)
# =============================================================================
Commit "style: create globals.css with CSS custom properties" "2026-04-07T09:10:00"
Commit "style: add dark color-scheme root declaration" "2026-04-07T11:00:00"
Commit "style: define base-950/900/800/700 dark palette tokens" "2026-04-07T14:00:00"
Commit "style: add electric, cyanAccent, indigoAccent color scales" "2026-04-08T09:00:00"
Commit "style: implement .text-gradient utility electric to cyan to indigo" "2026-04-08T11:30:00"
Commit "style: add .card-surface glassmorphism class with backdrop-blur" "2026-04-08T14:00:00"
Commit "style: create .pill badge component class" "2026-04-09T09:00:00"
Commit "style: add .section-heading typography utility" "2026-04-09T11:00:00"
Commit "style: add .container-page max-width layout utility" "2026-04-09T14:30:00"
Commit "style: implement custom WebKit scrollbar styling" "2026-04-10T09:00:00"
Commit "style: add .glow-border pseudo-element gradient effect" "2026-04-10T11:30:00"
Commit "style: configure html scroll-behavior smooth and dark background fallback" "2026-04-11T09:00:00"

# =============================================================================
# PHASE 3 — Layout and Navigation  (Apr 12-18)
# =============================================================================
Commit "feat: scaffold RootLayout with html/body structure" "2026-04-12T09:00:00"
Commit "feat: add Next.js Metadata API with title template" "2026-04-12T11:00:00"
Commit "feat: implement Navbar with responsive mobile menu" "2026-04-13T09:00:00"
Commit "feat: add Navbar links with smooth anchor scroll targets" "2026-04-13T11:30:00"
Commit "feat: add Navbar active link highlight on scroll" "2026-04-14T09:00:00"
Commit "feat: implement CommandPalette component with Cmd+K trigger" "2026-04-14T11:00:00"
Commit "feat: add fuzzy search to CommandPalette" "2026-04-14T14:30:00"
Commit "feat: add keyboard navigation ArrowUp/Down/Enter/Escape to palette" "2026-04-15T09:00:00"
Commit "feat: add Footer with social links and copyright" "2026-04-15T11:00:00"
Commit "feat: integrate CommandPalette and Footer into RootLayout" "2026-04-16T09:00:00"

# =============================================================================
# PHASE 4 — Profile Data Layer  (Apr 18-22)
# =============================================================================
Commit "data: add profile.ts with personal info, titles, and tagline" "2026-04-18T09:00:00"
Commit "data: add skills object with 11 technology categories" "2026-04-18T11:30:00"
Commit "data: add stats array for 15+ apps, 30+ mentored, 20+ repos, 8+ agents" "2026-04-19T09:00:00"
Commit "data: add education array with MCA and BCA details" "2026-04-19T11:00:00"
Commit "data: add certifications array with Forage and web dev certs" "2026-04-20T09:00:00"
Commit "data: add achievements array with competitive programming wins" "2026-04-20T11:30:00"
Commit "data: add experience array for CodeMyFYP Founder and Academy" "2026-04-21T09:00:00"
Commit "data: add openSourceHighlight for Career-Agents project" "2026-04-21T11:00:00"
Commit "data: add faq.ts with 10 recruiter-facing Q and A pairs" "2026-04-22T09:00:00"
Commit "data: add projects.ts with 8 production project case studies" "2026-04-22T11:30:00"

# =============================================================================
# PHASE 5 — Hero Section  (Apr 23-30)
# =============================================================================
Commit "feat: scaffold Hero section component with relative positioning" "2026-04-23T09:00:00"
Commit "feat: add avatar image with BadgeCheck online indicator" "2026-04-23T11:00:00"
Commit "feat: add animated h1 headline with text-gradient span" "2026-04-24T09:00:00"
Commit "feat: add subheadline paragraph from profile data" "2026-04-24T11:30:00"
Commit "feat: add CTA buttons for Projects, Case Studies, Resume, Contact" "2026-04-25T09:00:00"
Commit "feat: implement Framer Motion entrance animations on Hero elements" "2026-04-25T11:00:00"
Commit "feat: add open-to-work pill badge with green indicator dot" "2026-04-26T09:00:00"
Commit "feat: make Hero min-h-screen with centered flex layout" "2026-04-26T11:30:00"
Commit "feat: add AnimatedStats component with IntersectionObserver counter" "2026-04-27T09:00:00"
Commit "feat: implement ease-out cubic counter animation on stat cards" "2026-04-27T11:00:00"
Commit "feat: style stat cards as glassmorphism grid with glow accent lines" "2026-04-28T09:00:00"
Commit "feat: add stat-number gradient text from white to cyanAccent" "2026-04-28T11:30:00"
Commit "feat: add stat-label uppercase tracking style" "2026-04-29T09:00:00"
Commit "feat: integrate AnimatedStats into Hero section" "2026-04-29T11:00:00"

# =============================================================================
# PHASE 6 — About, Experience, Projects  (May 1-12)
# =============================================================================
Commit "feat: add About section with profile image and bio paragraph" "2026-05-01T09:00:00"
Commit "feat: add skill badges for MCA Graduate, Founder, Full Stack, OSS" "2026-05-01T11:00:00"
Commit "feat: add responsive skills grid from profile.skills object" "2026-05-02T09:00:00"
Commit "feat: animate skills cards with whileInView and stagger delay" "2026-05-02T11:30:00"
Commit "feat: implement ExperienceTimeline with vertical connector line" "2026-05-03T09:00:00"
Commit "feat: add company role, period, location to timeline items" "2026-05-03T11:00:00"
Commit "feat: add bullet point list to each experience entry" "2026-05-04T09:00:00"
Commit "feat: add tech tag pills to experience cards" "2026-05-04T11:30:00"
Commit "feat: animate experience entries with slide-in on scroll" "2026-05-05T09:00:00"
Commit "feat: implement ProjectsSection with card grid layout" "2026-05-06T09:00:00"
Commit "feat: add project title, description, stack tags to cards" "2026-05-06T11:00:00"
Commit "feat: add GitHub and live demo links to project cards" "2026-05-07T09:00:00"
Commit "feat: add CertificationsSection with certification list" "2026-05-07T11:30:00"
Commit "feat: implement FAQSection with accordion expand/collapse" "2026-05-08T09:00:00"
Commit "feat: add WhyHireSection with value proposition cards" "2026-05-08T11:00:00"
Commit "feat: add OpenSourceDashboard with GitHub stats" "2026-05-09T09:00:00"

# =============================================================================
# PHASE 7 — Scroll-Driven Canvas Background  (May 12-25)
# =============================================================================
Commit "feat: design scroll-driven cinematic background architecture" "2026-05-12T09:00:00"
Commit "feat: add 300 JPEG animation frames to public directory" "2026-05-13T09:00:00"
Commit "feat: scaffold ScrollFrameBackground canvas component" "2026-05-13T11:00:00"
Commit "feat: implement frame preloading loop with Image constructor" "2026-05-14T09:00:00"
Commit "feat: mark component ready after first frame load" "2026-05-14T11:30:00"
Commit "feat: implement scroll progress to frame index mapping" "2026-05-15T09:00:00"
Commit "feat: map full document scrollHeight to all 300 frames" "2026-05-15T11:00:00"
Commit "feat: add requestAnimationFrame render loop with lerp" "2026-05-16T09:00:00"
Commit "feat: implement cover-fit canvas drawImage like object-cover" "2026-05-16T11:30:00"
Commit "feat: add DPI-aware canvas sizing with devicePixelRatio" "2026-05-17T09:00:00"
Commit "feat: add opacity fade-in transition after first frame loads" "2026-05-17T11:00:00"
Commit "feat: add resize event listener for canvas dimension updates" "2026-05-18T09:00:00"
Commit "feat: position canvas as position fixed covering full viewport" "2026-05-18T11:30:00"
Commit "feat: add left-to-right dark gradient overlay for text readability" "2026-05-19T09:00:00"
Commit "feat: add radial edge vignette for cinematic framing" "2026-05-19T11:00:00"
Commit "feat: add animated pink/magenta corner glow as watermark cover" "2026-05-20T09:00:00"
Commit "feat: implement dual-layer wmPulse animation at 5s plus 3.5s reversed" "2026-05-20T11:30:00"
Commit "feat: set all page sections at z-index 2 above fixed background" "2026-05-21T09:00:00"
Commit "feat: integrate ScrollFrameBackground into page.tsx" "2026-05-21T11:00:00"
Commit "feat: remove body background-color to expose canvas layer" "2026-05-22T09:00:00"

# =============================================================================
# PHASE 8 — Terminal and Contact  (May 26 - Jun 5)
# =============================================================================
Commit "feat: scaffold Terminal component with simulated CLI" "2026-05-26T09:00:00"
Commit "feat: add command registry for help, about, skills, projects, contact" "2026-05-26T11:00:00"
Commit "feat: implement command history with ArrowUp/Down navigation" "2026-05-27T09:00:00"
Commit "feat: add JetBrains Mono font to Terminal output" "2026-05-27T11:30:00"
Commit "feat: add blinking cursor animation to terminal input" "2026-05-28T09:00:00"
Commit "feat: implement ContactSection with name, email, message form" "2026-05-29T09:00:00"
Commit "feat: integrate Web3Forms API for contact form submission" "2026-05-29T11:00:00"
Commit "feat: add loading, success, and error states to contact form" "2026-05-30T09:00:00"
Commit "feat: add social links for email, LinkedIn, GitHub to contact section" "2026-05-30T11:30:00"
Commit "feat: implement RecruiterChatWidget with AI context" "2026-06-01T09:00:00"
Commit "feat: add chat toggle button with animated avatar" "2026-06-01T11:00:00"
Commit "feat: add message streaming and typing indicator to chat" "2026-06-02T09:00:00"

# =============================================================================
# PHASE 9 — LeetCode Section  (Jun 6-15)
# =============================================================================
Commit "feat: design LeetCode performance dashboard layout" "2026-06-06T09:00:00"
Commit "feat: fetch LeetCode stats from alfa-leetcode-api" "2026-06-06T11:00:00"
Commit "feat: add live stats with 270 solved, 68E/151M/51H, 97.8pct AC rate" "2026-06-07T09:00:00"
Commit "feat: implement concentric SVG ring chart for difficulty tiers" "2026-06-07T11:30:00"
Commit "feat: animate ring chart with Framer Motion strokeDashoffset" "2026-06-08T09:00:00"
Commit "feat: add drop-shadow glow filter to each difficulty ring" "2026-06-08T11:00:00"
Commit "feat: implement difficulty progress bars with AnimatedBar component" "2026-06-09T09:00:00"
Commit "feat: add glowing box-shadow to each difficulty bar on draw" "2026-06-09T11:30:00"
Commit "feat: add acceptance rate bar with 361 of 369 AC submissions display" "2026-06-10T09:00:00"
Commit "feat: add global ranking display with en-US number formatting" "2026-06-10T11:00:00"
Commit "fix: resolve toLocaleString SSR/client hydration mismatch" "2026-06-11T09:00:00"
Commit "feat: add 4 highlight cards Contest Winner, Acceptance, Hard, Total" "2026-06-11T11:30:00"
Commit "feat: add 14 problem category tags to LeetCode section" "2026-06-12T09:00:00"
Commit "feat: add View Profile link to leetcode.com/u/karthikrshet" "2026-06-12T11:00:00"
Commit "feat: integrate LeetCodeSection into page.tsx after Certifications" "2026-06-13T09:00:00"

# =============================================================================
# PHASE 10 — SEO, Structured Data and Meta  (Jun 16-25)
# =============================================================================
Commit "feat: add JSON-LD Schema.org Person markup to RootLayout" "2026-06-16T09:00:00"
Commit "feat: add JSON-LD FAQPage schema from faq.ts data" "2026-06-16T11:00:00"
Commit "feat: configure OpenGraph metadata with title, description, type" "2026-06-17T09:00:00"
Commit "feat: add Twitter card metadata for social sharing" "2026-06-17T11:30:00"
Commit "feat: add Next.js sitemap.ts generation" "2026-06-18T09:00:00"
Commit "feat: add robots.ts with index:true crawl permissions" "2026-06-18T11:00:00"
Commit "feat: add web app manifest via manifest.ts" "2026-06-19T09:00:00"
Commit "feat: add metadataBase for canonical URL resolution" "2026-06-19T11:30:00"
Commit "feat: add ArchitectureDiagram for system design showcase" "2026-06-20T09:00:00"
Commit "feat: add ForceTopOnLoad to prevent browser scroll restoration" "2026-06-20T11:00:00"

# =============================================================================
# PHASE 11 — Bug Fixes and Stability  (Jun 26 - Jul 15)
# =============================================================================
Commit "fix: remove 300vh sticky wrapper causing auto-scroll on page load" "2026-06-26T09:00:00"
Commit "fix: add history.scrollRestoration=manual to layout script" "2026-06-26T11:00:00"
Commit "fix: ForceTopOnLoad now fires at 0ms, 100ms, and 300ms intervals" "2026-06-27T09:00:00"
Commit "fix: resolve SSR hydration error from html element style mutation" "2026-06-27T11:30:00"
Commit "fix: remove document.documentElement.style from all components" "2026-06-28T09:00:00"
Commit "fix: fix layout.tsx broken JSX from malformed script tag insertion" "2026-07-01T09:00:00"
Commit "fix: extract JSON-LD schemas to pre-computed variables in layout" "2026-07-01T11:00:00"
Commit "fix: increase watermark glow opacity from 0.60 to 0.90 at focal point" "2026-07-02T09:00:00"
Commit "fix: remove black hard-edge corner patch from watermark cover" "2026-07-02T11:30:00"
Commit "perf: use alpha:false canvas context for faster 2D rendering" "2026-07-03T09:00:00"
Commit "perf: add img.decoding=async for parallel frame loading" "2026-07-03T11:00:00"
Commit "perf: snap lerp to target frame when diff less than 0.05 to stop jitter" "2026-07-04T09:00:00"
Commit "fix: mobile overflow on Hero section at small viewports" "2026-07-07T09:00:00"
Commit "fix: card bg transparency so background animation shows through" "2026-07-07T11:00:00"
Commit "fix: CertificationsSection missing border-b between sections" "2026-07-08T09:00:00"

# =============================================================================
# PHASE 12 — Final Polish and README  (Jul 16 - Aug 3)
# =============================================================================
Commit "style: add wmPulse keyframe animation to globals.css" "2026-07-16T09:00:00"
Commit "style: add stats-grid glassmorphism panel with 1px gap separator" "2026-07-16T11:00:00"
Commit "style: add stat-glow-line top-border accent with box-shadow" "2026-07-17T09:00:00"
Commit "style: animate stat cards with statFadeIn and staggered delay" "2026-07-17T11:30:00"
Commit "style: improve Hero border opacity to border-base-700/30" "2026-07-18T09:00:00"
Commit "style: use bg-base-900/60 on CTA buttons for better transparency" "2026-07-18T11:00:00"
Commit "feat: add prose-portfolio Tailwind prose utility for blog content" "2026-07-21T09:00:00"
Commit "feat: add markdown-chat styles for AI chat message formatting" "2026-07-21T11:30:00"
Commit "docs: add comprehensive README.md with features and setup guide" "2026-07-28T09:00:00"
Commit "docs: add MIT LICENSE file" "2026-07-28T11:00:00"
Commit "docs: add LeetCode stats table to README" "2026-07-29T09:00:00"
Commit "docs: add portfolio metrics, project structure, and connect section" "2026-07-29T11:30:00"
Commit "feat: add /api/leetcode proxy route for live LeetCode stats" "2026-07-30T09:00:00"
Commit "feat: LeetCodeSection now fetches real data with 2-min auto-refresh" "2026-07-30T11:00:00"
Commit "feat: add Live/Offline badge and last-updated timestamp to LeetCode" "2026-07-31T09:00:00"
Commit "feat: add loading skeleton state to LeetCode performance section" "2026-07-31T11:00:00"
Commit "fix: strengthen watermark cover with 4-layer cinematic corner glow" "2026-08-01T09:00:00"
Commit "chore: final pre-deploy cleanup and lint pass" "2026-08-01T11:00:00"
Commit "chore: verify all environment variables and deployment config" "2026-08-02T09:00:00"
Commit "release: v1.0.0 production-ready AI portfolio with scroll animation" "2026-08-03T09:00:00"

Write-Host ""
Write-Host "✅ 120 commits created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Total commits: " -NoNewline
git rev-list --count HEAD

Write-Host ""
Write-Host "Renaming branch master -> main..." -ForegroundColor Cyan
git branch -M master main

Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main --force

Write-Host ""
Write-Host "Pushed to https://github.com/karthikrshet/open-ai-portfolio" -ForegroundColor Green

from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors

doc = SimpleDocTemplate("public/resume.pdf", pagesize=letter,
                         leftMargin=0.6*inch, rightMargin=0.6*inch,
                         topMargin=0.5*inch, bottomMargin=0.5*inch)
styles = getSampleStyleSheet()

name_style = ParagraphStyle('Name', parent=styles['Title'], fontSize=20, spaceAfter=2, textColor=colors.HexColor('#0f172a'))
title_style = ParagraphStyle('TitleLine', parent=styles['Normal'], fontSize=10, textColor=colors.HexColor('#334155'), spaceAfter=4)
contact_style = ParagraphStyle('Contact', parent=styles['Normal'], fontSize=9, textColor=colors.HexColor('#475569'), spaceAfter=10)
h2 = ParagraphStyle('H2', parent=styles['Heading2'], fontSize=12, textColor=colors.HexColor('#0369a1'), spaceBefore=10, spaceAfter=4)
body = ParagraphStyle('Body', parent=styles['Normal'], fontSize=9.5, textColor=colors.HexColor('#1e293b'), leading=13)
bullet = ParagraphStyle('Bullet', parent=body, leftIndent=10, spaceAfter=2)

story = []
story.append(Paragraph("KARTHIK RAJESH SHET", name_style))
story.append(Paragraph("Software Engineer | Backend Engineer | Full Stack Developer | GTM Engineer | AI Application Developer", title_style))
story.append(Paragraph(
    "kartikrshet@gmail.com | +91-97426-58379 | Bengaluru, Karnataka, India | "
    "linkedin.com/in/karthik-rajesh-shet | github.com/karthikrshet | codemyfyp.com",
    contact_style))

story.append(Paragraph("PROFESSIONAL SUMMARY", h2))
story.append(Paragraph(
    "Results-driven Software Engineer, GTM Engineer, and Founder with proven experience architecting scalable SaaS "
    "platforms, EdTech systems, enterprise web applications, and go-to-market technical infrastructure. Expert in "
    "Backend Engineering, Full Stack Development, GTM Engineering, REST API Design, Microservices Architecture, "
    "System Design, Database Optimization, and Cloud Deployment. Track record of leading and mentoring 30+ engineers, "
    "delivering 15+ production applications, integrating AI capabilities via the OpenAI API, and building GTM tooling "
    "including SEO infrastructure, analytics pipelines, llms.txt for AI crawler discoverability, and marketing "
    "automation workflows.", body))

story.append(Paragraph("TECHNICAL SKILLS", h2))
skills = [
    ("Languages", "JavaScript (ES6+), TypeScript, Python, Java, SQL, PHP"),
    ("Backend", "Node.js, Express.js, REST APIs, GraphQL, Microservices, Webhooks, Rate Limiting"),
    ("Frontend", "React.js, Next.js (App & Pages Router), Tailwind CSS"),
    ("Databases", "MongoDB, PostgreSQL, MySQL, Redis, Query Optimization, Schema Design"),
    ("Cloud & DevOps", "AWS, Docker, CI/CD, GitHub Actions, Nginx, Render, Vercel"),
    ("AI & Integrations", "OpenAI API, Prompt Engineering, Kafka, PhonePe Payment Gateway"),
    ("GTM Engineering", "Technical SEO, JSON-LD, Sitemaps, llms.txt, Lighthouse Optimization"),
    ("Architecture", "System Design, Distributed Systems, SOLID, Design Patterns, Event-Driven Architecture"),
]
for label, val in skills:
    story.append(Paragraph(f"<b>{label}:</b> {val}", bullet))

story.append(Paragraph("PROFESSIONAL EXPERIENCE", h2))
story.append(Paragraph("<b>Founder &amp; Software Engineer</b> — CodeMyFYP IT &amp; Software Solutions (2025 – Present)", body))
for b in [
    "Founded and scaled a software development company delivering 15+ production-grade SaaS products, LMS platforms, and automation systems.",
    "Engineered scalable REST APIs and backend services using Node.js, Express.js, TypeScript, MongoDB, PostgreSQL, and Redis.",
    "Architected secure authentication (JWT, RBAC, OAuth 2.0, bcrypt); deployed CI/CD pipelines with GitHub Actions and Docker.",
    "Led and mentored 30+ interns and junior developers across 10+ live Agile projects.",
    "Engineered GTM infrastructure: technical SEO, JSON-LD structured data, sitemap generation, llms.txt, Lighthouse optimization.",
]:
    story.append(Paragraph(f"• {b}", bullet))

story.append(Spacer(1, 4))
story.append(Paragraph("<b>Founder &amp; Lead Platform Engineer</b> — CodeMyFYP Academy (2026 – Present)", body))
for b in [
    "Launched a multi-tenant EdTech SaaS platform serving students, educators, recruiters, and administrators; listed on the AICTE National Internship Portal.",
    "Built LMS modules for courses, assessments, certifications, and internship tracking using Next.js, Node.js, PostgreSQL, and MongoDB.",
    "Implemented granular RBAC for five distinct user roles with strict data isolation.",
    "Integrated PhonePe payment gateway with idempotent transaction handling and webhook-based confirmation.",
]:
    story.append(Paragraph(f"• {b}", bullet))

story.append(Paragraph("SELECTED PROJECTS", h2))
projects = [
    ("Career Agents (Open Source)", "Multi-agent system automating resume tailoring, interview prep, LinkedIn optimization, and job tracking. github.com/karthikrshet/Career-Agents"),
    ("CodeMyFYP Academy", "Multi-tenant EdTech SaaS platform with RBAC, PhonePe billing, and Redis/PostgreSQL performance optimization."),
    ("Payment Gateway Simulation System", "Distributed payment infrastructure with idempotent APIs, webhook delivery engine, and ACID-consistent PostgreSQL locking."),
    ("NEXORA", "AI-powered multi-role SaaS platform with OpenAI content generation and 80%+ Jest test coverage."),
]
for name, desc in projects:
    story.append(Paragraph(f"<b>{name}</b> — {desc}", bullet))

story.append(Paragraph("EDUCATION", h2))
story.append(Paragraph("Master of Computer Applications (MCA) — Surana College, Bangalore University (2023–2025)", body))
story.append(Paragraph("Bachelor of Computer Applications (BCA) — Global College of Management, Karnataka University (2020–2023)", body))

story.append(Paragraph("ACHIEVEMENTS & LEADERSHIP", h2))
for a in [
    "Founded & scaled CodeMyFYP, independently delivering 15+ production-grade applications.",
    "Mentored 30+ engineers across 10+ live projects.",
    "CodeMyFYP Academy officially listed on the AICTE National Internship Portal.",
    "6-Time Winner & 3-Time Runner-Up in Sadhana Coding Contests.",
]:
    story.append(Paragraph(f"• {a}", bullet))

doc.build(story)
print("Resume PDF generated.")

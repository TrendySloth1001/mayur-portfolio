/* Shared data for the HTML preview, mirrors portfolio-nextjs/lib/data.ts */
window.PORTFOLIO_DATA = {
  profile: {
    initials: "MP",
    name: "Mayuresh Pawar",
    role: "Product Designer · UX Strategist · Startup Builder",
    email: "mayureshpawar339@gmail.com",
    phone: "+91 7666053559",
    location: "Mumbai, India",
    cv: "Mayuresh_Pawar_CV.pdf",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mayuresh-pawar-b682872b9/" },
      { label: "Behance", href: "#" },
    ],
    nav: ["Work", "Process", "About", "Contact"],
    tagline: "Product Design — UX Strategist — Founder Mindset",
    hero: "I design products where user behavior and business growth meet.",
    intro:
      "Product designer and startup founder with 3 years of end-to-end UX experience — from zero-to-one product definition to pixel-perfect delivery. Fluent in design thinking, user research, and rapid prototyping. Equally comfortable owning the full design system or embedding with an engineering team to ship fast.",
    status: "Open to Product Design, UX Strategy, and founding-design roles · Mumbai / Remote",
    stats: [
      { n: "3 yrs", label: "end-to-end UX experience from 0→1 to delivery" },
      { n: "55+", label: "user interviews on CoastIQ research initiative" },
      { n: "15+", label: "usability testing rounds across MugHouse & CoastIQ" },
      { n: "9+", label: "iterative usability rounds — Smart India Hackathon 2024" },
    ],
    tags: ["Design Thinking","Information Architecture","Rapid Prototyping","Founder Mindset","Usability Testing","A/B Testing","Behavioural Analytics","Product Strategy"],
  },
  edges: [
    { n: "01", title: "Product design", body: "Information architecture, wireframes, high-fidelity mockups, rapid prototyping, micro-interactions, storyboarding, and design-to-dev handoff." },
    { n: "02", title: "UX strategist", body: "Journey mapping, heuristic evaluation, A/B testing, diary studies, behavioural analytics, GA4 — research depth that shapes the right bet." },
    { n: "03", title: "Startup builder", body: "Zero-to-one product definition, distribution-first thinking, narrative architecture, cluster-based rollouts, and shipping the smallest thing that proves the bet." },
  ],
  projects: [
    { slug: "social-monkey", name: "Social Monkey", role: "Founder · product strategy · growth loops", body: "Hyper-local social discovery app solving the cold-start problem via cluster-based rollouts — a distribution-first solution rarely seen at pre-seed stage.", cta: "Read founder story", color: "rust", year: "2025", href: "#", img: null },
    { slug: "myntra", name: "Myntra — Fit Predictor", role: "AI fit intelligence · try-at-home · mobile UX", body: "AI-powered fit profiling, size confidence, and a try-at-home flow that builds trust before users pay.", cta: "Read case study", color: "olive", year: "2024", href: "https://medium.com/@mayurpawar130904/myntra-stylesync-c3acdcd8a9f3", img: "assets/myntra.png" },
    { slug: "zepto", name: "Zepto — Smart Restock", role: "AI restocking · behavior prediction · cart UX", body: "An AI-powered restocking experience that predicts household needs and builds the perfect cart, with the user always in control.", cta: "Read case study", color: "mustard", year: "2024", href: "https://medium.com/@mayurpawar130904/zepto-smart-restock-4e8642f1f043", img: "assets/zepto.png" },
    { slug: "cravesafe", name: "CraveSafe", role: "Healthcare UX · diabetes management · AI insights", body: "An AI-powered diabetes management ecosystem for glucose tracking, meals, medication, and lifestyle — smarter tracking, safer living.", cta: "Read case study", color: "bruise", year: "2024", href: "https://medium.com/@mayurpawar130904/cravesafe-948364e9122a", img: "assets/cravesafe.png" },
  ],
  caseStudy: {
    headline: "Featured case studies — scroll →",
    body: "Drag or scroll horizontally through every project: the problem it had, what shipped, and the link to the full case study.",
    steps: [
      { n: "01", title: "Social Monkey", tag: "Founder · 2025", problem: "Real-world plans live across chats, stories, and DMs. New users in a city have no easy way to discover what's happening near them — the cold-start problem at pre-seed scale.", body: "Designed a hyper-local discovery feed and cluster-based rollouts so the network grows from real micro-communities outward. Owned narrative, IA, tone, and end-to-end UX from zero.", outcomes: ["Distribution-first model", "Brand & narrative shipped", "Pre-seed user journeys"], href: "#", img: null, color: "rust" },
      { n: "02", title: "Myntra — Fit Predictor", tag: "AI / Mobile UX · 2024", problem: "Shoppers abandoned carts because sizing felt like a guess. Returns climbed, trust dropped, and the recommendation surface didn't explain itself.", body: "AI Fit Profiling, a 92% size-confidence signal, Try-at-Home with pay-only-for-what-you-keep, and a 'why this size' explainer. Built to reduce returns and grow buying confidence.", outcomes: ["92% fit confidence", "Try-at-Home flow", "AI explainability"], href: "https://medium.com/@mayurpawar130904/myntra-stylesync-c3acdcd8a9f3", img: "assets/myntra.png", color: "olive" },
      { n: "03", title: "Zepto — Smart Restock", tag: "AI / Quick-commerce · 2024", problem: "Quick-commerce solves urgency, not habit. Households re-add the same essentials every week and still run out of staples.", body: "An AI restocking hub that predicts the next staple run, builds a smart cart you can edit, and respects budget + item caps. 85% accuracy and improving.", outcomes: ["85% prediction accuracy", "Auto-built smart cart", "User stays in control"], href: "https://medium.com/@mayurpawar130904/zepto-smart-restock-4e8642f1f043", img: "assets/zepto.png", color: "mustard" },
      { n: "04", title: "CraveSafe", tag: "Healthcare UX · 2024", problem: "Diabetes management is fragmented across glucose logs, meals, meds, and emergencies — and any friction in that chain is dangerous.", body: "An AI-powered ecosystem: nutrition scoring, meal logging, weekly insights, low-glucose emergency mode with clear next steps, and care-team support. Clinically aligned and privacy-first.", outcomes: ["Emergency mode UX", "Clinically aligned", "Privacy-first design"], href: "https://medium.com/@mayurpawar130904/cravesafe-948364e9122a", img: "assets/cravesafe.png", color: "bruise" },
    ],
  },
  process: [
    { key: "Discover", title: "Understand the people, product, and pressure around the problem.", body: "User interviews, competitor analysis, heuristic audits, diary studies, and behavioural analytics so the team knows what people need and where they drop off." },
    { key: "Position", title: "Frame the product in language users and the market actually use.", body: "Narrative architecture, value-prop drafting, IA, and decision frameworks that make the product easier to choose and easier to ship." },
    { key: "Prototype", title: "Move fast from sketch to clickable, opinionated artifacts.", body: "Wireframes → hi-fi mockups → rapid prototypes with micro-interactions, accessibility passes, and visual direction tuned to audience." },
    { key: "Validate", title: "Test with users, watch the funnel, ship with intent.", body: "Usability rounds, A/B hypotheses, GA4 instrumentation suggestions, and post-launch behavior reads to keep the product honest." },
  ],
  capabilities: [
    { title: "Core design", body: "Design thinking, information architecture, wireframes, high-fidelity mockups, rapid prototyping, micro-interactions, and storyboarding." },
    { title: "Research & validation", body: "User journey mapping, usability testing, heuristic evaluation, A/B testing, diary studies, ethnographic research, behavioural analytics, GA4." },
    { title: "Strategy & narrative", body: "Product vision and narrative, go-to-market thinking, storytelling (7B framework), scriptwriting, and WCAG / inclusive design." },
    { title: "Collaboration & handoff", body: "Cross-functional teamwork, stakeholder management, design-to-dev handoff, agile / scrum, and feedback integration." },
  ],
  tools: ["Figma","Sketch","Adobe XD","Spline","Jira"],
  timeline: [
    { when: "Jul 2025 – Feb 2026", role: "Founder & Product Lead", org: "Tribalverse / Social Monkey · Mumbai", body: "Founded and led product design for a consumer social platform solving local community discovery. Defined vision, brand, and end-to-end UX from zero. Tackled the cold-start problem with cluster-based rollouts. Owned narrative architecture (positioning, IA, tone) and ran cross-functional sprints across design, growth, and micro-market validation." },
    { when: "Feb 2024 – Jul 2025", role: "Jr. Product Designer", org: "Omni Technologies · Mumbai", body: "Outsourced product designer embedded directly within client teams. Designed AI-driven recommendation features in live production, iterations contributing to measurable uplifts in conversion and engagement. Ran A/B tests on layouts and filters; usability tests on mobile shopping flows." },
    { when: "Jan 2023 – Jan 2024", role: "UX Designer — Freelance", org: "Independent Clients · Mumbai", body: "MugHouse coffee delivery (15+ usability participants, full design system, dev-ready handoff) and a healthcare diabetes-management app (UX strategy for medication tracking, teleconsultation, error states — reducing cognitive load in a high-stakes context)." },
    { when: "2024", role: "CoastIQ — Smart India Hackathon", org: "Government-partnered UX research initiative", body: "Designed CoastIQ — a beach-suitability and sustainable tourism app for India's Ultimate Coastal Project. 55+ user interviews, 9+ iterative usability rounds. Selected as a standout project for ecological impact and design quality." },
  ],
  education: [
    { when: "2022 – 2026", title: "B.E. Computer Science & Engineering (AI/ML Major)", org: "Mumbai University" },
    { when: "2024 – 2025", title: "Diploma in Digital Marketing", org: "" },
    { when: "2023 – 2024", title: "Google UX Design Foundation Certificate", org: "" },
  ],
  testimonials: [
    { quote: "Mayuresh translates messy user signals into clear product moves. The handoff was the cleanest our dev team has run.", by: "PM, indie pilot" },
    { quote: "Rare to find a designer who thinks about funnel and decisions at the same time. The CRO sprint moved because of it.", by: "Growth Lead, Omni Technologies" },
    { quote: "Pushes back when the brief is wrong, ships when it's right. That's what you want.", by: "Founding team, Tribalverse" },
  ],
};

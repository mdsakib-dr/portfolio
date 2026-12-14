// ─────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this one file to update
// the whole site — no need to touch the components.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Md Sakib",
  // Tagline drafted from your resume
  tagline: "I build production AI systems — RAG pipelines, AI agents, and automation that removes real work.",
  location: "Dhaka, Bangladesh",
  availability: "Open to remote AI / automation roles",
  email: "mdsakibahmed848@gmail.com",
  phone: "+880 1825-264227",
  github: "https://github.com/mdsakib-dr",
  linkedin: "https://linkedin.com/in/md-sakib-4b7910211/",

  // ── Assets you drop into /public yourself ─────────────────────────────
  // These are the only places a filename is written down. Rename the PDF or
  // the portrait in /public and change the string here — Nav, Hero and the
  // portrait component all read from these, nothing hardcodes a path.
  resumeFile: "/Md_Sakib_Resume.pdf", // → public/Md_Sakib_Resume.pdf
  resumeDownloadName: "Md-Sakib-Resume.pdf", // name the browser saves it as
  photoFile: "/profile.webp", // → public/profile.webp (hero portrait source)
  // About drafted from your resume
  about: [
    "I'm an AI Automation Engineer who ships production systems, not just drag-and-drop flows. I build full-stack AI platforms on FastAPI and Next.js, custom MCP servers that expose real tools to LLM clients, RAG pipelines over pgvector, and end-to-end automation on n8n.",
    "My focus is reliability: dedup and idempotency, secure credential handling, retry/fallback on every external call, and verification layers that catch when an AI answer isn't grounded in real data. I care about automations that measurably remove manual work from business teams.",
    "Currently building AI products at AKIJ iBOS — including ChannelSync, an MCP-native omnichannel support platform — while shipping my own tools: multi-tenant RAG apps, MCP tool servers, and lead-management pipelines.",
  ],
};

export const stats = [
  { value: "6+", label: "Production AI systems shipped" },
  { value: "2", label: "Live MCP tool servers" },
  { value: "All", label: "Meta lead-gen pages automated" },
  {
    // `brands` doubles as the display labels and the lib/icons.js lookup keys.
    // Hero renders logos when it is present and falls back to `value` when not.
    value: "OpenAI · Claude · DeepSeek",
    brands: ["OpenAI", "Claude", "DeepSeek"],
    label: "LLMs in production",
  },
];

// Featured projects — live demos first, since those convert best.
export const projects = [
  {
    id: "channelsync",
    name: "ChannelSync",
    category: "Applied AI · AKIJ iBOS",
    tagline: "Unified omnichannel (voice + message) AI customer support.",
    description:
      "MCP-native, speech-to-speech support product with BYOK across any LLM, deployable on-prem for data residency and regulated, high-scale teams. Contributed backend/automation and frontend.",
    stack: ["MCP", "Speech-to-Speech", "BYOK LLMs", "On-prem", "Backend + Frontend"],
    live: "https://chanelsync.ibos.io/",
    repo: null,
    featured: true,
  },
  {
    id: "proactive-chat",
    name: "ChannelSync Proactive Chat",
    category: "Applied ML · ChannelSync (AKIJ iBOS)",
    tagline: "ML-scored proactive chat that starts the right conversation with live website visitors.",
    description:
      "Scores live visitor behavior every 5 seconds with a logistic regression model, picks the right moment and message type from 8 options with Thompson sampling, and lets the site's AI agent open the chat — measured against a 10% no-message control group.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "arq", "NumPy", "Logistic Regression", "Next.js", "LLM Agents", "Thompson Sampling"],
    live: "https://chanelsync.ibos.io/",
    repo: null,
    featured: true,
    caseStudy: true,
  },
  {
    id: "social-bot",
    name: "social_bot",
    category: "Full-Stack AI · RAG",
    tagline: "Multi-tenant AI customer-support platform with grounded auto-reply.",
    description:
      "Businesses connect Facebook Pages; messages stream into a real-time WebSocket inbox and per-page AI agents auto-reply with human-takeover. RAG pipeline (ingestion, chunking, embeddings, pgvector cosine retrieval) keeps answers grounded. Own JWT auth, Fernet-encrypted tokens, HMAC-verified webhooks.",
    stack: ["FastAPI", "Next.js 15", "PostgreSQL + pgvector", "OpenAI", "WebSocket", "Docker"],
    live: "https://social-bot-tan.vercel.app/",
    repo: "https://github.com/mdsakib-dr/social_bot",
    featured: true,
  },
  {
    id: "fishmate",
    name: "FishMate — Fish & Shrimp Disease Detection",
    category: "Final Year Project · Computer Vision · Mobile",
    tagline: "Mobile app that detects 11 fish and shrimp diseases from a photo and returns treatment guidance.",
    description:
      "Final year project covering the full path from dataset to phone: fine-tuned MobileNetV3-Large (98.48% test accuracy with TTA), exported to ONNX, served by a FastAPI backend with ONNX Runtime, and used from a React Native (Expo) app with English/Bangla UI and a SQLite feedback loop.",
    stack: ["Python", "PyTorch", "MobileNetV3", "ONNX Runtime", "FastAPI", "React Native", "Expo", "SQLite", "Computer Vision"],
    live: null,
    repo: "https://github.com/mdsakib-dr/fishmate_diseases_detection",
    featured: true,
    caseStudy: true,
  },
  {
    id: "wordpress-mcp",
    name: "WordPress MCP Server",
    category: "AI Agents · MCP",
    tagline: "Lets any LLM client operate a self-hosted WordPress site.",
    description:
      "Remote MCP tool server exposing draft / publish / update / search actions so any MCP client (including Claude) can perform multi-step tasks on a WordPress site — no plugins, authenticated via Application Passwords, deployed on Prefect Horizon.",
    stack: ["FastMCP", "WordPress REST API", "App-Password auth", "Prefect Horizon"],
    live: "https://wordpress-mcp.fastmcp.app/mcp",
    repo: "https://github.com/mdsakib-dr/wordpress-mcp",
    featured: true,
  },
  {
    id: "seo-mcp",
    name: "SEO MCP Server",
    category: "AI Agents · MCP",
    tagline: "Gives LLM agents live GA4 + Ahrefs data as callable tools.",
    description:
      "MCP tool server that collects GA4 analytics and Ahrefs SEO data via API and exposes it as callable tools — giving LLM agents on-demand access to live traffic and SEO metrics for retrieval and analysis.",
    stack: ["FastMCP", "Ahrefs API", "GA4", "Prefect Horizon"],
    live: "https://seo-mcp.fastmcp.app/mcp",
    repo: "https://github.com/mdsakib-dr/seo-mcp",
    featured: true,
  },
  {
    id: "seo-agent",
    name: "SEO Agent",
    category: "AI Agent · AKIJ iBOS",
    tagline: "AI agent that audits 52 SEO checks and fixes WordPress and Next.js sites on its own.",
    description:
      "Runs a 52-check audit based on the HOTH SEO report and fixes meta titles and descriptions, headings, body copy, thin content, image alt text, WebPage schema, and internal links. Ships as the iBOS SEO Agent WordPress plugin (v1.8.0) and the @ibos/seo-agent package for Next.js. Skips page-builder pages for content, heading, and link changes, and can send every fix as a human-approved proposal. Optional GEO fixes add llms.txt, Organization schema, and answer and FAQ blocks. An off-page agent handles backlink outreach and tracks backlinks through Ahrefs and Google Search Console.",
    stack: ["AI Agents", "WordPress", "Next.js", "Technical SEO", "GEO", "Schema Markup", "Google PageSpeed API", "Ahrefs", "Google Search Console"],
    live: null,
    repo: null,
    featured: true,
    caseStudy: true,
  },
  {
    id: "solar-power-forecast",
    name: "Hourly Solar Power Forecasting",
    category: "Time-Series Forecasting · Solo Project",
    tagline: "SARIMA model that predicts hourly solar generation and cuts forecast error by 69% over an ARIMA baseline.",
    description:
      "End-to-end time-series pipeline in Python: cleaned and resampled raw solar generation records into strict hourly intervals, checked stationarity with the ADF test, then compared ARIMA(1,0,1) against SARIMA(1,0,1)×(1,1,1,24) on a 5-day holdout. The seasonal model captured the 24-hour day/night cycle and reduced RMSE from 2.02 MW to 0.62 MW.",
    stack: ["Python", "Statsmodels", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "ARIMA", "SARIMA", "Time-Series Forecasting"],
    live: null,
    repo: "https://github.com/mdsakib-dr/solar-power-forcast-time-series",
    featured: true,
    caseStudy: true,
  },
  {
    id: "linkedin-post-generator",
    name: "LinkedIn Post Generator",
    category: "Multi-Agent AI · LangChain",
    tagline: "Router agent that dispatches a topic to a specialized writer agent and returns a ready-to-post LinkedIn post.",
    description:
      "Multi-agent LangChain LCEL system on Groq LLaMA 3.3: a router agent classifies each topic as Tech or General, the matching writer agent drafts the post in English, Bengali, or Spanish, and an enhancement layer adds emojis and hashtags in a Streamlit UI.",
    stack: ["Python", "LangChain", "LCEL", "Groq", "LLaMA 3.3", "Streamlit", "Prompt Engineering", "Multi-Agent Systems"],
    live: null,
    repo: "https://github.com/mdsakib-dr/linkedin-post-generator",
    featured: true,
    caseStudy: true,
  },
  {
    id: "marketing-os",
    name: "Marketing OS",
    category: "AI Agent Orchestration · Solo Project",
    tagline: "Desktop control tower that turns Claude Code, Codex, and OpenCode into scheduled, self-governing content agents.",
    description:
      "Electron desktop platform orchestrating multiple agent CLIs via real PTY sessions and headless autopilot runs. Custom MCP server (raw JSON-RPC, zero dependencies) streams permission requests to the UI with a 10-minute deny-by-default timeout. Governed pipeline: research → create → deduplicate → QC → gated publish, enforced by a single non-bypassable chokepoint. Multi-layer duplicate detection (SHA-256, pHash, source windows, optional semantic embeddings), RAG-style retrieval of past high-performing posts, and scheduled Facebook Graph API publishing of static and OpenMontage-generated video with 6-hour performance polling stored as time-series. ~11K lines across Electron/Node.js, Python, and PostgreSQL.",
    stack: ["Electron", "Node.js", "Python", "PostgreSQL", "MCP", "JSON-RPC", "LLM Agents", "RAG", "Embeddings", "Perceptual Hashing", "OpenMontage", "ffmpeg", "Facebook Graph API", "AES-256-GCM"],
    live: null,
    repo: null,
    featured: true,
    // Flags a matching entry in `caseStudies` below. The Work card links to
    // /work/<id> when this is set instead of showing the "internal" fallback.
    caseStudy: true,
  },
  {
    id: "ai-video-pipeline",
    name: "AI Video Production Pipeline",
    category: "AI Video Pipeline · AKIJ iBOS + Personal",
    tagline: "Turns a written script into a finished vertical video from a single Claude Code prompt.",
    description:
      "Claude Code workflow that takes a script to a finished 25–90 second reel, with review points at the voice, look, and final cut. Clones a Bangla narrator voice with the Gemini API and reuses it across videos; every line is checked with faster-whisper speech-to-text and re-voiced when words are missing or wrong. Real product screens are captured with Playwright (personal data blurred) so each claim is shown on a live screen, then combined with Google Flow clips, brand logos, Bangla captions, and music. Used for Managerium, PeopleDesk, TrackForce, and Travilo product reels and the Life Lesson BD series.",
    stack: ["Claude Code", "Gemini API", "Google Flow", "Playwright", "ffmpeg", "faster-whisper", "Python", "Node.js"],
    live: null,
    repo: null,
    featured: false,
  },
  {
    id: "meta-leads",
    name: "Meta Ads Lead-Capture & CRM Automation",
    category: "Automation · n8n",
    tagline: "Webhook-driven lead management across all company Meta pages.",
    description:
      "Verifies Meta's handshake, ACKs instantly, fetches lead data from the Graph API, normalizes to Dhaka time, dedups, and pushes each lead into Google Sheets and the internal CRM — with retry/fallback on every external call.",
    stack: ["n8n", "Graph API", "Google Sheets", "CRM"],
    live: null,
    repo: null,
    featured: false,
  },
  {
    id: "ads-digest",
    name: "AI-Powered Daily Ads Reporting Digest",
    category: "Automation · n8n",
    tagline: "Multi-source ads digest with a hallucination guard.",
    description:
      "Scheduled Meta + Google Ads digest that fetches live spend/CPL/CPA, runs DeepSeek analysis with strict anomaly thresholds, and auto-emails an executive summary — guarded by a verification check that flags any run not backed by real tool data.",
    stack: ["n8n", "Meta Ads API", "Google Ads API", "DeepSeek", "Gmail API"],
    live: null,
    repo: null,
    featured: false,
  },
  {
    id: "leads-scraper",
    name: "Leads Scraper",
    category: "Data · Retrieval",
    tagline: "Sheet-triggered Google Maps lead engine, crash-safe.",
    description:
      "FastAPI service that polls a Google Sheet, scrapes Google Maps, and enriches emails/socials from business sites — persisting each lead on finalize (crash-safe) with DB-level dedup via a UNIQUE key (domain → phone → name+address).",
    stack: ["FastAPI", "Playwright", "PostgreSQL", "Google Sheets API", "async"],
    live: null,
    repo: "https://github.com/mdsakib-dr/leads-scrapper",
    featured: false,
  },
];

// n8n workflow gallery. Drop a screenshot into public/workflows/ and add an
// entry here — the Gallery section renders whatever is in this list.
export const workflows = [
  {
    id: "meta-leads-to-crm",
    title: "Meta Leads → Company CRM",
    description:
      "Every lead submitted through a Meta lead-gen form is verified, deduplicated, and pushed into the company CRM automatically. Before this pipeline, someone had to check each lead, find it, and upload it into the CRM one by one.",
    image: "/workflows/meta-leads-to-crm.png",
    imageWidth: 1771,
    imageHeight: 773,
    stack: ["n8n", "Meta Graph API", "Google Sheets", "Managerium CRM", "Webhooks"],
  },
];

// Credentials worth showing. The certificate images and PDFs live in
// public/certificates/; add an entry here and it renders in the Credentials
// section. `story` is the one-line reason it matters, not a description of the
// syllabus.
export const credentials = [
  {
    id: "ostad-ai-engineering",
    issuer: "Ostad",
    title: "AI Engineering Bootcamp for Programmers",
    cohort: "Batch 4",
    issued: "2023",
    credentialId: "C48997",
    image: "/certificates/ostad-ai-engineering-bootcamp.webp",
    imageWidth: 1988,
    imageHeight: 1406,
    pdf: "/certificates/Ostad-AI-Engineering-Bootcamp-C48997.pdf",
    summary: "The program that turned a generalist developer into an AI engineer.",
    story:
      "This was the turning point into AI engineering. It led to an AI & automation internship at AKIJ iBOS, and then to my full-time Associate Developer role on the same team.",
  },
];

// Long-form case studies, keyed by project id. Any project with
// `caseStudy: true` gets a /work/<id> page rendered from its entry here.
// Prose is engineer-to-engineer: concrete, no fluff. Leave [X] as a literal
// placeholder anywhere a real metric is not yet measured.
export const caseStudies = {
  "marketing-os": {
    name: "Marketing OS",
    category: "AI Agent Orchestration",
    role: "Solo Developer",
    tagline:
      "An Electron control tower that turns Claude Code, Codex, and OpenCode into scheduled, self-governing content agents — with a PostgreSQL anti-duplication registry, QC gating, and Facebook publishing analytics.",
    oneLiner: "Scheduled, self-governing content agents with a governance registry that blocks anything unapproved from going live.",
    meta: [
      { label: "Role", value: "Sole designer & developer" },
      { label: "Codebase", value: "~11K lines · 46 files · 9 Python scripts" },
      { label: "Data", value: "5-table PostgreSQL schema" },
      { label: "Stack", value: "Electron · Node.js · Python · PostgreSQL · MCP" },
    ],

    problemTitle: "Hands-on content doesn't scale. Naive automation doesn't either.",
    problem:
      "Shipping content at volume means running the same loop by hand: research what's working, write something new, check it isn't a repeat, and only then publish. Manually it doesn't scale. Naively with an LLM it floods the page with near-duplicates and unvetted output. Marketing OS replaces that ad-hoc loop with a supervised, governed pipeline — a desktop control tower where the models do the work and a registry guarantees nothing duplicated or unapproved ever reaches production.",

    myRole:
      "Sole designer and developer. Architecture, the Electron app, the Python pipelines, the PostgreSQL schema, the MCP server, agent orchestration, and the Facebook integration were all built from scratch.",

    // The research → create → deduplicate → QC → publish flow the system enforces.
    pipeline: ["Research", "Create", "Deduplicate", "QC", "Gated publish"],

    highlights: [
      {
        title: "Agent orchestration layer",
        body: "Multiple agent CLIs — Claude Code, Codex, OpenCode — driven through one unified session model: real PTY sessions (node-pty + xterm.js) for human-in-the-loop work, headless stream-JSON runs for one-click autopilot, and a /-skill picker that injects any installed SKILL.md into a session's context.",
      },
      {
        title: "Custom MCP server for human-in-the-loop control",
        body: "A single harness_ask tool implemented in raw JSON-RPC on stdio, with zero third-party dependencies. When an agent needs approval it writes a request file, the server polls at 250ms, and the agent blocks until a human answers — supervised autonomy inside a GUI, with a deny-by-default 10-minute timeout.",
      },
      {
        title: "Tool-use safety & governance",
        body: "A single Python gate re-verifies both duplicate checks and the QC verdict before any publish call. Nothing ungoverned can reach production — one non-bypassable chokepoint, not a convention agents can skip.",
      },
      {
        title: "Retrieval + anti-duplication",
        body: "Four independent signals against repeating content: SHA-256 exact hashing, perceptual hashing (pHash) across keyframes, a rolling 14-day source-reuse window, and optional semantic similarity via embeddings — cosine similarity computed in-process, no pgvector or DB extension required.",
      },
      {
        title: "Video generation and scheduled publishing",
        body: "Generates video content with OpenMontage and produces static assets, then publishes both to a Facebook Page on a scheduled time through the Facebook Graph API. Every asset is logged to the registry before it goes live.",
      },
      {
        title: "Closed feedback loop",
        body: "Past posts and their measured performance are embedded and surfaced as \"similar past posts\" context inside the generation loop, so agents optimise toward what actually worked rather than starting from zero.",
      },
    ],

    architecture: {
      pipelineNote:
        "Every run passes through the same governed sequence. The publish step re-checks dedup and QC, so it cannot be reached by anything that skipped them.",
      diagram: `Electron main   →  sessions (node-pty)  ·  runner (headless autopilot)  ·  schedulers  ·  ipc
                →  mcp/harness-mcp.js          (JSON-RPC human-in-the-loop approvals)
                →  registry · performance · fb · embed · fingerprint · scrapers
Renderer        →  xterm terminal · output gallery · Registry / Feedback / Performance dashboards
Python pipeline →  ytclip · memepipeline · caption · fbpost · fingerprint · registry · publish_gate
Data            →  PostgreSQL (content_registry, content_feedback, registry_checks,
                                post_performance, page_performance)
                   SQLite (local) · AES-256-GCM encrypted secrets
Agents          →  Claude Code · Codex · OpenCode
Integrations    →  Facebook Graph API · yt-dlp/YouTube · ffmpeg/Pillow
                   OpenMontage (video) · OpenAI / Gemini / Cohere embeddings`,
    },

    hardProblems: [
      {
        title: "Duplicate prevention across modalities",
        body: "Combined cryptographic, perceptual, temporal, and semantic signals instead of trusting any single one — so a re-encoded video or a lightly reworded caption still gets caught.",
      },
      {
        title: "RAG without infrastructure lock-in",
        body: "Embeddings stored as plain REAL[], cosine similarity computed in-process, and the embedding provider (OpenAI / Gemini / Cohere) swappable at runtime — no pgvector, no vendor lock.",
      },
      {
        title: "Supervised autonomy",
        body: "A dependency-free MCP bridge that lets agents pause mid-run for a human decision, then resume — approval mediated without any third-party framework.",
      },
      {
        title: "Secret safety",
        body: "Platform tokens encrypted at rest, injected only into each agent's environment scope, and never logged.",
      },
    ],

    impact: [
      "Cut a manual [~X hr/day] content workflow to [~Y min] oversight per channel.",
      "Blocked [N] duplicate / near-duplicate posts in [timeframe].",
      "Maintained a [Z]% QC pass rate across [N] published assets.",
      "Ran [N] scheduled autonomous generations at a [failure rate] error rate.",
    ],

    stack: [
      "AI Agents",
      "LLM Orchestration",
      "Model Context Protocol (MCP)",
      "JSON-RPC",
      "RAG",
      "Embeddings",
      "Cosine Similarity",
      "Perceptual Hashing",
      "Electron",
      "Node.js",
      "node-pty",
      "xterm.js",
      "Python",
      "PostgreSQL",
      "SQLite",
      "OpenMontage",
      "ffmpeg",
      "Facebook Graph API",
      "AES-256-GCM",
    ],
  },

  "seo-agent": {
    name: "SEO Agent",
    category: "AI SEO Automation",
    role: "Product Owner",
    tagline:
      "An AI agent that audits websites and fixes SEO issues on its own, on WordPress through the iBOS SEO Agent plugin (v1.8.0) and on Next.js through the @ibos/seo-agent package.",
    oneLiner: "An AI SEO agent that audits 52 checks and fixes issues on its own.",
    meta: [
      { label: "Role", value: "Product owner, fix logic, prompts, testing, rollout" },
      { label: "Audit", value: "52 checks based on the HOTH SEO report" },
      { label: "Platforms", value: "WordPress plugin v1.8.0 · @ibos/seo-agent for Next.js" },
      { label: "Tested", value: "Live SaaS site: B- overall, A in On-Page" },
    ],

    problem:
      "Most websites lose search traffic for small, repeatable reasons. Titles are weak, headings are out of order, pages have thin content, images have no alt text, and schema is missing. Fixing all of it by hand takes hours per page, and most teams never get through it. The work is important but repetitive, which makes it a good fit for an agent.",

    solution:
      "SEO Agent is an AI agent that audits a website and fixes SEO issues on its own. It runs on WordPress through the iBOS SEO Agent plugin (version 1.8.0), and it works on Next.js sites through the @ibos/seo-agent package. The audit runs 52 checks based on the HOTH SEO report. Of these, 33 are measured fully, 7 are measured partly, and 3 run through an AI-visibility (GEO) audit. After the audit, the agent applies fixes. On some setups, every fix is sent as a proposal for a person to approve first.",

    whatItFixes: [
      {
        title: "On-page content and structure",
        items: [
          "Rewrites meta titles and descriptions.",
          "Fixes H2 to H6 headings and heading structure.",
          "Rewrites titles, descriptions, and body copy around a focus keyword.",
          "Expands thin content gradually, up to 30 percent more per run.",
        ],
      },
      {
        title: "Media, schema, and links",
        items: [
          "Writes image alt text for featured images and the media library.",
          "Adds WebPage schema to pages that have none.",
          "Adds internal links to the site's own pages and improves anchor text.",
        ],
      },
      {
        title: "GEO and AI search, off by default",
        items: [
          "Publishes llms.txt.",
          "Adds Organization schema.",
          "Adds answer and FAQ blocks for AI answers.",
        ],
      },
      {
        title: "Off-page agent and performance",
        items: [
          "Handles backlink outreach.",
          "Tracks backlinks through Ahrefs and Google Search Console.",
          "Runs PageSpeed checks through the Google PageSpeed API.",
        ],
      },
    ],

    safety: [
      "Skips page-builder pages for content, heading, and link changes, so layouts do not break.",
      "On some setups, every fix is a proposal that a person approves before it goes live.",
      "Speed and mobile usability are measured, not fixed, by the agent.",
    ],

    results: [
      "Tested on a live SaaS site: B- overall audit grade and A in On-Page.",
      "[ADD METRIC] pages optimized.",
      "[ADD METRIC] hours saved per site.",
      "[ADD METRIC] ranking or traffic changes.",
    ],

    learned: [
      "Shipping an SEO agent means trusting it with live pages, so control matters as much as ability. Small, reviewable fixes were safer than large rewrites, and proposal mode let cautious sites adopt the agent without risk.",
      "Separating what the agent measures from what it can actually fix kept expectations honest. The agent measures site speed and mobile usability through PageSpeed but does not fix them, and stating that clearly is part of the product.",
    ],

    stack: [
      "AI Agents",
      "LLM Prompts",
      "WordPress Plugin",
      "Next.js",
      "Technical SEO",
      "GEO / AI Search",
      "Schema Markup",
      "Internal Linking",
      "Backlink Outreach",
      "Ahrefs",
      "Google Search Console",
      "Google PageSpeed API",
    ],
  },

  "proactive-chat": {
    name: "ChannelSync Proactive Chat",
    category: "Applied ML · ChannelSync",
    role: "Product Owner",
    tagline:
      "A machine-learning feature inside ChannelSync website chat that reads live visitor behavior, scores intent, and lets an AI agent start the conversation with the right message at the right moment.",
    oneLiner: "Visitor behavior in, an interest score out, the right proactive message and a measured outcome.",
    links: [
      { label: "ML notebook", href: "https://colab.research.google.com/drive/1xJqvXcjufxQqeLAEdue3W2kKGHOYxvv6?usp=sharing" },
    ],
    meta: [
      { label: "Role", value: "Product owner — requirements, data, first models, rollout" },
      { label: "Product", value: "ChannelSync website chat · AKIJ iBOS" },
      { label: "Signals", value: "16 behavior event types · 29 features per visit" },
      { label: "Result", value: "Base test AUC 0.858 · Travilo 0.887 · 10% control group" },
    ],

    heroFigure: {
      src: "/work/proactive-chat-flow.png",
      alt: "Flow diagram of ML-based proactive chat: live path every 5 seconds from visitor and widget tracker through signal API, live features, interest score, behavior check, message choice, and AI agent send; learning path through hourly snapshot, labels, daily training, developer approval, and outcomes feeding back.",
      width: 3200,
      height: 1800,
      caption:
        "Live path scores each visit every 5 seconds. The learning path trains daily, requires developer approval, and feeds 7-day outcomes back into message choice.",
    },

    problemTitle: "Most website visitors leave without saying anything.",
    problem:
      "A fixed popup after 30 seconds annoys casual readers and still misses the buyer who is stuck on the pricing page. ChannelSync needed to start a chat only when a visitor's live behavior shows real intent, and to say something useful about what they are doing. The feature runs alongside a rules mode — where the website owner defines triggers and writes the message — with an agent mode where the ML score and behavior analysis pick the moment and message type and the site's AI agent writes the message.",

    myRole:
      "Product owner for the feature at AKIJ iBOS: wrote the requirements, approved each spec before build, prepared the training data, ran and tested the first models on real visits, and decided which models went live. Engineering built step by step against the specs; a teammate built the owner-defined rule engine that the ML path plugs into.",

    solution:
      "A tracker in the chat widget sends 16 behavior event types every 5 seconds. The signal pipeline validates events, keeps identity fields out of event rows, and maintains 29 point-in-time visit features. A logistic regression model scores interest from 0 to 100 with plain reasons every batch; a website uses its own approved model, else the base model, else rules. Guards and behavior analysis select from 8 proactive message types, and Thompson sampling learns which type converts best per website. An hourly job snapshots visits, labels conversions, and rebuilds converted visits from events before the conversion to remove leakage. Daily training proposes website models, and a developer approves or ignores each one before it goes live.",

    highlightsTitle: "A simple model, a strict training pipeline, and a human gate.",
    highlights: [
      {
        title: "Live interest score with plain reasons",
        body: "Logistic regression scores 29 features across who the visitor is, traffic source, engagement, friction, intent, and context. It is fast enough to score every 5-second batch, explainable to website owners, and returns reasons like 'From a paid ad' or 'Came back after a while'.",
      },
      {
        title: "Point-in-time training records",
        body: "The same pure-function pipeline that feeds live scoring builds training data: validate events, protect identity, filter bounces and likely bots, snapshot quiet visits hourly, label conversions, and cut converted visits at the conversion moment so the model only sees what was known beforehand.",
      },
      {
        title: "Learn per website, ship with approval",
        body: "A cross-website base model is trained first, then each website can earn its own model once it has enough real visits and conversions. A website model only replaces the rule score with a test AUC of at least 0.70, and no model goes live without a developer approving it in the Visitor Models page.",
      },
      {
        title: "Message choice learns from outcomes",
        body: "Guards decide whether a proactive message is allowed, behavior analysis narrows the message types, and Thompson sampling picks among 8 types using each website's last 90 days of conversion records. The AI agent writes the message with page knowledge, and 10% of eligible visitors are held out as a no-message control group.",
      },
    ],

    pipeline: ["Live signals", "Interest score", "Guards + behavior", "Message choice", "AI agent sends", "7-day outcomes"],

    hardProblems: [
      {
        title: "Point in time beats more features",
        body: "Rebuilding each converted visit as it stood before the conversion mattered more than adding more signals. Without that cut, the model learns from events that only happened because the visitor already converted.",
      },
      {
        title: "Split by time, not at random",
        body: "The newest 20% of visits, ordered by time, are held out as the test set. A random split would let the model see the future and overstate how well it will score next week.",
      },
      {
        title: "Keep a person in the loop",
        body: "The AKIJ iBOS website model reached 0.817 AUC while the base model scored 0.882 on the same visits, so the website model was ignored and the base model stayed in use. An automatic rollout would have made that site's scores worse.",
      },
      {
        title: "Always keep a control group",
        body: "10% of eligible visitors receive no message, and held-out or capped moments are still logged. Without that comparison, a rise in leads could not be credited to proactive chat.",
      },
    ],

    results: [
      "Base model test AUC: 0.858 on real visit data.",
      "Travilo website model: 0.887 test AUC vs 0.833 for the base model on the same visits — approved.",
      "AKIJ iBOS website model: 0.817 vs 0.882 base — ignored; base model kept scoring the site.",
      "29 features per visit from 16 behavior event types; 8 proactive message types; 10% no-message control group; 300 messages/day default cap.",
    ],

    learned: [
      "A logistic regression with clear reasons was easier to trust, debug, and explain to website owners than a black-box model, and it scores every live batch cheaply. The gains came from the data pipeline and evaluation discipline — point-in-time snapshots, a time-based split, and a developer approval gate — more than from model complexity.",
    ],

    ctaNote:
      "I can walk through the live scoring path, the point-in-time training pipeline, or the approval and measurement design. The fastest way to reach me is email.",

    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "arq",
      "NumPy",
      "Logistic Regression",
      "Jupyter Notebook",
      "Next.js",
      "React",
      "TypeScript",
      "LLM Agents",
      "Thompson Sampling",
      "Feature Engineering",
      "A/B Testing",
    ],
  },

  "linkedin-post-generator": {
    name: "LinkedIn Post Generator",
    category: "Multi-Agent AI",
    role: "Solo Project",
    tagline:
      "A multi-agent writing system that classifies a topic, routes it to a specialist writer agent, and returns a polished LinkedIn post in English, Bengali, or Spanish.",
    oneLiner: "A router agent and specialist writers turn any topic into a ready-to-post LinkedIn post.",
    meta: [
      { label: "Role", value: "Solo — agent design, prompts, pipeline, UI" },
      { label: "Stack", value: "LangChain LCEL · Groq LLaMA 3.3 · Streamlit" },
      { label: "Agents", value: "Router + Tech Writer + General Writer" },
      { label: "Languages", value: "English · Bengali · Spanish" },
    ],

    problemTitle: "One generic prompt writes one generic post.",
    problem:
      "A single LLM prompt tends to produce the same tone regardless of topic: a technical deep-dive on vector databases reads like a career-reflection post, and technical writers do not get the prompt guidance they need. For consistent LinkedIn content, the system needed to understand what kind of topic it was given and apply the right voice, structure, and audience assumptions before writing anything.",

    myRole:
      "Solo project. Designed the agent split, wrote the router and writer prompts, built the LangChain LCEL chains, added the emoji and hashtag enrichment layer, and built the Streamlit interface.",

    solution:
      "The app runs a linear multi-agent pipeline. The user enters a topic and selects a language. A router agent — a LangChain LCEL chain of ChatPromptTemplate, Groq-hosted LLaMA 3.3, and StrOutputParser — reads the topic and returns a single label, Tech or General. Python conditionally dispatches to one of two specialized writer agents: a tech writer tuned for AI, software, and data audiences, or a general writer tuned for leadership, career, and business storytelling. Both are prompted to produce 2–4 concise paragraphs in a professional tone ending with a question or call to action. An enhancement layer then adds relevant emojis and auto-generated hashtags before displaying the finished post in Streamlit.",

    highlightsTitle: "A small agent team with one clear handoff each.",
    highlights: [
      {
        title: "Prompt-based router agent",
        body: "Instead of keyword matching, the router uses an LLM prompt that must answer with a single word — Tech or General. That handles ambiguous topics cleanly: 'remote work culture in tech companies' is routed to General because it is about culture, even though the word 'tech' appears in the input.",
      },
      {
        title: "Specialized writer agents",
        body: "The Tech Writer is prompted as a technology content specialist for a technical-but-professional audience, emphasizing practical value and real-world impact. The General Writer is prompted for a professional lifestyle and career voice, emphasizing relatable storytelling and engagement.",
      },
      {
        title: "LangChain LCEL chains",
        body: "Each agent is a simple Runnable pipeline — prompt template, LLaMA 3.3 on Groq, and a string output parser. The router and both writers share the same composable structure, so prompts can be changed independently of the routing logic.",
      },
      {
        title: "Post enhancement layer",
        body: "After the writer returns the draft, a utility layer injects relevant emojis and appends auto-generated hashtags, so every post lands in a ready-to-publish format without asking the writer prompt to handle formatting and prose at the same time.",
      },
      {
        title: "English, Bengali, and Spanish output",
        body: "Language is passed into the writer prompts as a first-class input, letting the same routing and writing pipeline generate posts in three languages without separate chains per language.",
      },
      {
        title: "Streamlit interface",
        body: "A minimal Streamlit UI takes the topic in a text field, lets the user pick a language in the sidebar, and renders the generated post in a copy-ready panel — keeping the demo focused on the agent behavior rather than frontend plumbing.",
      },
    ],

    pipeline: ["Topic + language", "Router agent", "Tech / General writer", "Enhancement", "Ready-to-post"],

    architecture: {
      title: "One router, two writers, one enhancement layer.",
      pipelineNote:
        "Every request follows the same path: classify the topic, invoke the matching writer chain, then enrich the draft with emojis and hashtags before rendering it in Streamlit.",
      diagram: `User input      →  topic (free text) + language (English / Bengali / Spanish)
Router agent    →  prompt | LLaMA 3.3 via Groq | StrOutputParser
                    returns "Tech" or "General"
Conditional     →  Tech    → Tech Writer Agent    (AI, software, data topics)
                    General → General Writer Agent (leadership, career, business)
Writer agents   →  2–4 concise paragraphs · professional tone · ends with CTA/question
Enhancement     →  emoji injection + auto-generated hashtags
Output          →  Streamlit result panel · ready to copy and publish`,
    },

    hardProblems: [
      {
        title: "Routing ambiguous topics reliably",
        body: "Topics often mix domains. Using the LLM itself as a one-word classifier is more robust than keyword rules or embeddings for this small two-way split, and pinning the output to a single word makes the result trivial to parse and branch on.",
      },
      {
        title: "Separating voice from structure",
        body: "The writer prompts carry domain voice and LinkedIn post structure, while the enhancement layer handles emojis and hashtags. Keeping these concerns apart made both easier to tune without breaking the other.",
      },
      {
        title: "Consistent multilingual output",
        body: "Passing language into the writer prompt keeps one chain per specialist instead of a matrix of chains per domain and language, while still producing posts in English, Bengali, and Spanish.",
      },
      {
        title: "Fast iteration with a hosted LLM",
        body: "Groq's low-latency LLaMA 3.3 inference keeps the Streamlit loop close to instant, which matters when testing prompt changes across topic types and languages.",
      },
    ],

    learned: [
      "A prompt-based router costs one extra LLM call but earns it back in clarity: the classification is explicit, inspectable, and easy to swap for a more granular set of specialists later.",
      "Splitting writing into a specialist prompt plus a formatting pass produced cleaner posts than one prompt trying to handle voice, structure, language, emojis, and hashtags all at once.",
      "The obvious next steps are a tone selector, post-length control, saved generation history, and a rating signal to refine prompts — plus a direct LinkedIn publishing integration if the app moves beyond a portfolio demo.",
    ],

    ctaNote:
      "I can walk through the routing design, the writer prompts, or how to extend the system with more specialist agents. The fastest way to reach me is email.",

    stack: [
      "Python",
      "LangChain",
      "LCEL",
      "Groq",
      "LLaMA 3.3",
      "Streamlit",
      "Prompt Engineering",
      "Multi-Agent Systems",
      "python-dotenv",
    ],
  },

  fishmate: {
    name: "FishMate",
    category: "Fish & Shrimp Disease Detection",
    role: "Final Year Project",
    tagline:
      "A final year project that turns a phone photo of a fish or shrimp into a disease diagnosis and treatment guidance — MobileNetV3-Large trained in PyTorch, exported to ONNX, served through FastAPI, and delivered in a bilingual React Native app.",
    oneLiner: "A phone photo becomes a diagnosis: 11 fish and shrimp diseases at 98.48% test accuracy.",
    links: [
      { label: "Mobile app & backend repo", href: "https://github.com/mdsakib-dr/fishmate_diseases_detection" },
      { label: "Colab training notebook", href: "https://colab.research.google.com/drive/1KZMngnrRTd1sWjXAwtZKo9P-SbE80d_5" },
    ],
    meta: [
      { label: "Role", value: "Final year project — model, backend, mobile app" },
      { label: "Dataset", value: "5,887 images · 11 classes (4,118 train / 1,175 val / 594 test)" },
      { label: "Model", value: "MobileNetV3-Large transfer learning · 3.6M params" },
      { label: "Result", value: "98.48% test accuracy with TTA (+7.41 pp over frozen head)" },
    ],

    problemTitle: "Fish diseases cost farmers time and stock. A lab diagnosis is too far away.",
    problem:
      "Fish and shrimp farmers often spot disease only after stock is already dying, and expert veterinary diagnosis is slow or unavailable locally. The diseases are visually similar in their early stages, yet the fix depends on which one it is — bacterial, fungal, parasitic, viral, or a shrimp co-infection. A farmer needs an immediate answer from a phone photo: what it is, how confident the model is, and what to do next. The project set out to build that full path — dataset, model, deployment, and mobile experience — rather than stopping at a notebook accuracy score.",
    myRole:
      "Final year project covering the complete pipeline: building the PyTorch data pipeline and training loop, iterating on the model from v1 to v3, exporting deployment artifacts, implementing the FastAPI inference and feedback backend, and building the React Native mobile app with bilingual English/Bangla support.",

    solution:
      "The system uses the Saon110/bd-fish-disease-dataset from Hugging Face: 4,118 training images, 1,175 validation images, and 594 held-out test images across 11 classes — seven fish classes (six diseases plus healthy) and four shrimp classes (Black Gill, healthy, White Spot Syndrome Virus, and WSSV + Black Gill). A pretrained MobileNetV3-Large backbone feeds a new two-layer classifier head built with BatchNorm, Hardswish, and dropout. Training runs in two phases: first the frozen backbone trains the head, then all 3.6M parameters are fine-tuned with a lower learning rate for the backbone and a higher one for the head. The trained model is exported to ONNX for the FastAPI backend (ONNX Runtime), plus TorchScript and INT8 dynamic quantization artifacts for mobile. The Expo app handles camera/gallery capture, uploads the image to the backend, and shows the diagnosis, confidence, top-3 alternatives, treatment steps, and a feedback form that stores corrected examples in SQLite for future retraining.",

    highlightsTitle: "From a 5,887-image dataset to a diagnosis on a phone.",
    highlights: [
      {
        title: "Data pipeline and augmentation",
        body: "A custom PyTorch Dataset converts images to RGB, resizes to 256 and random-crops to 224, then applies horizontal/vertical flips, color jitter, rotation, random grayscale, and random erasing. Validation and test use a deterministic 224×224 resize with ImageNet mean/std normalization so evaluation matches serving.",
      },
      {
        title: "Two-phase transfer learning",
        body: "Phase 1 freezes the MobileNetV3-Large backbone (2.97M frozen parameters) and trains a 627,723-parameter head for up to 20 epochs, reaching 92.85% validation accuracy. Phase 2 unfreezes all 3,599,675 parameters and fine-tunes with differential learning rates — 3e-5 for the backbone and 8× that for the classifier — reaching 98.55% validation accuracy.",
      },
      {
        title: "Iteration driven by diagnostics",
        body: "The v3 notebook documents nine concrete fixes across v1→v3: correcting MixUp accuracy to blend both label contributions, stabilizing OneCycleLR, extending head training, adding 1.5× class weights for the three visually similar bacterial fish classes, reducing label smoothing to 0.05, stopping MixUp after epoch 12, and adding test-time augmentation.",
      },
      {
        title: "Test-time augmentation",
        body: "At inference, the model averages softmax probabilities from the original image and its horizontal flip. This added +0.34 percentage points on the test set with zero retraining — moving test accuracy from 98.15% to 98.48%.",
      },
      {
        title: "Deployable model artifacts",
        body: "The notebook exports the full checkpoint (14.6 MB), TorchScript for PyTorch Mobile, ONNX for ONNX Runtime across Android/iOS/web, and an INT8 dynamically quantized model (12.7 MB) that scored 96.88% on a test batch.",
      },
      {
        title: "FastAPI inference service",
        body: "The backend loads the ONNX model at startup, validates JPEG/PNG/WebP uploads, applies the exact 224×224 / ImageNet normalization used in training, runs softmax inference, maps the top class to treatment guidance, and caches the last 10 unique images by MD5 hash in an LRU cache.",
      },
      {
        title: "Bilingual mobile app + feedback loop",
        body: "React Native (Expo) app with three screens — Home, Preview, Result — supporting English and Bangla with persisted language choice. Result shows a severity banner, animated confidence bar, top-3 alternatives, treatment plan, and thumbs-up/down feedback with an optional comment; the backend stores the image and verdict in SQLite with per-class accuracy stats for future retraining.",
      },
    ],

    pipeline: ["Photo", "Preprocess", "MobileNetV3", "ONNX Runtime", "Diagnosis + treatment", "Feedback"],

    architecture: {
      title: "Model to phone: training pipeline and serving path.",
      pipelineNote:
        "Training happens offline in Colab and produces ONNX/TorchScript artifacts. At runtime the Expo app talks to FastAPI, which normalizes the image exactly like the eval pipeline, runs ONNX Runtime inference, and returns diagnosis plus treatment. Feedback flows back into SQLite with the original image.",
      diagram: `Dataset          →  Hugging Face · Saon110/bd-fish-disease-dataset
                    train 4,118  ·  valid 1,175  ·  test 594  ·  11 classes
Training (Colab) →  MobileNetV3-Large (ImageNet) + 2-layer BN/Hardswish head
                    Phase 1: frozen backbone, 20 epochs → 92.85% val
                    Phase 2: full fine-tune, 25 epochs, MixUp ≤12 → 98.55% val
Evaluation       →  594-image test set: 98.15% standard · 98.48% with TTA
Export           →  ONNX (opset 17/18) · TorchScript · INT8 dynamic quant · .pth
Backend          →  FastAPI + ONNX Runtime → /predict · /feedback · /feedback/stats
                    224×224 RGB → ImageNet norm → NCHW → softmax → top class
                    SQLite feedback table · MD5-keyed LRU prediction cache (10)
Mobile (Expo)    →  Home → Preview → Result
                    EN/Bangla i18n · camera/gallery · severity · top-3
                    treatment guidance · thumbs feedback → API`,
    },

    hardProblems: [
      {
        title: "A metric bug that hid the real training signal",
        body: "Training accuracy looked stuck at 55–65% while validation was 92–98%. MixUp blends two images with weight λ, but accuracy was only compared against the first label. Fixing it to λ × correct_a + (1−λ) × correct_b made the curves honest and let later tuning decisions use real signal.",
      },
      {
        title: "Visually similar bacterial fish classes",
        body: "The three bacterial fish diseases had the lowest F1 scores. Adding 1.5× loss weight for those classes, lowering label smoothing from 0.1 to 0.05, and correcting MixUp accuracy pushed them up to F1 0.95–0.97 on the test set.",
      },
      {
        title: "Unstable fine-tuning convergence",
        body: "Aggressive OneCycleLR warmup caused loss oscillation, and keeping MixUp on through late epochs prevented clean convergence. The fix was a gentler schedule (pct_start 0.15, lower max_lr, div_factor 10) and disabling MixUp after epoch 12 so the final epochs train on clean images.",
      },
      {
        title: "Training-serving preprocessing parity",
        body: "The backend had to reproduce the evaluation transform exactly — RGB, bilinear resize to 224×224, ImageNet mean/std, NCHW tensor. Preprocessing lives in one backend utility so the mobile path and the notebook path cannot drift apart.",
      },
      {
        title: "Collecting useful field corrections",
        body: "A thumbs-up/down is not enough if the photo disappears. The feedback endpoint stores the raw image bytes alongside predicted class, confidence, verdict, and comment, and exposes per-class accuracy stats so the model can later be retrained on real field examples.",
      },
    ],

    results: [
      "Head-only (frozen backbone): 91.08% test accuracy.",
      "Fine-tuned end-to-end: 98.15% test accuracy.",
      "Fine-tuned + horizontal-flip TTA: 98.48% test accuracy (+0.34 pp from TTA, +7.41 pp over head-only).",
      "Macro F1 0.9749 and weighted F1 0.9848 across 11 classes on 594 held-out images.",
      "Per-class F1 ranges from 0.9474 (Fish Fungal Saprolegniasis) to 1.000 (Shrimp WSSV and WSSV + Black Gill).",
      "INT8 dynamic quantization scored 96.88% on a test batch with a 12.7 MB artifact vs 14.6 MB full checkpoint.",
    ],

    figures: [
      {
        src: "/work/fishmate-accuracy.png",
        alt: "Bar chart showing test accuracy rising from 91.08 percent for the frozen head model to 98.15 percent fine-tuned and 98.48 percent with TTA.",
        width: 790,
        height: 490,
        caption:
          "Test accuracy on 594 held-out images: frozen-head 91.08%, fine-tuned 98.15%, fine-tuned + TTA 98.48%.",
      },
      {
        src: "/work/fishmate-confusion.png",
        alt: "Confusion matrix for the fine-tuned TTA model across 11 fish and shrimp classes, with nearly all predictions on the diagonal and a few fish disease confusions.",
        width: 1061,
        height: 1089,
        caption:
          "Confusion matrix for the fine-tuned + TTA model. Shrimp classes are near-perfect; the remaining errors sit among visually similar bacterial, fungal, and parasitic fish diseases.",
      },
    ],

    learned: [
      "Most of the gain came from fixing measurement and training stability, not from changing architecture. Correcting the MixUp accuracy bug, weighting weak classes, and stabilizing the LR schedule moved test accuracy from 91.08% to 98.48% on the same MobileNetV3 backbone.",
      "A good offline score is only half the product. The other half is preprocessing parity between notebook and server, a small deployable artifact, honest confidence display with top-3 alternatives, and a UI a local farmer can actually use — which is why English/Bangla support and plain treatment steps were part of the build.",
      "The project ships with a clear disclaimer: it is an MVP and testing tool, not a replacement for professional aquatic veterinary diagnosis. The next step is validating on real field photos and using the collected feedback images to retrain and close the loop.",
    ],

    ctaNote:
      "I can walk through the training fixes, the ONNX export pipeline, or the mobile-to-FastAPI flow in detail. The fastest way to reach me is email.",

    stack: [
      "Python",
      "PyTorch",
      "Torchvision",
      "MobileNetV3",
      "Transfer Learning",
      "Test-Time Augmentation",
      "ONNX",
      "ONNX Runtime",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "React Native",
      "Expo",
      "Hugging Face",
      "Computer Vision",
    ],
  },

  "solar-power-forecast": {
    name: "Hourly Solar Power Forecasting",
    category: "Time-Series Forecasting",
    role: "Solo Project",
    tagline:
      "An end-to-end time-series pipeline that forecasts hourly solar generation with a seasonal ARIMA model, cutting RMSE by 69% compared with a non-seasonal ARIMA baseline.",
    oneLiner: "SARIMA captures the 24-hour solar cycle and cuts forecast error by 69%.",
    meta: [
      { label: "Role", value: "Solo — data prep, EDA, modeling, evaluation" },
      { label: "Data", value: "4,745 raw records → 8,755 hourly samples · Active Power (MW)" },
      { label: "Models", value: "ARIMA(1,0,1) baseline vs SARIMA(1,0,1)×(1,1,1,24)" },
      { label: "Result", value: "RMSE 0.62 MW vs 2.02 MW — 69% lower error" },
    ],

    problemTitle: "Solar output cycles every 24 hours. A non-seasonal model can't see it.",
    problem:
      "Solar generation is intermittent: output peaks around noon and drops to zero at night, with weather adding noise on top. The raw feed was sparse and irregular, so before any model could learn from it the series had to be put on a strict hourly grid. A standard ARIMA model can only extrapolate recent momentum; it has no concept of the day/night cycle, so it misses the exact peaks grid planning depends on.",
    myRole:
      "Solo project. Data cleaning and resampling, exploratory analysis, stationarity and autocorrelation testing, model configuration and training, accuracy evaluation, and the visual comparison were all done end-to-end in Python.",

    solution:
      "The pipeline resamples the raw records to hourly means and forward-fills gaps to keep time-series continuity. An Augmented Dickey-Fuller test shows the series is stationary at level (statistic −11.03, p ≈ 5.8e-20), so the non-seasonal order uses d = 0. ACF/PACF plots and the daily shape of the data point to an explicit 24-hour seasonal period. The last 5 days (120 hours) are held out, and two models are trained on the remaining 8,635 hourly samples: ARIMA(1,0,1) as the baseline, and SARIMA/SARIMAX(1,0,1)×(1,1,1,24) to model the daily cycle. Both forecast the full 120-hour holdout and are scored with RMSE and MAE.",

    highlightsTitle: "From irregular records to a seasonal forecast.",
    highlights: [
      {
        title: "Hourly resampling and gap filling",
        body: "Raw records were loaded, indexed by timestamp, resampled to strict hourly bins with mean aggregation, and forward-filled so the series has no breaks. That turned 4,745 raw records into 8,755 continuous hourly observations of Active Power in MW.",
      },
      {
        title: "Stationarity and autocorrelation analysis",
        body: "The ADF test rejects the unit-root null hypothesis (statistic −11.03, p ≈ 5.8e-20), confirming the series is stationary at level. ACF and PACF plots at up to 30 lags, plus the repeating daily peaks, motivated seasonal differencing at s = 24 rather than trend differencing.",
      },
      {
        title: "Seasonal model configuration",
        body: "SARIMAX is configured with order (1,0,1) for short-term autoregressive and moving-average structure and seasonal order (1,1,1,24) for the 24-hour cycle — letting the model learn that noon today looks like noon yesterday.",
      },
      {
        title: "Controlled baseline comparison",
        body: "The same train/test split and the same 120-hour direct forecast horizon are used for both ARIMA(1,0,1) and SARIMA. Holding everything else constant isolates the value of the seasonal terms.",
      },
      {
        title: "Error metrics on a 5-day holdout",
        body: "Both models are scored with RMSE and MAE against actual generation. SARIMA reaches RMSE 0.6235 MW and MAE 0.3606 MW, while the ARIMA baseline gets RMSE 2.0158 MW and MAE 1.2391 MW.",
      },
      {
        title: "Forecast visualization",
        body: "A final comparison plot overlays actual generation, the SARIMA forecast, and the ARIMA forecast across the 5-day holdout, making the difference visible: SARIMA tracks each daily peak while ARIMA stays nearly flat.",
      },
    ],

    pipeline: ["Ingest", "Resample + fill", "Diagnose", "Split", "Train ARIMA vs SARIMA", "Evaluate"],

    architecture: {
      title: "One pipeline from raw records to a held-out forecast.",
      pipelineNote:
        "Every stage is sequential and reproducible in the notebook: clean and regularize the series, diagnose it, split by time, train both models on the same window, then score and plot the 120-hour forecast.",
      diagram: `Raw feed        →  solar_power.csv (read as Excel) · 4,745 records
                    →  index by Date & Time · select Active Power (MW)
Preprocessing   →  resample('h').mean() → forward-fill gaps · 8,755 hourly samples
Diagnostics     →  ADF test (stat −11.03, p ≈ 5.8e-20) · ACF/PACF at 30 lags
Split           →  train 8,635 hours  ·  test 120 hours (last 5 days)
Models          →  ARIMA(1,0,1) baseline
                   SARIMA(1,0,1)×(1,1,1,24) seasonal (Statsmodels SARIMAX)
Evaluation      →  direct 120-step forecast → RMSE · MAE → comparison plot`,
    },

    hardProblems: [
      {
        title: "Building a clean hourly series from sparse records",
        body: "The raw timestamps were irregular, so resampling to hourly bins plus forward fill was needed before any model could be fit. That regularized the series without dropping the deep-night zeros or the midday peaks.",
      },
      {
        title: "Stationary level, seasonal shape",
        body: "The ADF result said the series was already stationary, which could have led to skipping differencing entirely. But stationarity does not remove the 24-hour cycle — the model still needed seasonal differencing and a seasonal AR/MA term at s = 24.",
      },
      {
        title: "Forecasting five days ahead without leakage",
        body: "The task was a true 120-step direct forecast from the end of the training window, not one-step-ahead evaluation. The 24-hour seasonal order makes the model heavier to fit, but it produces a realistic multi-day forecast.",
      },
      {
        title: "Isolating the value of seasonality",
        body: "Running a matched ARIMA baseline on the same split makes the comparison honest: the gap between the two models is attributable to seasonality, not to different data preparation or evaluation setups.",
      },
    ],

    results: [
      "SARIMA(1,0,1)×(1,1,1,24): RMSE 0.6235 MW, MAE 0.3606 MW on the 120-hour holdout.",
      "ARIMA(1,0,1) baseline: RMSE 2.0158 MW, MAE 1.2391 MW — it missed the daily peaks and stayed nearly flat.",
      "69.07% lower RMSE and 70.9% lower MAE than the baseline.",
      "ADF test on Active Power: statistic −11.03, p ≈ 5.8e-20 — stationary at level, so d = 0.",
    ],

    figure: {
      src: "/work/solar-forecast.png",
      alt: "Line chart comparing actual solar generation with ARIMA and SARIMA forecasts over a five-day holdout; SARIMA follows the daily peaks while ARIMA stays flat near zero.",
      width: 1220,
      height: 547,
      caption:
        "5-day holdout (27–31 Dec 2023): actual Active Power vs ARIMA(1,0,1) and SARIMA(1,0,1)×(1,1,1,24). SARIMA tracks the 24-hour peaks; the baseline misses them.",
    },

    learned: [
      "Stationarity tests answer only part of the modeling question. The ADF test correctly ruled out a unit root, but the forecast quality came from modeling the seasonal structure it says nothing about.",
      "A model without seasonality is not a neutral baseline on solar data — it fails at exactly the hours that matter, predicting a flat line through the middle of every day.",
      "The next improvements are clear: add exogenous weather drivers such as solar radiation, temperature, and humidity, evaluate with rolling-origin backtests, add prediction intervals, and compare against gradient boosting or sequence models on the same split.",
    ],

    ctaNote:
      "I can walk through the resampling and stationarity checks, the seasonal model configuration, or the error analysis in detail. The fastest way to reach me is email.",

    stack: [
      "Python",
      "Statsmodels",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "ARIMA",
      "SARIMA",
      "Time-Series Forecasting",
      "ADF Test",
      "Jupyter Notebook",
    ],
  },
};

export const skills = [
  {
    group: "AI / LLM",
    items: ["Anthropic Claude", "Claude Code", "OpenAI Codex", "OpenCode", "LLM orchestration", "Autonomous agents", "Agentic systems", "Tool use", "Function calling", "RAG", "Embeddings", "Vector similarity", "Cosine similarity", "Semantic search", "Prompt engineering", "Context injection", "Hallucination reduction"],
  },
  {
    group: "AI Agents & MCP",
    items: ["Model Context Protocol (MCP)", "JSON-RPC", "Custom MCP servers", "Multi-step agents", "Tool-calling", "Supervised autonomy", "Human-in-the-loop", "Scheduling/cron", "Time-series analytics", "Perceptual hashing (pHash)", "SHA-256"],
  },
  {
    group: "Backend & APIs",
    items: ["Python", "FastAPI", "SQLAlchemy (async)", "REST APIs", "Graph / Ads APIs", "Webhooks", "JWT auth", "WebSockets"],
  },
  {
    group: "Automation",
    items: ["n8n", "Webhook pipelines", "Retry / fallback", "Error handling", "CRM integration", "Audit logging"],
  },
  {
    group: "Data & DevOps",
    items: ["PostgreSQL + pgvector", "Playwright", "Pandas", "Docker", "docker-compose", "Git / GitHub"],
  },
  {
    group: "Frontend",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"],
  },
];

export const experience = [
  {
    company: "AKIJ iBOS",
    location: "Dhaka, Bangladesh",
    positions: [
      {
        role: "Associate Developer",
        period: "Aug 2026 — Present",
        points: [
          "Contributed backend/automation and frontend to ChannelSync — a unified omnichannel (voice + message) customer-support product: speech-to-speech, MCP-native, BYOK across OpenAI, Claude, and other LLMs.",
          "Built AI automation on n8n for real business processes across marketing and other teams — automating lead handling, reporting, and publishing end-to-end, replacing hours of manual work with self-running pipelines.",
          "Integrated LLM outputs with live business tools (CRM, Google Sheets, Gmail) via REST/Graph APIs, with error logging, output validation, retry/fallback, and reusable integration components.",
        ],
      },
      {
        role: "AI & Automation Engineer (Intern)",
        period: "May 2026 — Jul 2026",
        points: [
          "Joined as an intern, then promoted to Associate Developer on 1 August 2026 after working on ChannelSync and n8n automation projects across marketing and other teams.",
        ],
      },
    ],
  },
];

export const education = {
  school: "ZNRF University of Management Sciences, Dhaka",
  degree: "B.Eng. in Computer Science & Engineering",
  period: "Jul 2022 — Jul 2026",
  notes: ["Top 5% of batch", "ZNRF Trust Scholarship recipient"],
};

export const activities = [
  {
    group: "Leadership & Clubs",
    items: [
      "Ex-General Secretary — ZUMS Student Forum (2025)",
      "Ex-Office Secretary — ZUMS Biz-Tech Club",
      "Ex-Secretary — ZUMS English Club",
      "Executive Member — BASIS Student Forum ZUMS Chapter",
    ],
  },
  {
    group: "Competitions & Programs",
    items: [
      "Selected Participant — ICPC Dhaka Regional Onsite Contest 2023 (Rank 147)",
      "Participant — Imagin Ventures Youth Challenge 2024–25",
      "Selected — UIHP Innovation Hub Program",
      "Participant — NASA Space Apps Challenge (2023 & 2024)",
      "Participant — AI & Machine Learning Bootcamp, EATL Innovation Hub 2025",
      "Participant — National Conference on Intellectual Property & Commercialization (ICIPC) 2024",
    ],
  },
];

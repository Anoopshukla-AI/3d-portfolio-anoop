import { PortfolioData } from '../types/portfolio.types';

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Anoop Shukla", title: "AI Automation Engineer",
    tagline: "Python · LangChain · LangGraph · n8n · RAG",
    location: "Gurugram, Haryana, India", locationShort: "Gurugram · Delhi NCR · Remote",
    email: "an.oops@hotmail.com", github: "https://github.com/Anoopshukla-AI",
    linkedin: "https://www.linkedin.com/in/an-oops",
    podcast: "https://open.spotify.com/show/4IuI2l3d2k9mS8VJ2aE9K7",
    availability: "Immediate availability · Delhi NCR / Remote", yearsAI: "2", yearsTotal: "9+"
  },
  heroContent: {
    headline: "AI Automation Engineer for hiring teams: agents, RAG and workflow automation.",
    subheadline: "9+ years in IT, 2 years building AI automation. Based in Gurugram, open to Delhi NCR and remote roles, available immediately.",
    badgeLeft: "2 yrs AI automation", badgeRight: "9+ yrs IT",
    ctaPrimary: { label: "Contact Me", href: "#contact" },
    ctaSecondary: { label: "View Case Studies", href: "#projects" },
    ctaTertiary: { label: "GitHub", href: "https://github.com/Anoopshukla-AI", external: true },
    scrollCueLabel: "scroll to explore",
    hireLine: "For hiring managers: start with the case studies below — problem, architecture, failure mode and result — then open the repo and live demo on each card. Only defined metric: 25/25 eval cases (15 + 10 across two customer configurations)."
  },
  about: {
    paragraphs: [
      "I am an AI Automation Engineer at Team Computers (Sep 2017–present), based in Gurugram. Before that I worked at TeamLease (May 2016–Sep 2017).",
      "My background is 9+ years in IT with the last 2 years focused on AI automation: LangGraph agents, RAG pipelines and n8n workflows, with evaluation and human-in-the-loop review where an agent should escalate instead of answer."
    ],
    stats: [
      { value: "9+", label: "Years in IT" }, { value: "2", label: "Years in AI automation" },
      { value: "25/25", label: "Eval cases passed (15 + 10, two customer configurations)" }
    ],
    certifications: []
  },
  services: [
    { id: "agents", title: "AI Agent Workflows", tagline: "LangGraph agents with tools, guardrails and human review.", description: "Agent workflows for IT and operations tasks, designed to escalate low-confidence or sensitive cases instead of guessing.", icon: "🤖" },
    { id: "rag", title: "RAG Knowledge Bots", tagline: "Answers grounded in your documents.", description: "Document ingestion, embeddings and retrieval, with escalation when the documents do not contain the answer.", icon: "📚" },
    { id: "automation", title: "Workflow Automation", tagline: "n8n automations connecting existing tools.", description: "Repeatable automations for operational workflows, with logging and failure handling instead of silent breakage.", icon: "⚙️" }
  ],
  projects: [     { id: "lead-agent", title: "Lead Agent", summary: "Problem: coaches, agencies and consultants whose ads work lose leads when replies come six hours late.", role: "Architecture: inbound leads are captured by form webhook, written to a Google Sheet or CRM row before any reply, qualified with business-specific questions, weights and thresholds, then booked (Hot/Warm) or backed off, with a day-3 owner follow-up task.", outcome: "Failure mode handled: it never auto-messages the customer on its own, Cold leads get nurture instead of a call push, and the owner is alerted on failure. 49 tests cover dedupe, tenant isolation and pipeline transitions. The live demo is simulated; WhatsApp/Instagram capture is not live yet.", stack: ["n8n", "Python", "Google Sheets", "Webhooks", "Tests"], githubUrl: "https://github.com/Anoopshukla-AI/production-lead-support-agent", demoUrl: "https://lead-agent-seven-khaki.vercel.app/", featured: true }, { id: "citeguard-ai", title: "CiteGuard AI", summary: "Problem: vendor security questionnaires and RFPs stall deals while senior engineers rewrite the same answers, and a guessed compliance answer is worse than none.", role: "Architecture: AI drafts each answer only from approved policies and past proposals, with the source cited on every answer, and exports the completed questionnaire in the client format.", outcome: "Failure mode handled: certification, liability, data-residency and AI-training questions are never guessed — they pause for human review. In the sample run, 8 of 12 answers were auto-answered with citations and 4 went to a human.", stack: ["AI Agents", "RAG", "Citations", "HITL", "Excel/CSV"], githubUrl: "", demoUrl: "https://rfp-agent-smoky.vercel.app", featured: true }, title: "CiteGuard AI",       summary: "Problem: vendor security questionnaires and RFPs stall deals while senior engineers rewrite the same answers, and a guessed compliance answer is worse than none.",       role: "Architecture: AI drafts each answer only from approved policies and past proposals, with the source cited on every answer, and exports the completed questionnaire in the client format.",       outcome: "Failure mode handled: certification, liability, data-residency and AI-training questions are never guessed — they pause for human review. In the sample run, 8 of 12 answers were auto-answered with citations and 4 went to a human.",       stack: ["AI Agents", "RAG", "Citations", "HITL", "Excel/CSV"],       githubUrl: "",       demoUrl: "https://rfp-agent-smoky.vercel.app", featured: true },
    
    { id: "it-operations-assistant", title: "IT Operations Assistant",
      summary: "Problem: repetitive L1 IT questions need fast, grounded answers, but a wrong confident answer is worse than no answer.",
      role: "Architecture: LangGraph agent with hybrid RAG over IT knowledge, MCP tools, multi-tenant isolation per customer configuration, and human-in-the-loop review for escalations. Includes an eval and observability harness: a fixed eval case set run against two customer configurations, with traces and a dashboard, with 25/25 cases passed.",
      outcome: "Failure mode handled: low-confidence, out-of-scope and sensitive requests are escalated to a human instead of answered. Result: 25/25 eval cases passed — defined as 15/15 for customer A plus 10/10 for customer B in the repo eval harness.",
      stack: ["LangGraph", "Hybrid RAG", "MCP", "HITL", "Evals", "Observability"],
      githubUrl: "https://github.com/Anoopshukla-AI/it-operations-assistant",
      demoUrl: "https://huggingface.co/spaces/Anoopvshukla/it-operations-assistant", featured: true },
    
    { id: "build-automations", title: "Build Automations (n8n)",
      summary: "Problem: operational work moves between tools by hand, so steps get missed and nobody can see where a workflow stopped.",
      role: "Architecture: n8n workflows triggered by events or schedules, calling APIs and Python services, writing state to PostgreSQL so each run is traceable.",
      outcome: "Failure mode handled: failed steps surface as errors to fix and re-run, instead of silently dropping work. Result: a public n8n automation portfolio; no time-saved metric is claimed because none is verified.",
      stack: ["n8n", "Python", "FastAPI", "PostgreSQL"],
      githubUrl: "https://github.com/Anoopshukla-AI/n8n-automation-portfolio", featured: true },
  ],
  stackItems: {
    "Daily use": [
      { name: "Python", icon: "" }, { name: "LangChain", icon: "" }, { name: "LangGraph", icon: "" },
      { name: "n8n", icon: "" }, { name: "FastAPI", icon: "" }, { name: "Docker", icon: "" }, { name: "PostgreSQL", icon: "" }
    ],
    "Worked with": [
      { name: "MCP", icon: "" }, { name: "ChromaDB", icon: "" }, { name: "AWS", icon: "" },
      { name: "OpenAI APIs", icon: "" }, { name: "Git / GitHub", icon: "" }
    ]
  },
  timelineItems: [
    { id: "team-computers", period: "Sep 2017 – Present", title: "AI Automation Engineer", company: "Team Computers", location: "Gurugram", type: "Full-time",
      highlights: ["9+ years in IT overall; last 2 years in AI automation", "LangGraph and LangChain agent workflows", "RAG knowledge bots with evals and n8n automation"] },
    { id: "teamlease", period: "May 2016 – Sep 2017", title: "IT Support", company: "TeamLease", location: "India", type: "Full-time",
      highlights: ["IT support and operations"] }
  ],
  contactLinks: {
    headline: "Hiring for an AI Automation Engineer?",
    subtext: "Based in Gurugram, open to Delhi NCR and remote roles, available immediately.",
    availabilityBadge: "Immediate availability", locationLine: "Gurugram · Delhi NCR · Remote",
    email: "an.oops@hotmail.com", linkedin: "https://www.linkedin.com/in/an-oops",
    github: "https://github.com/Anoopshukla-AI", resume: "/resume.pdf", promptbase: "", gumroad: "",
    spotify: "https://open.spotify.com/show/4IuI2l3d2k9mS8VJ2aE9K7",
    closingLine: "Open the case-study repos and demos above, or contact me directly."
  }
};

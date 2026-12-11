import { NextRequest, NextResponse } from "next/server";

/**
 * Instant Local Portfolio Q&A Engine
 * -----------------------------------------------------------------------------
 * Answers questions about Dhruvi Senjaliya in <5ms using structured knowledge
 * matching and weighted keyword/phrase scoring — no external API or slow local
 * LLM cold-starts required.
 */

const PORTFOLIO_DATA = {
  name: "Dhruvi Senjaliya",
  title: "AI/ML Developer",
  email: "dhruvisenjaliya05@gmail.com",
  phone: "+91 8320262914",
  location: "Gujarat, India",
  linkedin: "linkedin.com/in/dhruvi-senjaliya-487078247/",
  github: "github.com/Dhruvisen",
};

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  phrases: string[];
  weight?: number;
  answer: string;
}

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: "years-experience",
    phrases: [
      "how many year",
      "years of experience",
      "how long",
      "experience in dl",
      "dl experience",
      "deep learning experience",
      "total experience",
    ],
    keywords: ["years", "duration", "tenure"],
    weight: 3,
    answer:
      "Dhruvi Senjaliya has 2 years of professional experience in AI/ML and Deep Learning (DL) development. She currently works as an AI/ML Developer at Hexylon Analytics building an enterprise Agentic ERP platform, and previously worked as an AI/ML Intern at Bluepixel Technologies LLP.",
  },
  {
    id: "hexylon",
    phrases: [
      "hexylon analytics",
      "current job",
      "current role",
      "present company",
      "agentic erp",
      "erp platform",
    ],
    keywords: [
      "hexylon",
      "erp",
      "current",
      "present",
      "purchase",
      "hr",
      "playwright",
      "naukri",
      "tts",
      "orpheus",
      "veena",
      "inward",
    ],
    weight: 2,
    answer:
      "At Hexylon Analytics (Feb 2025 – Present, Ahmedabad), Dhruvi works as an AI/ML Developer building an enterprise Agentic ERP platform. She designed HR and Purchase AI agents, automated gate inward invoice/document parsing with Tesseract OCR, built database RAG tools and Playwright browser automation, scraped Naukri job applications, fine-tuned Orpheus TTS & integrated Veena TTS, and implemented face tracking.",
  },
  {
    id: "bluepixel",
    phrases: ["bluepixel technologies", "internship", "previous role", "past job"],
    keywords: ["bluepixel", "intern", "internship", "pathology", "lab", "gemini"],
    weight: 2,
    answer:
      "At Bluepixel Technologies LLP (Jul 2024 – Jan 2025, Ahmedabad), Dhruvi worked as an AI/ML Intern. She built an end-to-end Pathology Report Analysis & Lab Data Extraction system using Gemini-1.5-Flash, NLTK for domain text processing, Django, and MySQL to extract lab parameters, units, and flag out-of-range values.",
  },
  {
    id: "experience-overview",
    phrases: ["work experience", "career", "job history", "where does she work"],
    keywords: ["experience", "job", "company", "role", "career", "workplace"],
    answer:
      "Dhruvi has 2 years of experience in AI/ML & Deep Learning:\n• AI/ML Developer at Hexylon Analytics (Feb 2025 – Present): Enterprise Agentic ERP platform (HR & Purchase agents, Tesseract OCR, Playwright, RAG tools, TTS, face tracking).\n• AI/ML Intern at Bluepixel Technologies LLP (Jul 2024 – Jan 2025): Automated Pathology Report AI extraction with Gemini-1.5-Flash, NLTK, Django & MySQL.",
  },
  {
    id: "codebase-rag",
    phrases: ["codebase rag", "codebase-rag", "ast chunking", "code q&a"],
    keywords: ["codebase", "ast", "llamaindex", "pgvector"],
    weight: 2,
    answer:
      "CodeBase RAG is an AI code intelligence tool Dhruvi built using LlamaIndex, pgvector, and Gemini. It uses AST-aware code chunking and semantic vector retrieval to answer questions across large repositories accurately.",
  },
  {
    id: "rag-expertise",
    phrases: ["rag pipeline", "vector database", "multi pdf", "multi-pdf", "doc engine"],
    keywords: ["rag", "retrieval", "vector", "chromadb", "qdrant", "pgvector", "pdf", "embeddings"],
    answer:
      "Dhruvi specializes in production RAG architectures: she built CodeBase RAG (LlamaIndex + pgvector + Gemini), a modular RAG Pipeline System supporting ChromaDB and Qdrant, a Multi-PDF Chat AI Agent, and database-driven RAG tools for enterprise ERP workflows.",
  },
  {
    id: "face-recognition",
    phrases: ["face recognition", "face tracking", "attendance system"],
    keywords: ["face", "attendance", "opencv", "vision", "camera"],
    weight: 2,
    answer:
      "Dhruvi built a Real-Time Face Recognition & Attendance system using Python and OpenCV for live face detection, tracking, and automated attendance modules.",
  },
  {
    id: "projects-overview",
    phrases: ["what has she built", "key projects", "portfolio projects", "show projects"],
    keywords: ["project", "projects", "built", "apps", "repositories", "repos"],
    answer:
      "Dhruvi's key production & open-source AI projects include:\n1. Agentic ERP Platform (Enterprise HR & Purchase Agents, Tesseract OCR, Playwright)\n2. CodeBase RAG (LlamaIndex + pgvector + Gemini codebase Q&A)\n3. RAG Pipeline System (ChromaDB & Qdrant vector backends)\n4. Pathology Report AI Extractor (Gemini-1.5-Flash + Django + MySQL)\n5. Real-Time Face Recognition & Attendance (OpenCV)\n6. Multi-PDF Chat AI Agent.",
  },
  {
    id: "skills",
    phrases: ["tech stack", "technical skills", "what tools", "programming languages"],
    keywords: [
      "skill",
      "skills",
      "tech",
      "stack",
      "language",
      "languages",
      "framework",
      "frameworks",
      "python",
      "fastapi",
      "django",
      "sql",
      "mysql",
      "redis",
      "llm",
      "llms",
      "agentic",
      "ocr",
      "tesseract",
    ],
    answer:
      "Dhruvi's core technical stack:\n• AI & LLMs: RAG pipelines, Agentic AI, LLM fine-tuning, Deep Learning (DL), NLP, OpenCV, Tesseract OCR, Orpheus/Veena TTS\n• Frameworks & Orchestration: LlamaIndex, LangChain, Playwright\n• Backend & Databases: Python, FastAPI, Django, SQL, MySQL, Redis, pgvector, ChromaDB, Qdrant.",
  },
  {
    id: "education",
    phrases: ["education", "college", "university", "degree", "bachelor"],
    keywords: ["education", "college", "degree", "study", "babaria", "vadodara", "school", "junagadh"],
    answer:
      "Dhruvi holds a B.E. in Information Technology from Babaria Institute of Technology, Vadodara (2020–2024), and completed Higher Secondary at Alpha Vidhya Sankul, Junagadh (2018–2020).",
  },
  {
    id: "achievements",
    phrases: ["hackathon", "certifications", "achievements", "awards"],
    keywords: ["hackathon", "sih", "ssip", "certification", "certifications", "certificate", "ibm", "tableau", "finale"],
    answer:
      "Dhruvi is a 2x hackathon finalist — Smart India Hackathon (SIH-2022) Finale Round and SSIP-2022 Hackathon Regional Round. Her certifications include IBM SQL and Relational Databases 101, plus Great Learning courses in Machine Learning, Python, and Tableau.",
  },
  {
    id: "contact",
    phrases: [
      "how to contact",
      "reach out",
      "hire her",
      "open to work",
      "phone number",
      "email address",
    ],
    keywords: [
      "contact",
      "email",
      "mail",
      "phone",
      "call",
      "reach",
      "hire",
      "freelance",
      "available",
      "opportunity",
      "opportunities",
      "linkedin",
      "github",
      "location",
    ],
    answer: `Dhruvi is open to full-time roles and freelance AI/ML projects! You can reach her at:\n• Email: ${PORTFOLIO_DATA.email}\n• Phone: ${PORTFOLIO_DATA.phone}\n• LinkedIn: ${PORTFOLIO_DATA.linkedin}\n• GitHub: ${PORTFOLIO_DATA.github}\n• Location: ${PORTFOLIO_DATA.location}`,
  },
  {
    id: "about",
    phrases: ["who is dhruvi", "tell me about", "about her", "introduce"],
    keywords: ["who", "dhruvi", "about", "bio", "summary", "profile"],
    answer:
      "Dhruvi Senjaliya is an AI/ML Developer based in Gujarat, India, with 2 years of experience in AI/ML & Deep Learning. She builds production-ready AI systems with LLMs, RAG pipelines, Agentic AI, OCR, and intelligent enterprise automation using FastAPI and Django.",
  },
];

function getPortfolioAnswer(userQuery: string): string {
  const raw = userQuery.trim();
  const query = raw.toLowerCase();

  if (!query) {
    return "Ask me anything about Dhruvi's experience, projects, AI/ML skills, education, or contact details!";
  }

  // Instant greeting & polite small-talk handling
  if (/^(hi|hello|hey|hii|hola|namaste|good\s*(morning|afternoon|evening)|yo)\b[!?.]*$/i.test(query)) {
    return "Hi! 👋 I'm Dhruvi's portfolio assistant. You can ask me about her 2 years of AI/ML experience, Agentic ERP & RAG projects, tech stack, education, or how to contact her!";
  }

  if (/^(thanks|thank you|thx|ty|ok|okay|cool|great|nice)\b[!?.]*$/i.test(query)) {
    return "You're welcome! Let me know if you'd like to know more about Dhruvi's projects, experience, or contact details.";
  }

  if (/^(bye|goodbye|see ya)\b[!?.]*$/i.test(query)) {
    return `Goodbye! Feel free to reach out to Dhruvi anytime at ${PORTFOLIO_DATA.email}.`;
  }

  // Tokenize query for clean word-boundary matching
  const tokens = new Set(query.replace(/[^a-z0-9+.#-]/g, " ").split(/\s+/).filter(Boolean));

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    const multiplier = entry.weight ?? 1;

    for (const phrase of entry.phrases) {
      if (query.includes(phrase)) {
        score += 5 * multiplier;
      }
    }

    for (const kw of entry.keywords) {
      if (tokens.has(kw)) {
        score += 2 * multiplier;
      } else if (kw.length >= 4 && query.includes(kw)) {
        score += 1 * multiplier;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return bestEntry.answer;
  }

  return "Dhruvi Senjaliya is an AI/ML Developer with 2 years of experience specializing in LLMs, RAG pipelines, Agentic AI, Deep Learning, and enterprise automation at Hexylon Analytics. Try asking about her projects, experience, skills, education, or contact info!";
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    const userQuery = typeof lastMessage?.content === "string" ? lastMessage.content : "";

    return NextResponse.json({
      content: getPortfolioAnswer(userQuery),
    });
  } catch (err) {
    console.error("Ask API error:", err);
    return NextResponse.json({
      content:
        "Dhruvi Senjaliya has 2 years of professional experience in AI/ML & Deep Learning development. Feel free to reach out to her at dhruvisenjaliya05@gmail.com!",
    });
  }
}

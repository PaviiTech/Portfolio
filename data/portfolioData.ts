export interface SkillNode {
  id: string;
  name: string;
  category: string;
  domain: string;
  usedFor: string;
  ecosystem: string[];
  usedIn: string[];
}

export const PROFILE = {
  handle: "pavithrakumar29",
  name: "P A V I T H R A   K",
  fullName: "Pavithra K",
  role: "Generative AI Engineer",
  tagline:
    "Building production-focused LLM systems: Agentic RAG, document intelligence, hybrid search and secure enterprise AI.",
  location: "Chennai, India",
  availability: "",
  email: "paviiitech@gmail.com",
  github: "",
  linkedin: "https://linkedin.com/in/pavithrakumar29",
};

export const EXPERIENCE = [
  {
    role: "Generative AI Engineer (Graduate Engineer Trainee)",
    company: "Brakes India Pvt. Ltd.",
    duration: "Jan 2026 - Present (Intern, converted to full-time in Jul 2026)",
    highlights: [
      "Contributed to an enterprise RFQ Intelligence platform that turns SOR PDFs, technical drawings, spec sheets and Excel workbooks into structured, human-reviewed product attributes.",
      "Built the AI extraction phase with LangGraph and Anthropic Claude (via LiteLLM): parallel extraction across page chunks, conflict arbitration and per-field confirmation.",
      "Integrated Langfuse tracing to monitor prompts, responses, latency, token usage and cost for every run.",
      "Developed OpenCV stages for extraction validation and engineering drawing enrichment, and worked on OCR, layout and table extraction.",
      "Built Microsoft Copilot Studio assistants and Power Automate workflows for routine employee tasks and information lookups.",
      "Contributed to a Python RAG application (LangChain, vector database) and developed YOLO/OpenCV object detection applications.",
    ],
  },
];

export const SKILL_REACTOR: SkillNode[] = [
  {
    id: "rag",
    name: "RAG Systems",
    category: "Gen AI Core",
    domain: "Grounded LLM Retrieval",
    usedFor: "Grounded document Q&A with numeric audits and automated citation checks",
    ecosystem: ["Agentic RAG", "Hybrid Search", "Reranking", "Semantic Caching"],
    usedIn: ["FinGuard AI: 80.0% Recall@3 on corporate annual reports"],
  },
  {
    id: "agents",
    name: "Agentic AI",
    category: "Gen AI Core",
    domain: "Autonomous Workflows",
    usedFor: "Multi-agent orchestration, self-correction loops and human-in-the-loop approval",
    ecosystem: ["LangGraph", "LangChain", "LiteLLM", "Langfuse"],
    usedIn: ["SentinelOps", "FinGuard AI", "RFQ Intelligence"],
  },
  {
    id: "python",
    name: "Python",
    category: "Backend & AI",
    domain: "AI Orchestration & APIs",
    usedFor: "LLM orchestration, API services, background workers and data processing",
    ecosystem: ["FastAPI", "Flask", "Redis", "Huey", "Pytest"],
    usedIn: ["FinGuard AI", "SentinelOps"],
  },
  {
    id: "docai",
    name: "Document AI",
    category: "Gen AI Core",
    domain: "Document Intelligence",
    usedFor: "Extracting structured data from scanned files, tables and engineering drawings",
    ecosystem: ["Docling", "OCR", "OpenCV", "Table Extraction"],
    usedIn: ["RFQ Intelligence", "FinGuard AI"],
  },
  {
    id: "vectordb",
    name: "Vector Search",
    category: "Data & Search",
    domain: "Semantic Indexing",
    usedFor: "Hybrid semantic and keyword retrieval with access-controlled filtering",
    ecosystem: ["Qdrant", "Text Embeddings", "BM25", "RRF", "Cross-Encoder"],
    usedIn: ["FinGuard AI"],
  },
  {
    id: "llms",
    name: "LLMs",
    category: "Models",
    domain: "Foundation & Local Models",
    usedFor: "Prompt engineering, guardrails and cloud or offline inference",
    ecosystem: ["Anthropic Claude API", "Qwen 2.5", "LiteLLM", "Guardrails"],
    usedIn: ["RFQ Intelligence", "SentinelOps"],
  },
  {
    id: "cv",
    name: "Computer Vision",
    category: "Vision & Automation",
    domain: "Image Analysis",
    usedFor: "Object detection, image analysis and extraction validation",
    ecosystem: ["OpenCV", "YOLO", "Object Detection"],
    usedIn: ["RFQ Intelligence", "Object detection applications"],
  },
];

export const PROJECTS = [
  {
    title: "FinGuard AI: Agentic Financial Analyst",
    tag: "AGENTIC RAG",
    problem:
      "Answers questions on corporate annual reports while checking every number against cited sources.",
    architecture:
      "Docling Parsing -> Table-Aware Chunks -> Qdrant Hybrid Search (BM25 + RRF) -> Cross-Encoder Rerank -> LangGraph Numeric Audit Loop -> Cited Answer",
    metrics: ["Recall@3: 80.0%", "Cached Queries: <50ms", "PII Masking + RBAC"],
    stack: ["Python", "LangGraph", "Docling", "Qdrant", "FastAPI", "Redis"],
   
  },
  {
    title: "SentinelOps: Air-Gapped FinOps & Compliance Engine",
    tag: "MULTI-AGENT SYSTEM",
    problem:
      "Triages financial and compliance events fully offline, pausing high-risk refunds for manager approval.",
    architecture:
      "FastAPI Webhook -> Huey Workers -> LangGraph Agents (Local Qwen 2.5) -> Validated Text-to-SQL -> Human Approval -> Audit Record",
    metrics: ["Ingestion: <15ms", "Zero Cloud APIs", "~12.9s Avg CPU Workflow"],
    stack: ["Python", "LangGraph", "Qwen 2.5", "SQLite", "Huey", "FastAPI", "sqlglot", "Streamlit"],
    
  },
  {
    title: "Enterprise RFQ Intelligence",
    tag: "DOCUMENT AI",
    problem:
      "Converts complex RFQ documents and engineering drawings into structured data, with human review of uncertain fields.",
    architecture:
      "Documents -> OCR & Layout Extraction -> OpenCV Validation -> LangGraph + Claude Synthesis -> Human Review -> Structured Attributes",
    metrics: ["Human-in-the-Loop", "Parallel Extraction", "Langfuse Tracing"],
    stack: ["Python", "LangGraph", "LiteLLM", "Anthropic Claude", "Langfuse", "OpenCV"],
    
  },
];
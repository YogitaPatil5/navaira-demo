import { BookOpen, Clock, Sparkles, Cpu, Layers3, Wand2, Server, Database, Workflow } from "lucide-react";
import type { CourseSyllabusData } from "@/types/course-syllabus";

export const generativeAiCourse: CourseSyllabusData = {
  slug: "generative-ai",
  title: "Generative AI",
  metaTitle: "Generative AI Course — Syllabus",
  metaDescription:
    "Generative AI course syllabus — transformers, LLMs, prompt engineering, fine-tuning, RAG and production deployment with LangChain & LlamaIndex.",
  liveChip: "Live Cohort",
  lead: "From transformers and LLMs to production RAG, prompt engineering, fine-tuning, deployment and orchestration with LangChain & LlamaIndex — the current, job-ready GenAI engineering stack.",
  heroStats: [
    { icon: BookOpen, label: "14 modules + capstone" },
    { icon: Clock, label: "~30 live sessions" },
    { icon: Sparkles, label: "Live, mentored sessions" },
  ],
  overviewEyebrow: "Overview",
  overviewHeading: "Build with the current GenAI stack",
  overviewLeadBold:
    "A prerequisite-first path: Python, ML and neural network foundations, then a full climb through modern LLMs, prompting, fine-tuning, retrieval and orchestration.",
  overviewBody:
    "This course starts with a Module 0 prerequisite track covering Python, AI/ML foundations, ANNs, CNNs, RNNs and attention/transformers — so you're not left guessing at the theory underneath modern LLMs. From there, it moves into the actual GenAI engineering stack: how LLMs work, how to access and compare them, how to prompt and fine-tune them, how to hook them up to your own data with RAG, and how to orchestrate all of it with LangChain and LlamaIndex.",
  overviewBullets: [
    {
      label: "Prerequisite track included:",
      body: "Python refresher, AI/ML foundations, ANN/CNN/RNN and attention & transformers before the core GenAI modules.",
    },
    {
      label: "The full modern stack:",
      body: "LangChain, LlamaIndex, Hugging Face, vector databases (Chroma, FAISS, Pinecone, Qdrant), and LoRA/QLoRA fine-tuning.",
    },
    {
      label: "Capstone project:",
      body: "an end-to-end build spanning data ingestion, retrieval and a deployed, production-ready application.",
    },
  ],
  learnPoints: [
    {
      icon: Cpu,
      title: "Foundations of Modern GenAI",
      description:
        "How LLMs work, transformer architecture, self-attention, tokenization and embeddings — including building a transformer from scratch in PyTorch.",
    },
    {
      icon: Layers3,
      title: "LLMs, SLMs & Multimodal Models",
      description:
        "GPT, Gemini, Claude, LLaMA, Mistral and Qwen; small language models (Phi, Gemma); multimodal models (LLaVA, BLIP, CLIP); how to choose between them.",
    },
    {
      icon: Wand2,
      title: "Prompt Engineering",
      description:
        "Zero/few-shot prompting, Chain-of-Thought, self-consistency and ReAct, structured JSON output, and cost/context optimization.",
    },
    {
      icon: Server,
      title: "Fine-Tuning & Deployment",
      description:
        "Full fine-tuning vs PEFT, LoRA/QLoRA, dataset prep, the Hugging Face ecosystem, and hosting on AWS SageMaker, Lambda, ECS or locally with Ollama.",
    },
    {
      icon: Database,
      title: "Vector Databases & RAG",
      description:
        "Chroma, FAISS, Qdrant, Pinecone and LanceDB; end-to-end RAG pipelines, chunking, reranking, hybrid search and RAG evaluation.",
    },
    {
      icon: Workflow,
      title: "LangChain & LlamaIndex Orchestration",
      description:
        "Chains, tools, LCEL and runnables, memory, LangSmith tracing; LlamaIndex data loaders and retrieval pipelines.",
    },
  ],
  modules: [
    {
      phase: "Prerequisite",
      num: "M0",
      title: "Python & AI/ML Foundations",
      topics: [
        "Python Refresher",
        "AI/ML Foundations",
        "Artificial Neural Networks",
        "CNN (Brief Introduction)",
        "RNN, LSTM & GRU",
        "Attention & Transformers",
      ],
    },
    {
      phase: "Core",
      num: "M1",
      title: "Foundations of Modern GenAI",
      topics: [
        "How LLMs work",
        "transformer architecture",
        "self-attention & multi-head",
        "build a transformer in PyTorch",
        "tokenization",
        "embeddings (Word2Vec, BERT, Sentence Transformers)",
        "AI ethics",
      ],
    },
    {
      phase: "Core",
      num: "M2",
      title: "LLMs, SLMs & Multimodal",
      topics: [
        "LLM families (GPT, Gemini, Claude, LLaMA, Mistral, Qwen)",
        "SLMs (Phi, Gemma)",
        "code & multimodal (CodeLLaMA, LLaVA, BLIP, CLIP)",
        "model selection strategy",
      ],
    },
    {
      phase: "Core",
      num: "M3",
      title: "Fundamentals of LLMs",
      topics: ["Foundation models", "BERT, GPT & LLaMA architectures", "training foundation models"],
    },
    {
      phase: "Core",
      num: "M4",
      title: "APIs for Accessing LLMs",
      topics: [
        "OpenAI / Anthropic / Gemini / Groq / OpenRouter",
        "API calls, params & streaming",
        "token cost & latency",
        "provider switching",
        "Azure OpenAI, AWS Bedrock, Vertex AI",
      ],
    },
    {
      phase: "Build",
      num: "M5",
      title: "Prompt Engineering",
      topics: [
        "Zero/few-shot",
        "Chain-of-Thought, self-consistency, ReAct",
        "prompt management (Jinja2, YAML)",
        "structured JSON/schema output",
        "cost & context optimization",
      ],
    },
    {
      phase: "Build",
      num: "M6",
      title: "Fine-Tuning Techniques",
      topics: [
        "Full vs PEFT",
        "LoRA, QLoRA",
        "dataset prep",
        "distillation & quantization",
        "Unsloth, Axolotl",
        "Safetensors, GGUF",
        "RLHF, DPO, ORPO, GRPO",
      ],
    },
    {
      phase: "Build",
      num: "M7",
      title: "Mastering Hugging Face",
      topics: [
        "HF ecosystem & inference API",
        "fine-tuning LLMs",
        "deploy via Hub & Spaces",
        "NLP with Transformers",
        "image / video / audio models",
      ],
    },
    {
      phase: "Build",
      num: "M8",
      title: "LLM Hosting & Deployment",
      topics: [
        "Fine-tune on AWS SageMaker",
        "endpoints & scaling",
        "API Gateway / ALB",
        "Lambda & ECS Fargate",
        "local (Ollama, Llama.cpp, LM Studio)",
      ],
    },
    {
      phase: "Retrieval",
      num: "M9",
      title: "Vector Databases",
      topics: [
        "Vector DB vs SQL/NoSQL",
        "architecture & types",
        "indexing & similarity search",
        "Chroma, FAISS, Qdrant, Pinecone, LanceDB",
      ],
    },
    {
      phase: "Retrieval",
      num: "M10",
      title: "RAG Systems",
      topics: [
        "End-to-end architecture",
        "ingestion & parsing",
        "chunking strategies",
        "metadata & filtering",
        "retrieval, ranking & re-ranking",
        "grounded prompting",
      ],
    },
    {
      phase: "Retrieval",
      num: "M11",
      title: "Advanced RAG & Multimodal",
      topics: [
        "Context engineering & memory",
        "caching & performance",
        "RAG evaluation",
        "hybrid search & reranking",
        "multimodal RAG",
        "knowledge graphs",
        "failure modes",
      ],
    },
    {
      phase: "Retrieval",
      num: "M12",
      title: "LangChain",
      topics: [
        "Data & API connectors",
        "tools & toolkits",
        "prompt templating & chains",
        "LCEL & runnables",
        "memory",
        "LangSmith & LangServe",
      ],
    },
    {
      phase: "Retrieval",
      num: "M13",
      title: "LlamaIndex",
      topics: [
        "LlamaIndex vs LangChain",
        "data loaders & web scraping",
        "RAG with LlamaIndex",
        "multimodal",
        "Llama Hub",
      ],
    },
    {
      phase: "Capstone",
      num: "Capstone",
      title: "Capstone Project",
      topics: [
        "End-to-end GenAI application combining RAG, fine-tuning and deployment",
        "Data ingestion & retrieval pipeline design",
        "Production-ready deployment of the finished system",
      ],
    },
  ],
  skills: [
    "Python",
    "PyTorch",
    "Transformers & Attention",
    "Prompt Engineering",
    "LoRA / QLoRA Fine-Tuning",
    "Hugging Face",
    "Vector Databases (FAISS, Pinecone, Chroma)",
    "Retrieval-Augmented Generation",
    "LangChain",
    "LlamaIndex",
    "LangSmith",
    "AWS SageMaker & Bedrock",
    "Docker & Ollama",
    "OpenAI / Anthropic / Gemini APIs",
  ],
  faqs: [
    {
      q: "Do I need prior coding or AI/ML experience to join?",
      a: "The course includes a Module 0 prerequisite track covering Python fundamentals, AI/ML foundations, and neural network basics (ANN, CNN, RNN, attention & transformers) before the core Generative AI modules begin, so you don't need prior GenAI experience — but basic programming comfort helps.",
    },
    {
      q: "Is this a live course or self-paced?",
      a: "It's delivered as live, mentored sessions in small cohorts — not pre-recorded videos.",
    },
    {
      q: "Does this course cover deployment?",
      a: "Yes. Module 8 covers LLM hosting and deployment on AWS SageMaker, API Gateway, Lambda and ECS Fargate, as well as local hosting with Ollama, Llama.cpp and LM Studio.",
    },
    {
      q: "What frameworks and tools will I use?",
      a: "LangChain and LlamaIndex for orchestration, Hugging Face for models and fine-tuning, and vector databases including Chroma, FAISS, Qdrant, Pinecone and LanceDB for retrieval.",
    },
    {
      q: "Is there a capstone project?",
      a: "Yes — an end-to-end capstone that brings together data ingestion, retrieval and a deployed, production-ready GenAI application.",
    },
    {
      q: "Who teaches this course?",
      a: "NavAiEra courses are taught by the NavAiEra team, led by founder Yogita Patil, an AI/ML educator and consultant.",
    },
  ],
  ctaHeading: "Ready to build with GenAI?",
  ctaBody:
    "Live, mentored cohorts starting soon — reserve your seat or ask us anything before you enrol.",
};

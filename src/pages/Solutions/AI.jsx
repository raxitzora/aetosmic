import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiDatabase,
  FiLayers,
  FiCpu,
  FiActivity,
  FiMessageSquare,
  FiGitBranch,
  FiEye,
  FiShield,
  FiTerminal,
  FiServer,
  FiCheckCircle,
  FiGlobe,
  FiCode,
  FiArrowRight,
} from "react-icons/fi";

import {
  FaPython,
  FaDocker,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss an AI project."
  );

/* ========================================
   AI Engineering Capabilities
======================================== */

const CAPABILITIES = [
  {
    id: "agentic-ai",
    title: "Agentic AI",
    label: "INTELLIGENT ORCHESTRATION",
    icon: FiGitBranch,
    description:
      "AI agents capable of executing multi-step workflows, interacting with external systems and completing goal-oriented tasks.",
    features: [
      "Single and multi-agent architectures",
      "Tool calling and function execution",
      "Model Context Protocol (MCP)",
      "Human-in-the-loop workflows",
      "State and memory management",
    ],
  },
  {
    id: "rag",
    title: "Retrieval-Augmented Generation",
    label: "KNOWLEDGE ENGINEERING",
    icon: FiDatabase,
    description:
      "Knowledge-grounded AI applications that retrieve relevant information from organizational data before generating responses.",
    features: [
      "Document ingestion pipelines",
      "Vector embeddings and databases",
      "Semantic and hybrid search",
      "Context retrieval and reranking",
      "Source-grounded generation",
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    label: "FOUNDATION MODELS",
    icon: FiMessageSquare,
    description:
      "Generative applications powered by foundation models for communication, content generation, information processing and reasoning.",
    features: [
      "Large language model integration",
      "Conversational AI",
      "Structured output generation",
      "Prompt and context engineering",
      "Model routing",
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    label: "PREDICTIVE INTELLIGENCE",
    icon: FiActivity,
    description:
      "Data-driven systems designed to identify patterns, generate predictions and support intelligent decision-making.",
    features: [
      "Classification and regression",
      "Predictive analytics",
      "Anomaly detection",
      "Natural language processing",
      "Model training and evaluation",
    ],
  },
  {
    id: "multimodal",
    title: "Multimodal AI",
    label: "MULTIMODAL COMPUTING",
    icon: FiEye,
    description:
      "Intelligent applications that integrate language, vision and audio capabilities into unified digital experiences.",
    features: [
      "Vision-language applications",
      "Speech-to-text systems",
      "Text-to-speech integration",
      "Real-time voice interfaces",
      "Intelligent document processing",
    ],
  },
  {
    id: "automation",
    title: "AI Automation",
    label: "INTELLIGENT WORKFLOWS",
    icon: FiLayers,
    description:
      "AI-powered automation systems that connect business applications, process information and reduce repetitive operational tasks.",
    features: [
      "Business workflow automation",
      "Intelligent data extraction",
      "API and enterprise integrations",
      "Event-driven AI systems",
      "Automated information processing",
    ],
  },
];

/* ========================================
   Foundation Model Ecosystem
======================================== */

const MODEL_PROVIDERS = [
  {
    name: "OpenAI",
    family: "GPT",
    label: "FOUNDATION MODELS",
    description:
      "Language, reasoning, multimodal and tool-enabled AI applications.",
    url: "https://openai.com/",
  },
  {
    name: "Anthropic",
    family: "Claude",
    label: "FOUNDATION MODELS",
    description:
      "Language understanding, coding, document analysis and agentic workflows.",
    url: "https://www.anthropic.com/",
  },
  {
    name: "Google DeepMind",
    family: "Gemini",
    label: "MULTIMODAL MODELS",
    description:
      "Multimodal understanding across text, images, audio and other inputs.",
    url: "https://deepmind.google/",
  },
  {
    name: "Meta",
    family: "Llama",
    label: "OPEN-WEIGHT MODELS",
    description:
      "Customizable language models for controlled deployment environments.",
    url: "https://www.llama.com/",
  },
  {
    name: "Mistral AI",
    family: "Mistral",
    label: "FOUNDATION MODELS",
    description:
      "Language models for specialized applications and flexible deployment.",
    url: "https://mistral.ai/",
  },
  {
    name: "Groq",
    family: "LPU Inference",
    label: "INFERENCE PLATFORM",
    description:
      "Low-latency model inference for responsive AI applications.",
    url: "https://groq.com/",
  },
];

/* ========================================
   Technology Stack
======================================== */

const TECHNOLOGY_GROUPS = [
  "All",
  "Models",
  "Frameworks",
  "Knowledge",
  "Infrastructure",
  "Engineering",
];

const TECHNOLOGIES = [
  {
    name: "OpenAI",
    category: "Models",
    description: "Foundation model APIs",
    initials: "AI",
  },
  {
    name: "Anthropic",
    category: "Models",
    description: "Claude model integration",
    initials: "A",
  },
  {
    name: "Gemini",
    category: "Models",
    description: "Multimodal AI integration",
    initials: "G",
  },
  {
    name: "Groq",
    category: "Models",
    description: "Low-latency inference",
    initials: "GQ",
  },
  {
    name: "Hugging Face",
    category: "Models",
    description: "Open model ecosystem",
    initials: "HF",
  },
  {
    name: "Ollama",
    category: "Models",
    description: "Local model inference",
    initials: "OL",
  },
  {
    name: "PyTorch",
    category: "Frameworks",
    description: "Deep learning framework",
    initials: "PT",
  },
  {
    name: "TensorFlow",
    category: "Frameworks",
    description: "Machine learning framework",
    initials: "TF",
  },
  {
    name: "LangChain",
    category: "Frameworks",
    description: "LLM application engineering",
    initials: "LC",
  },
  {
    name: "LangGraph",
    category: "Frameworks",
    description: "Stateful agent orchestration",
    initials: "LG",
  },
  {
    name: "Scikit-learn",
    category: "Frameworks",
    description: "Applied machine learning",
    initials: "SK",
  },
  {
    name: "MCP",
    category: "Frameworks",
    description: "Model Context Protocol",
    icon: FiGitBranch,
  },
  {
    name: "Qdrant",
    category: "Knowledge",
    description: "Vector search infrastructure",
    initials: "Q",
  },
  {
    name: "pgvector",
    category: "Knowledge",
    description: "PostgreSQL vector search",
    icon: FiDatabase,
  },
  {
    name: "Chroma",
    category: "Knowledge",
    description: "Embedding storage and retrieval",
    initials: "CH",
  },
  {
    name: "FAISS",
    category: "Knowledge",
    description: "Similarity search",
    initials: "FA",
  },
  {
    name: "PostgreSQL",
    category: "Infrastructure",
    description: "Application data infrastructure",
    icon: FiDatabase,
  },
  {
    name: "Redis",
    category: "Infrastructure",
    description: "Caching and application state",
    initials: "RD",
  },
  {
    name: "Docker",
    category: "Infrastructure",
    description: "Containerized AI deployment",
    icon: FaDocker,
  },
  {
    name: "MLflow",
    category: "Infrastructure",
    description: "Model lifecycle management",
    initials: "ML",
  },
  {
    name: "Python",
    category: "Engineering",
    description: "AI and data engineering",
    icon: FaPython,
  },
  {
    name: "FastAPI",
    category: "Engineering",
    description: "AI service development",
    icon: FiServer,
  },
  {
    name: "Node.js",
    category: "Engineering",
    description: "Application and API services",
    icon: FaNodeJs,
  },
  {
    name: "React",
    category: "Engineering",
    description: "Intelligent user interfaces",
    icon: FaReact,
  },
];

/* ========================================
   Architecture Explorer
======================================== */

const ARCHITECTURE_LAYERS = [
  {
    id: "interface",
    number: "01",
    title: "Application Layer",
    label: "INTERFACE",
    icon: FiGlobe,
    description:
      "The interface through which users and external systems interact with intelligent applications.",
    technologies: [
      "React",
      "Web Applications",
      "Mobile Interfaces",
      "REST APIs",
      "Voice Interfaces",
    ],
  },
  {
    id: "orchestration",
    number: "02",
    title: "Orchestration Layer",
    label: "COORDINATION",
    icon: FiGitBranch,
    description:
      "Coordinates model requests, workflows, agent state, tool execution and approval mechanisms.",
    technologies: [
      "LangGraph",
      "LangChain",
      "MCP",
      "Function Calling",
      "Agent Workflows",
    ],
  },
  {
    id: "model",
    number: "03",
    title: "Model Layer",
    label: "INTELLIGENCE",
    icon: FiCpu,
    description:
      "Provides reasoning, generation, classification and multimodal capabilities through selected AI models.",
    technologies: [
      "Foundation Models",
      "Open-Weight Models",
      "LLMs",
      "Model Routing",
      "Local Inference",
    ],
  },
  {
    id: "knowledge",
    number: "04",
    title: "Knowledge Layer",
    label: "CONTEXT",
    icon: FiDatabase,
    description:
      "Retrieves relevant information, maintains application context and connects AI systems to external knowledge sources.",
    technologies: [
      "Embeddings",
      "Vector Databases",
      "RAG",
      "Hybrid Search",
      "Document Pipelines",
    ],
  },
  {
    id: "infrastructure",
    number: "05",
    title: "Infrastructure Layer",
    label: "EXECUTION",
    icon: FiServer,
    description:
      "Supports application deployment, data persistence, observability, access controls and reliable execution.",
    technologies: [
      "Docker",
      "Cloud Infrastructure",
      "PostgreSQL",
      "Redis",
      "Monitoring",
    ],
  },
];

/* ========================================
   AI Engineering Lifecycle
======================================== */

const PROCESS = [
  {
    number: "01",
    title: "Discovery",
    label: "PROBLEM DEFINITION",
    description:
      "Define the use case, business objectives, success metrics and feasibility of applying AI.",
  },
  {
    number: "02",
    title: "Data",
    label: "DATA ENGINEERING",
    description:
      "Prepare, validate and structure relevant datasets and knowledge sources.",
  },
  {
    number: "03",
    title: "Architecture",
    label: "SYSTEM DESIGN",
    description:
      "Select suitable models, retrieval strategies, orchestration patterns and infrastructure.",
  },
  {
    number: "04",
    title: "Engineering",
    label: "IMPLEMENTATION",
    description:
      "Develop AI pipelines, integrations, application services and user interfaces.",
  },
  {
    number: "05",
    title: "Evaluation",
    label: "QUALITY VALIDATION",
    description:
      "Evaluate accuracy, groundedness, reliability, latency, cost and security.",
  },
  {
    number: "06",
    title: "Deployment",
    label: "AI OPERATIONS",
    description:
      "Deploy, monitor and improve the system using production feedback and evaluation.",
  },
];

/* ========================================
   Responsible AI Engineering
======================================== */

const AI_PRINCIPLES = [
  {
    title: "Model Evaluation",
    icon: FiActivity,
    description:
      "Task-specific evaluation of model performance, response quality and failure modes.",
  },
  {
    title: "Privacy and Data Governance",
    icon: FiShield,
    description:
      "Appropriate data access controls, retention policies and privacy-aware system design.",
  },
  {
    title: "Human Oversight",
    icon: FiCheckCircle,
    description:
      "Human review and approval mechanisms for consequential or sensitive AI actions.",
  },
  {
    title: "AI Application Security",
    icon: FiTerminal,
    description:
      "Security assessments covering prompt injection, unsafe outputs, excessive permissions and data exposure.",
  },
  {
    title: "Observability",
    icon: FiEye,
    description:
      "Monitoring application behavior, model errors, response latency and operational costs.",
  },
  {
    title: "Performance Optimization",
    icon: FiCpu,
    description:
      "Optimizing model selection, context usage, caching and inference efficiency.",
  },
];

/* ========================================
   Animation Configuration
======================================== */

function getReveal(reducedMotion, delay = 0) {
  return {
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 20 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Reusable Section Components
======================================== */

function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 bg-neutral-400"
      />

      <span
        className="
          font-mono text-[10px]
          uppercase tracking-[0.15em]
          text-neutral-400 sm:text-[11px]
        "
      >
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  id,
  children,
  description,
  label,
  reducedMotion,
}) {
  return (
    <motion.div {...getReveal(reducedMotion)}>
      {label && <SectionLabel>{label}</SectionLabel>}

      <h2
        id={id}
        className="
          font-['Space_Grotesk',sans-serif]
          text-[clamp(30px,4vw,58px)]
          font-medium leading-[1.12]
          tracking-[-0.045em]
          text-[#F5F5F5]
        "
      >
        {children}
      </h2>

      {description && (
        <p
          className="
            mt-4 max-w-[850px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

/* ========================================
   Animated Heading Text
======================================== */

function RevealText({
  children,
  reducedMotion,
  delay = 0,
  className = "",
}) {
  return (
    <span
      className={`block overflow-hidden ${className}`}
    >
      <motion.span
        initial={
          reducedMotion
            ? false
            : { y: "105%" }
        }
        animate={{ y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.8,
          delay: reducedMotion ? 0 : delay,
          ease: EASE,
        }}
        className="block pb-1"
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ========================================
   AI Project Button
======================================== */

function AIProjectButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex w-fit
        items-center gap-5
        rounded-full border border-[#333333]
        bg-[#151515]
        py-1.5 pl-5 pr-1.5
        text-sm font-medium text-white

        transition-colors duration-300
        hover:border-neutral-500
        hover:bg-[#242424]

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
      "
    >
      <span className="relative h-5 overflow-hidden">
        <span
          className="
            block h-5 leading-5
            transition-transform duration-300
            group-hover:-translate-y-full
            motion-reduce:translate-y-0
          "
        >
          Discuss your AI project
        </span>

        <span
          aria-hidden="true"
          className="
            absolute left-0 top-full
            h-5 whitespace-nowrap leading-5
            transition-transform duration-300
            group-hover:-translate-y-full
            motion-reduce:hidden
          "
        >
          Discuss your AI project
        </span>
      </span>

      <span
        className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-full bg-[#F5F5F5]
          text-[#090909]
        "
      >
        <FiArrowUpRight
          size={19}
          aria-hidden="true"
          className="
            transition-transform duration-300
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            motion-reduce:translate-0
          "
        />
      </span>
    </a>
  );
}

/* ========================================
   Intelligence Network Configuration
======================================== */

const NETWORK_NODES = [
  { x: 200, y: 40, label: "DATA" },
  { x: 330, y: 110, label: "LLM" },
  { x: 330, y: 270, label: "RAG" },
  { x: 200, y: 340, label: "TOOLS" },
  { x: 70, y: 270, label: "ML" },
  { x: 70, y: 110, label: "AGENTS" },
];

/* ========================================
   Animated Intelligence Network
======================================== */

function IntelligenceNetwork({ reducedMotion }) {
  return (
    <motion.div
      {...getReveal(reducedMotion, 0.2)}
      className="
        relative mx-auto flex w-full
        max-w-[500px]
        items-center justify-center
      "
    >
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="block h-auto w-full"
      >
        {/* Concentric network geometry */}

        {[60, 90, 120, 150, 180].map((radius) => (
          <circle
            key={radius}
            cx="200"
            cy="190"
            r={radius}
            fill="none"
            stroke="#292929"
            strokeWidth="0.7"
          />
        ))}

        {/* Horizontal and vertical axes */}

        <path
          d="M20 190H380 M200 10V370"
          stroke="#222222"
          strokeWidth="0.7"
          strokeDasharray="4 5"
        />

        {/* Network connections */}

        {NETWORK_NODES.map((node, index) => (
          <motion.line
            key={node.label}
            x1="200"
            y1="190"
            x2={node.x}
            y2={node.y}
            stroke="#666666"
            strokeWidth="1"
            strokeDasharray="4 5"
            initial={
              reducedMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              delay: reducedMotion
                ? 0
                : 0.2 + index * 0.08,
            }}
          />
        ))}

        {/* Outer hexagonal structure */}

        <path
          d="
            M200 40
            L330 110
            L330 270
            L200 340
            L70 270
            L70 110Z
          "
          fill="none"
          stroke="#353535"
          strokeWidth="1"
        />

        {/* Intelligence nodes */}

        {NETWORK_NODES.map((node, index) => (
          <motion.g
            key={node.label}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.8 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.5,
              delay: reducedMotion
                ? 0
                : 0.3 + index * 0.08,
              ease: EASE,
            }}
            style={{
              transformOrigin:
                `${node.x}px ${node.y}px`,
            }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r="30"
              fill="#090909"
              stroke="#555555"
            />

            <circle
              cx={node.x}
              cy={node.y}
              r="25"
              fill="#111111"
              stroke="#252525"
            />

            <text
              x={node.x}
              y={node.y + 3.5}
              textAnchor="middle"
              fill="#BBBBBB"
              fontSize="9"
              letterSpacing="1"
              className="font-mono"
            >
              {node.label}
            </text>
          </motion.g>
        ))}

        {/* Intelligence core */}

        <circle
          cx="200"
          cy="190"
          r="52"
          fill="#111111"
          stroke="#777777"
        />

        <circle
          cx="200"
          cy="190"
          r="43"
          fill="none"
          stroke="#353535"
        />

        <motion.path
          d="
            M200 158
            Q200 190 232 190
            Q200 190 200 222
            Q200 190 168 190
            Q200 190 200 158Z
          "
          fill="#DADADA"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, scale: 0.6 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 0.9,
            delay: reducedMotion ? 0 : 0.5,
            ease: EASE,
          }}
          style={{
            transformOrigin: "200px 190px",
          }}
        />

        {/* Core identifier */}

        <text
          x="200"
          y="263"
          textAnchor="middle"
          fill="#858585"
          fontSize="9"
          letterSpacing="2"
          className="font-mono"
        >
          INTELLIGENCE CORE
        </text>
      </svg>
    </motion.div>
  );
}

/* ========================================
   AI Hero
======================================== */

function AIHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="ai-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Solutions / Artificial Intelligence
        </SectionLabel>
      </motion.div>

      <div
        className="
          grid items-center gap-8
          lg:grid-cols-[1.2fr_1fr]
          lg:gap-16 xl:gap-24
        "
      >
        {/* Introduction */}

        <div>
          <h1
            id="ai-heading"
            className="
              font-['Space_Grotesk',sans-serif]
              text-[clamp(36px,5vw,76px)]
              font-medium leading-[1.08]
              tracking-[-0.055em]
            "
          >
            <RevealText
              reducedMotion={reducedMotion}
            >
              Engineering intelligence.
            </RevealText>

            <RevealText
              reducedMotion={reducedMotion}
              delay={0.12}
              className="mt-2 text-[#858585]"
            >
              Beyond conventional computing.
            </RevealText>
          </h1>

          <motion.div
            {...getReveal(reducedMotion, 0.25)}
          >
            <p
              className="
                mt-6 max-w-[650px]
                text-[15px] leading-[1.85]
                text-neutral-400 sm:text-[18px]
              "
            >
              At AETOSMIC, we engineer intelligent
              applications, autonomous workflows,
              agentic architectures and machine
              learning systems.
            </p>

            <p
              className="
                mt-4 max-w-[650px]
                text-[15px] leading-[1.85]
                text-neutral-400 sm:text-[18px]
              "
            >
              From foundation model integration to
              knowledge engineering and AI-powered
              automation, we build technology that
              extends the capabilities of conventional
              software.
            </p>

            <div className="mt-7">
              <AIProjectButton />
            </div>
          </motion.div>
        </div>

        {/* Custom SVG network */}

        <IntelligenceNetwork
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Technical terminology */}

      <motion.div
        {...getReveal(reducedMotion, 0.3)}
        className="
          mt-10 flex flex-wrap items-center
          gap-x-7 gap-y-3
          border-t border-[#252525] pt-5
          sm:mt-14
        "
      >
        {[
          "LLMs",
          "AGENTIC AI",
          "RAG",
          "MCP",
          "NLP",
          "MLOPS",
          "MULTIMODAL",
          "VECTOR SEARCH",
          "INFERENCE",
        ].map((term) => (
          <span
            key={term}
            className="
              flex items-center gap-2
              font-mono text-[10px]
              tracking-wider text-neutral-400
            "
          >
            <span className="h-1 w-1 bg-neutral-500" />

            {term}
          </span>
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   AI Capability Item
======================================== */

function CapabilityItem({
  capability,
  index,
  reducedMotion,
}) {
  const Icon = capability.icon;

  return (
    <motion.article
      {...getReveal(
        reducedMotion,
        (index % 3) * 0.1
      )}
      className="group min-w-0"
    >
      <Icon
        size={42}
        aria-hidden="true"
        className="
          mb-5 text-neutral-400
          transition-[transform,color]
          duration-300

          group-hover:-translate-y-1
          group-hover:text-white

          motion-reduce:translate-y-0
        "
      />

      <p
        className="
          mb-3 font-mono text-[10px]
          tracking-wider text-neutral-500
        "
      >
        {capability.label}
      </p>

      <h3
        className="
          font-['Space_Grotesk',sans-serif]
          text-xl font-medium
          tracking-[-0.035em]
          sm:text-[25px]
        "
      >
        {capability.title}
      </h3>

      <p
        className="
          mt-3 text-[14px] leading-[1.8]
          text-neutral-400 sm:text-[15px]
        "
      >
        {capability.description}
      </p>

      <ul className="mt-5 space-y-2.5">
        {capability.features.map((feature) => (
          <li
            key={feature}
            className="
              flex items-start gap-3
              text-[13px] leading-relaxed
              text-neutral-400
            "
          >
            <span
              aria-hidden="true"
              className="
                mt-[7px] h-1 w-1
                shrink-0 bg-neutral-600
              "
            />

            {feature}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

/* ========================================
   AI Capabilities Section
======================================== */

function AICapabilities({ reducedMotion }) {
  return (
    <section
      aria-labelledby="ai-capabilities-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <SectionHeading
        id="ai-capabilities-heading"
        label="AI Engineering Disciplines"
        description="Intelligent applications and systems engineered across language, reasoning, knowledge retrieval, automation and machine learning."
        reducedMotion={reducedMotion}
      >
        Intelligence across systems.
      </SectionHeading>

      <div
        className="
          mt-10 grid grid-cols-1
          gap-x-12 gap-y-12

          sm:grid-cols-2
          lg:grid-cols-3 lg:gap-y-16
        "
      >
        {CAPABILITIES.map((capability, index) => (
          <CapabilityItem
            key={capability.id}
            capability={capability}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Interactive AI Architecture
======================================== */

function AIArchitecture({ reducedMotion }) {
  const [activeLayer, setActiveLayer] =
    useState("orchestration");

  const selectedLayer =
    ARCHITECTURE_LAYERS.find(
      (layer) => layer.id === activeLayer
    ) || ARCHITECTURE_LAYERS[0];

  const ActiveIcon = selectedLayer.icon;

  return (
    <section
      aria-labelledby="architecture-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <SectionHeading
        id="architecture-heading"
        label="Systems Architecture"
        description="AI applications require more than a language model. We approach them as interconnected systems of interfaces, orchestration, models, knowledge and infrastructure."
        reducedMotion={reducedMotion}
      >
        An intelligence architecture.
      </SectionHeading>

      <div
        className="
          mt-10 grid gap-8
          lg:grid-cols-[1fr_1.15fr]
          lg:gap-16
        "
      >
        {/* Selectable architecture layers */}

        <div
          role="group"
          aria-label="Explore AI architecture layers"
          className="space-y-3"
        >
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = layer.icon;

            const isActive =
              activeLayer === layer.id;

            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  setActiveLayer(layer.id)
                }
                className={`
                  group relative flex w-full
                  cursor-pointer items-center
                  gap-4 border p-4 text-left

                  transition-colors duration-200
                  sm:gap-5 sm:p-5

                  focus-visible:outline-2
                  focus-visible:outline-offset-4

                  ${
                    isActive
                      ? "border-neutral-500 bg-[#151515]"
                      : "border-[#252525] bg-[#0D0D0D] hover:border-[#444444]"
                  }
                `}
              >
                <span
                  className="
                    font-mono text-xs
                    text-neutral-500
                  "
                >
                  {layer.number}
                </span>

                <Icon
                  size={23}
                  aria-hidden="true"
                  className="shrink-0 text-neutral-400"
                />

                <div className="min-w-0 flex-1">
                  <p
                    className="
                      font-mono text-[9px]
                      tracking-wider text-neutral-500
                    "
                  >
                    {layer.label}
                  </p>

                  <p
                    className="
                      mt-1 text-sm font-medium
                      text-neutral-200 sm:text-base
                    "
                  >
                    {layer.title}
                  </p>
                </div>

                <FiArrowRight
                  size={17}
                  aria-hidden="true"
                  className={
                    isActive
                      ? "shrink-0 text-white"
                      : "shrink-0 text-neutral-600"
                  }
                />
              </button>
            );
          })}
        </div>

        {/* Architecture details */}

        <motion.div
          key={selectedLayer.id}
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.3,
            ease: EASE,
          }}
          aria-live="polite"
          className="
            flex min-w-0 flex-col
            justify-center border-t
            border-[#252525] py-7

            lg:border-l lg:border-t-0
            lg:py-4 lg:pl-12
          "
        >
          <ActiveIcon
            size={46}
            aria-hidden="true"
            className="mb-6 text-neutral-400"
          />

          <p
            className="
              font-mono text-[11px]
              tracking-wider text-neutral-500
            "
          >
            LAYER / {selectedLayer.number}
          </p>

          <h3
            className="
              mt-3
              font-['Space_Grotesk',sans-serif]
              text-[clamp(26px,3vw,42px)]
              font-medium tracking-tight
            "
          >
            {selectedLayer.title}
          </h3>

          <p
            className="
              mt-4 max-w-[650px]
              text-[15px] leading-[1.85]
              text-neutral-400 sm:text-[17px]
            "
          >
            {selectedLayer.description}
          </p>

          <div className="mt-7">
            <p
              className="
                mb-4 font-mono text-[10px]
                tracking-wider text-neutral-500
              "
            >
              ASSOCIATED TECHNOLOGIES
            </p>

            <div className="flex flex-wrap gap-2">
              {selectedLayer.technologies.map(
                (technology) => (
                  <span
                    key={technology}
                    className="
                      border border-[#303030]
                      px-3 py-2 text-xs
                      text-neutral-300
                    "
                  >
                    {technology}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <p
        className="
          mt-5 font-mono text-[10px]
          leading-relaxed text-neutral-500
        "
      >
        CONCEPTUAL ARCHITECTURE — IMPLEMENTATION VARIES
        BY USE CASE.
      </p>
    </section>
  );
}

/* ========================================
   Model Ecosystem
======================================== */

function ModelEcosystem({ reducedMotion }) {
  return (
    <section
      aria-labelledby="model-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <SectionHeading
        id="model-heading"
        label="Foundation Model Ecosystem"
        description="A model-agnostic engineering approach. Model selection depends on application requirements, reasoning capabilities, latency, deployment constraints, privacy and operating costs."
        reducedMotion={reducedMotion}
      >
        Intelligence without model boundaries.
      </SectionHeading>

      <div
        className="
          mt-8 grid grid-cols-1
          gap-x-12 sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {MODEL_PROVIDERS.map((provider, index) => (
          <motion.a
            key={provider.name}
            {...getReveal(
              reducedMotion,
              (index % 3) * 0.08
            )}
            href={provider.url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group block min-w-0
              border-b border-[#252525]
              py-7

              focus-visible:outline-2
              focus-visible:outline-offset-4
            "
          >
            <p
              className="
                mb-4 font-mono text-[10px]
                tracking-wider text-neutral-500
              "
            >
              {provider.label}
            </p>

            <div className="flex items-center justify-between gap-3">
              <h3
                className="
                  font-['Space_Grotesk',sans-serif]
                  text-2xl font-medium
                  tracking-tight sm:text-[28px]
                "
              >
                {provider.name}
              </h3>

              <FiArrowUpRight
                size={18}
                aria-hidden="true"
                className="
                  shrink-0 text-neutral-500
                  transition-colors
                  group-hover:text-white
                "
              />
            </div>

            <p
              className="
                mt-1 text-[13px]
                font-medium text-neutral-300
              "
            >
              {provider.family}
            </p>

            <p
              className="
                mt-3 text-sm leading-[1.8]
                text-neutral-400
              "
            >
              {provider.description}
            </p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Technology Item
======================================== */

function TechnologyItem({ technology }) {
  const Icon = technology.icon;

  return (
    <div
      className="
        group flex min-w-0
        items-center gap-4
        border-b border-[#252525]
        py-5
      "
    >
      <div
        className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          text-neutral-400

          transition-colors duration-200
          group-hover:text-white
        "
      >
        {Icon ? (
          <Icon size={30} aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className="
              font-mono text-lg
              font-medium tracking-tight
            "
          >
            {technology.initials}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h3
          className="
            text-[15px] font-medium
            text-neutral-100
          "
        >
          {technology.name}
        </h3>

        <p
          className="
            mt-1 text-xs leading-relaxed
            text-neutral-400
          "
        >
          {technology.description}
        </p>
      </div>
    </div>
  );
}

/* ========================================
   Interactive Technology Stack
======================================== */

function AITechnologyStack({ reducedMotion }) {
  const [activeGroup, setActiveGroup] =
    useState("All");

  const filteredTechnologies =
    activeGroup === "All"
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter(
          (technology) =>
            technology.category === activeGroup
        );

  return (
    <section
      aria-labelledby="technology-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <SectionHeading
        id="technology-heading"
        label="AI Engineering Ecosystem"
        description="Models, frameworks, knowledge systems and infrastructure technologies selected according to the requirements of each AI application."
        reducedMotion={reducedMotion}
      >
        AI technology stack.
      </SectionHeading>

      {/* Category filters */}

      <div
        role="group"
        aria-label="Filter AI technologies"
        className="
          mt-8 flex flex-wrap items-center
          gap-x-7 gap-y-3
          border-b border-[#252525] pb-3
        "
      >
        {TECHNOLOGY_GROUPS.map((group) => {
          const isActive =
            activeGroup === group;

          return (
            <button
              key={group}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                setActiveGroup(group)
              }
              className={`
                relative cursor-pointer
                pb-2 text-[13px]
                font-medium
                transition-colors duration-200

                focus-visible:outline-2
                focus-visible:outline-offset-4

                ${
                  isActive
                    ? "text-white"
                    : "text-neutral-500 hover:text-neutral-200"
                }
              `}
            >
              {group}

              {isActive && (
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-x-0 bottom-0
                    h-px bg-neutral-200
                  "
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Technology count */}

      <p
        aria-live="polite"
        className="
          mt-5 font-mono text-[10px]
          tracking-wider text-neutral-500
        "
      >
        {String(
          filteredTechnologies.length
        ).padStart(2, "0")}{" "}
        TECHNOLOGIES
      </p>

      {/* Filtered technology results */}

      <motion.div
        key={activeGroup}
        initial={
          reducedMotion ? false : { opacity: 0 }
        }
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.25,
        }}
        className="
          mt-2 grid grid-cols-1
          gap-x-8

          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        "
      >
        {filteredTechnologies.map((technology) => (
          <TechnologyItem
            key={technology.name}
            technology={technology}
          />
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   AI Development Lifecycle
======================================== */

function AIEngineeringProcess({
  reducedMotion,
}) {
  return (
    <section
      aria-labelledby="process-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <SectionHeading
        id="process-heading"
        label="AI Development Lifecycle"
        description="From problem definition and data preparation to model integration, evaluation and production deployment."
        reducedMotion={reducedMotion}
      >
        From experimentation to execution.
      </SectionHeading>

      <ol
        className="
          mt-10 grid grid-cols-1
          gap-x-7 gap-y-9

          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-6
        "
      >
        {PROCESS.map((step, index) => (
          <motion.li
            key={step.number}
            {...getReveal(
              reducedMotion,
              index * 0.07
            )}
            className="
              relative min-w-0
              border-t border-[#353535]
              pt-5
            "
          >
            <span
              aria-hidden="true"
              className="
                absolute -top-px left-0
                h-[2px] w-8 bg-neutral-500
              "
            />

            <span
              className="
                font-mono text-4xl
                font-medium text-[#555555]
              "
            >
              {step.number}
            </span>

            <p
              className="
                mt-4 font-mono text-[9px]
                tracking-wider text-neutral-500
              "
            >
              {step.label}
            </p>

            <h3
              className="
                mt-2
                font-['Space_Grotesk',sans-serif]
                text-xl font-medium
              "
            >
              {step.title}
            </h3>

            <p
              className="
                mt-3 text-[13px]
                leading-[1.8] text-neutral-400
              "
            >
              {step.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ========================================
   Responsible AI Engineering
======================================== */

function ResponsibleAI({ reducedMotion }) {
  return (
    <section
      aria-labelledby="responsible-ai-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <div
        className="
          grid gap-10
          lg:grid-cols-[1fr_1.5fr]
          lg:gap-20
        "
      >
        <div>
          <SectionHeading
            id="responsible-ai-heading"
            label="Trustworthy AI Systems"
            reducedMotion={reducedMotion}
          >
            Intelligence with responsibility.
          </SectionHeading>

          <motion.p
            {...getReveal(reducedMotion, 0.15)}
            className="
              mt-5 max-w-[550px]
              text-[15px] leading-[1.85]
              text-neutral-400 sm:text-[17px]
            "
          >
            Building an AI application is not only
            about model capabilities. Reliability,
            security, data governance and measurable
            performance are essential engineering
            considerations.
          </motion.p>

          <a
            href="https://www.nist.gov/itl/ai-risk-management-framework"
            target="_blank"
            rel="noopener noreferrer"
            className="
              mt-6 inline-flex items-center gap-2
              text-sm text-neutral-400
              transition-colors hover:text-white
            "
          >
            NIST AI Risk Management Framework

            <FiArrowUpRight
              size={15}
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Engineering principles */}

        <div className="grid gap-8 sm:grid-cols-2">
          {AI_PRINCIPLES.map(
            (principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  key={principle.title}
                  {...getReveal(
                    reducedMotion,
                    (index % 2) * 0.1
                  )}
                >
                  <Icon
                    size={28}
                    aria-hidden="true"
                    className="mb-4 text-neutral-400"
                  />

                  <h3
                    className="
                      font-['Space_Grotesk',sans-serif]
                      text-xl font-medium
                      tracking-tight
                    "
                  >
                    {principle.title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm
                      leading-[1.8]
                      text-neutral-400
                    "
                  >
                    {principle.description}
                  </p>
                </motion.article>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}

/* ========================================
   AI Project Contact
======================================== */

function AIContact({ reducedMotion }) {
  return (
    <motion.section
      {...getReveal(reducedMotion)}
      aria-labelledby="ai-contact-heading"
      className="
        flex flex-col items-start
        justify-between gap-8
        border-t border-[#252525]

        py-10 sm:py-14
        lg:flex-row lg:items-center
      "
    >
      <div>
        <SectionLabel>
          Intelligent Product Development
        </SectionLabel>

        <h2
          id="ai-contact-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(28px,3.5vw,48px)]
            font-medium tracking-[-0.045em]
          "
        >
          Build what intelligence makes possible.
        </h2>

        <p
          className="
            mt-4 max-w-[750px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          From an initial AI concept to a fully
          engineered intelligent application,
          we explore the right technologies and
          architecture for your requirements.
        </p>
      </div>

      <AIProjectButton />
    </motion.section>
  );
}

/* ========================================
   Artificial Intelligence Page
======================================== */

export default function AI() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full bg-[#090909] text-[#F5F5F5]">
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-8 lg:px-16 xl:px-20
        "
      >
        <AIHero
          reducedMotion={reducedMotion}
        />

        <AICapabilities
          reducedMotion={reducedMotion}
        />

        <AIArchitecture
          reducedMotion={reducedMotion}
        />

        <ModelEcosystem
          reducedMotion={reducedMotion}
        />

        <AITechnologyStack
          reducedMotion={reducedMotion}
        />

        <AIEngineeringProcess
          reducedMotion={reducedMotion}
        />

        <ResponsibleAI
          reducedMotion={reducedMotion}
        />

        <AIContact
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiArrowRight,
  FiCpu,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiMessageSquare,
  FiActivity,
  FiEye,
  FiGlobe,
  FiServer,
  FiShield,
  FiCheckCircle,
  FiZap,
} from "react-icons/fi";

import {
  FaPython,
  FaDocker,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import "@fontsource-variable/manrope";

/* ========================================
   Configuration
======================================== */

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to explore AI solutions for my business."
  );

/* ========================================
   AI Capabilities
======================================== */

const CAPABILITIES = [
  {
    title: "Agentic AI",
    icon: FiGitBranch,
    description:
      "AI agents that coordinate tools, execute workflows and assist teams with complex business tasks.",
    technologies: [
      "Multi-Agent Systems",
      "Tool Calling",
      "MCP",
      "Human Oversight",
    ],
  },
  {
    title: "Business AI Automation",
    icon: FiZap,
    description:
      "Integrate intelligence into sales, marketing, customer support and operational workflows.",
    technologies: [
      "Workflow Automation",
      "API Integration",
      "Event-Driven Systems",
    ],
  },
  {
    title: "Enterprise Knowledge AI",
    icon: FiDatabase,
    description:
      "Connect organizational knowledge, documents and business data to intelligent search and AI assistants.",
    technologies: [
      "RAG",
      "Vector Search",
      "Embeddings",
      "Document Processing",
    ],
  },
  {
    title: "Generative AI",
    icon: FiMessageSquare,
    description:
      "Build intelligent applications powered by language models, reasoning systems and generative capabilities.",
    technologies: [
      "LLMs",
      "Context Engineering",
      "Model Routing",
    ],
  },
  {
    title: "Multimodal Intelligence",
    icon: FiEye,
    description:
      "Enable applications to interact through language, images, documents, audio and real-time voice.",
    technologies: [
      "Computer Vision",
      "Voice AI",
      "Speech Recognition",
      "Multimodal Models",
    ],
  },
  {
    title: "Machine Learning",
    icon: FiActivity,
    description:
      "Transform business data into predictions, intelligent recommendations and decision-support systems.",
    technologies: [
      "Predictive Analytics",
      "NLP",
      "Deep Learning",
      "Model Evaluation",
    ],
  },
];

/* ========================================
   Business Applications
======================================== */

const BUSINESS_APPLICATIONS = [
  {
    title: "Sales & Marketing",
    description:
      "Lead qualification, research, personalized outreach and marketing workflows.",
  },
  {
    title: "Customer Experience",
    description:
      "Conversational assistants, voice agents and intelligent customer support.",
  },
  {
    title: "Business Operations",
    description:
      "Document processing, internal workflows, reporting and task automation.",
  },
  {
    title: "Knowledge & Decision Support",
    description:
      "Internal knowledge assistants, data analysis and information retrieval.",
  },
];

/* ========================================
   AI Architecture
======================================== */

const ARCHITECTURE = [
  {
    id: "interface",
    title: "Application Layer",
    icon: FiGlobe,
    description:
      "User interfaces and business applications through which people interact with AI systems.",
    technologies: [
      "React",
      "REST APIs",
      "Voice Interfaces",
      "Web Applications",
    ],
  },
  {
    id: "orchestration",
    title: "Orchestration Layer",
    icon: FiGitBranch,
    description:
      "Coordinates AI agents, tool execution, workflow logic, application state and approval mechanisms.",
    technologies: [
      "LangGraph",
      "LangChain",
      "MCP",
      "Function Calling",
    ],
  },
  {
    id: "model",
    title: "Intelligence Layer",
    icon: FiCpu,
    description:
      "Provides reasoning, language generation, multimodal understanding and predictive intelligence.",
    technologies: [
      "Foundation Models",
      "LLMs",
      "Model Routing",
      "Local Inference",
    ],
  },
  {
    id: "knowledge",
    title: "Knowledge Layer",
    icon: FiDatabase,
    description:
      "Connects AI systems with business knowledge through retrieval, embeddings and contextual information.",
    technologies: [
      "RAG",
      "pgvector",
      "Qdrant",
      "Hybrid Search",
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure Layer",
    icon: FiServer,
    description:
      "Supports deployment, application security, persistence, monitoring and reliable system execution.",
    technologies: [
      "Docker",
      "PostgreSQL",
      "Redis",
      "Cloud Infrastructure",
    ],
  },
];

/* ========================================
   AI Technology Ecosystem
======================================== */

const TECHNOLOGY_GROUPS = [
  {
    title: "Foundation Models",
    icon: FiCpu,
    items: [
      ["OpenAI", "GPT"],
      ["Anthropic", "Claude"],
      ["Google DeepMind", "Gemini"],
      ["Meta", "Llama"],
      ["Mistral AI", "Mistral"],
      ["Groq", "Inference"],
    ],
  },
  {
    title: "AI Engineering",
    icon: FiGitBranch,
    items: [
      ["LangChain", "LLM applications"],
      ["LangGraph", "Agent orchestration"],
      ["MCP", "Context protocol"],
      ["Hugging Face", "Model ecosystem"],
      ["Ollama", "Local inference"],
    ],
  },
  {
    title: "Machine Learning",
    icon: FiActivity,
    items: [
      ["PyTorch", "Deep learning"],
      ["TensorFlow", "Machine learning"],
      ["Scikit-learn", "Predictive ML"],
      ["MLflow", "Model lifecycle"],
    ],
  },
  {
    title: "Knowledge Systems",
    icon: FiDatabase,
    items: [
      ["Qdrant", "Vector database"],
      ["pgvector", "Vector search"],
      ["Chroma", "Embeddings"],
      ["FAISS", "Similarity search"],
    ],
  },
  {
    title: "Infrastructure",
    icon: FiServer,
    items: [
      ["PostgreSQL", "Data persistence"],
      ["Redis", "Caching and state"],
      ["Docker", "Containerization", FaDocker],
    ],
  },
  {
    title: "Application Engineering",
    icon: FiLayers,
    items: [
      ["Python", "AI engineering", FaPython],
      ["FastAPI", "AI services"],
      ["Node.js", "Backend services", FaNodeJs],
      ["React", "User interfaces", FaReact],
    ],
  },
];

const AI_PRINCIPLES = [
  "Model Evaluation",
  "Data Privacy",
  "Human Oversight",
  "AI Security",
  "Observability",
  "Inference Optimization",
];

/* ========================================
   Lightweight Animation
======================================== */

function reveal(reducedMotion, delay = 0, inView = false) {
  if (reducedMotion) {
    return { initial: false };
  }

  const visible = { opacity: 1, y: 0 };

  return {
    initial: { opacity: 0, y: 10 },

    ...(inView
      ? {
          whileInView: visible,
          viewport: {
            once: true,
            amount: 0.1,
          },
        }
      : {
          animate: visible,
        }),

    transition: {
      duration: 0.45,
      delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Shared Section Components
======================================== */

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-px w-6 shrink-0 bg-[#A9DCE6]"
      />

      <span
        className="
          text-[10px] font-medium uppercase
          tracking-[0.16em] text-[#A9DCE6]
          sm:text-[11px]
        "
      >
        {children}
      </span>
    </div>
  );
}

function SectionHeading({
  id,
  label,
  children,
  description,
}) {
  return (
    <div className="max-w-[900px]">
      <SectionLabel>{label}</SectionLabel>

      <h2
        id={id}
        className="
          mt-4
          text-[clamp(28px,3.5vw,52px)]
          font-normal leading-[1.15]
          tracking-[-0.045em]
          text-[#F2F5F6] text-balance
        "
      >
        {children}
      </h2>

      {description && (
        <p
          className="
            mt-3 max-w-[750px]
            text-[14px] leading-[1.8]
            text-[#A1ADB3] sm:text-[16px]
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* ========================================
   CTA Button
======================================== */

function ProjectButton({
  children = "Explore AI for your business",
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex min-h-12 w-fit
        max-w-full items-center justify-center
        gap-4 rounded-full

        bg-[#B2E2EB] px-5 py-3
        text-[13px] font-semibold text-[#101619]

        transition-colors duration-200
        hover:bg-[#D0EFF4]

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#B2E2EB]

        sm:px-6
      "
    >
      {children}

      <FiArrowUpRight
        size={18}
        aria-hidden="true"
        className="
          shrink-0 transition-[translate]
          duration-200

          motion-safe:group-hover:-translate-y-0.5
          motion-safe:group-hover:translate-x-0.5

          motion-reduce:transition-none
        "
      />
    </a>
  );
}

/* ========================================
   Intelligence Network Configuration
======================================== */

const NETWORK_NODES = [
  { x: 200, y: 42, label: "DATA" },
  { x: 328, y: 112, label: "LLM" },
  { x: 328, y: 268, label: "RAG" },
  { x: 200, y: 338, label: "TOOLS" },
  { x: 72, y: 268, label: "ML" },
  { x: 72, y: 112, label: "AGENTS" },
];

/* ========================================
   Lightweight Intelligence Illustration
======================================== */

function IntelligenceNetwork() {
  return (
    <div
      className="
        pointer-events-none mx-auto
        w-full max-w-[360px]
        select-none

        sm:max-w-[400px]
        lg:max-w-[440px]
      "
    >
      <svg
        viewBox="0 0 400 390"
        aria-hidden="true"
        className="block h-auto w-full"
      >
        {/* Network Geometry */}

        {[65, 100, 135, 170].map((radius) => (
          <circle
            key={radius}
            cx="200"
            cy="190"
            r={radius}
            fill="none"
            stroke="#29363C"
            strokeWidth="0.8"
          />
        ))}

        {/* Axes */}

        <path
          d="M20 190H380 M200 10V370"
          fill="none"
          stroke="#29363C"
          strokeWidth="0.7"
          strokeDasharray="4 5"
        />

        {/* Hexagonal Structure */}

        <path
          d="
            M200 42
            L328 112
            L328 268
            L200 338
            L72 268
            L72 112Z
          "
          fill="none"
          stroke="#496069"
          strokeWidth="0.8"
        />

        {/* Network Connections */}

        {NETWORK_NODES.map((node) => (
          <line
            key={node.label}
            x1="200"
            y1="190"
            x2={node.x}
            y2={node.y}
            stroke="#82969F"
            strokeWidth="1"
            strokeDasharray="4 5"
          />
        ))}

        {/* Network Nodes */}

        {NETWORK_NODES.map((node) => (
          <g key={node.label}>
            <circle
              cx={node.x}
              cy={node.y}
              r="29"
              fill="#141B1F"
              stroke="#496069"
            />

            <circle
              cx={node.x}
              cy={node.y}
              r="24"
              fill="none"
              stroke="#29363C"
            />

            <text
              x={node.x}
              y={node.y + 3.5}
              textAnchor="middle"
              fontSize="9"
              fontWeight="500"
              letterSpacing="0.8"
              fill="#B2E2EB"
            >
              {node.label}
            </text>
          </g>
        ))}

        {/* Intelligence Core */}

        <circle
          cx="200"
          cy="190"
          r="52"
          fill="#182126"
          stroke="#82969F"
        />

        <circle
          cx="200"
          cy="190"
          r="44"
          fill="none"
          stroke="#496069"
        />

        <path
          d="
            M200 158
            Q200 190 232 190
            Q200 190 200 222
            Q200 190 168 190
            Q200 190 200 158Z
          "
          fill="#B2E2EB"
        />

        <text
          x="200"
          y="260"
          textAnchor="middle"
          fontSize="9"
          letterSpacing="1.8"
          fill="#A1ADB3"
        >
          INTELLIGENCE CORE
        </text>
      </svg>
    </div>
  );
}

/* ========================================
   AI Hero
======================================== */

function AIHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="ai-heading"
      className="py-10 sm:py-14 lg:py-16"
    >
      <motion.div {...reveal(reducedMotion)}>
        <SectionLabel>
          Solutions / Artificial Intelligence
        </SectionLabel>
      </motion.div>

      <div
        className="
          mt-6 grid items-center gap-7
          lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]
          lg:gap-12 xl:gap-16
        "
      >
        <motion.div
          {...reveal(reducedMotion, 0.05)}
          className="min-w-0"
        >
          <h1
            id="ai-heading"
            className="
              max-w-[850px]
              text-[clamp(34px,4.5vw,72px)]
              font-normal leading-[1.12]
              tracking-[-0.05em]
              text-[#F2F5F6] text-balance
            "
          >
            Engineering intelligence.{" "}

            <span className="block text-[#B2E2EB]">
              Enabling businesses.
            </span>
          </h1>

          <p
            className="
              mt-5 max-w-[650px]
              text-[15px] leading-[1.8]
              tracking-[-0.01em]
              text-[#A1ADB3]

              sm:text-[16px]
              xl:text-[18px]
            "
          >
            We help businesses become AI-enabled
            through intelligent agents, knowledge
            systems, automation and AI-native
            digital products.
          </p>

          <div className="mt-6">
            <ProjectButton />
          </div>
        </motion.div>

        <motion.div
          {...reveal(reducedMotion, 0.1)}
          className="min-w-0"
        >
          <IntelligenceNetwork />
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================
   AI Capability
======================================== */

function CapabilityItem({ item }) {
  const Icon = item.icon;

  return (
    <article
      className="
        group min-w-0
        border-t border-[#29363C]
        pt-5 pb-2

        transition-colors duration-200
        hover:border-[#A9DCE6]
      "
    >
      <Icon
        size={34}
        strokeWidth={1.4}
        aria-hidden="true"
        className="
          mb-4 text-[#82969F]

          transition-[color,translate]
          duration-250

          group-hover:text-[#B2E2EB]
          motion-safe:group-hover:-translate-y-1

          motion-reduce:transition-none
        "
      />

      <h3
        className="
          text-[18px] font-semibold
          leading-snug tracking-[-0.025em]
          text-[#E3E8EB]

          sm:text-[20px]
        "
      >
        {item.title}
      </h3>

      <p
        className="
          mt-3 text-[14px]
          leading-[1.75] text-[#A1ADB3]
          xl:text-[15px]
        "
      >
        {item.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {item.technologies.map((technology) => (
          <li
            key={technology}
            className="
              rounded border border-[#29363C]
              px-2.5 py-1.5

              text-[11px] leading-relaxed
              text-[#B9C4CA]
            "
          >
            {technology}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ========================================
   AI Engineering Capabilities
======================================== */

function AICapabilities({ reducedMotion }) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div
        {...reveal(reducedMotion, 0, true)}
      >
        <SectionHeading
          id="capabilities-heading"
          label="AI Engineering"
        >
          Intelligence across{" "}

          <span className="text-[#B2E2EB]">
            business systems.
          </span>
        </SectionHeading>
      </motion.div>

      <motion.div
        {...reveal(reducedMotion, 0.05, true)}
        className="
          mt-8 grid grid-cols-1
          gap-x-7 gap-y-7

          sm:grid-cols-2
          lg:grid-cols-3
          lg:gap-x-10 lg:gap-y-9
        "
      >
        {CAPABILITIES.map((item) => (
          <CapabilityItem
            key={item.title}
            item={item}
          />
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   AI Business Enablement
======================================== */

function BusinessEnablement({ reducedMotion }) {
  return (
    <motion.section
      {...reveal(reducedMotion, 0, true)}
      aria-labelledby="business-heading"
      className="
        grid gap-8

        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14

        lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]
        lg:gap-12 xl:gap-20
      "
    >
      <SectionHeading
        id="business-heading"
        label="AI Enablement"
        description="Applying artificial intelligence where it can deliver measurable operational value."
      >
        Making businesses{" "}

        <span className="block text-[#B2E2EB]">
          AI-enabled.
        </span>
      </SectionHeading>

      <div className="grid gap-6 sm:grid-cols-2">
        {BUSINESS_APPLICATIONS.map((item) => (
          <article
            key={item.title}
            className="
              min-w-0 border-t
              border-[#29363C] pt-4
            "
          >
            <h3
              className="
                text-[17px] font-semibold
                tracking-[-0.025em]
                text-[#E3E8EB]
              "
            >
              {item.title}
            </h3>

            <p
              className="
                mt-2 text-[14px]
                leading-[1.75] text-[#A1ADB3]
              "
            >
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </motion.section>
  );
}

/* ========================================
   Interactive AI Architecture
======================================== */

function AIArchitecture({ reducedMotion }) {
  const [activeLayer, setActiveLayer] =
    useState("orchestration");

  const selectedLayer =
    ARCHITECTURE.find(
      (item) => item.id === activeLayer
    ) || ARCHITECTURE[0];

  const ActiveIcon = selectedLayer.icon;

  return (
    <section
      aria-labelledby="architecture-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div
        {...reveal(reducedMotion, 0, true)}
      >
        <SectionHeading
          id="architecture-heading"
          label="Systems Architecture"
          description="AI applications are interconnected systems, not just language model integrations."
        >
          Beyond a{" "}

          <span className="text-[#B2E2EB]">
            language model.
          </span>
        </SectionHeading>
      </motion.div>

      <div
        className="
          mt-8 grid gap-6

          lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]
          lg:gap-12
        "
      >
        {/* Layer Controls */}

        <div
          role="group"
          aria-label="Explore AI architecture"
          className="space-y-2"
        >
          {ARCHITECTURE.map((layer, index) => {
            const Icon = layer.icon;

            const isActive =
              activeLayer === layer.id;

            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="architecture-details"
                onClick={() => setActiveLayer(layer.id)}
                className={`
                  group flex min-h-14 w-full
                  cursor-pointer items-center
                  gap-3 rounded-lg border

                  px-4 py-3 text-left

                  transition-colors duration-200

                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#B2E2EB]

                  ${
                    isActive
                      ? "border-[#82969F] bg-[#20292E]"
                      : "border-[#29363C] hover:bg-[#182126]"
                  }
                `}
              >
                <span
                  className="
                    font-mono text-[11px]
                    text-[#82969F]
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Icon
                  size={20}
                  aria-hidden="true"
                  className="
                    shrink-0 text-[#A9DCE6]
                  "
                />

                <span
                  className="
                    min-w-0 flex-1
                    text-[13px] font-medium
                    text-[#E3E8EB]

                    sm:text-[14px]
                  "
                >
                  {layer.title}
                </span>

                <FiArrowRight
                  size={16}
                  aria-hidden="true"
                  className={`
                    shrink-0
                    transition-colors duration-200

                    ${
                      isActive
                        ? "text-[#B2E2EB]"
                        : "text-[#82969F]"
                    }
                  `}
                />
              </button>
            );
          })}
        </div>

        {/* Selected Layer */}

        <div
          id="architecture-details"
          aria-live="polite"
          className="
            flex min-h-[250px] min-w-0
            flex-col justify-center

            rounded-lg border border-[#29363C]
            bg-[#141B1F]

            p-5 sm:p-7 lg:p-8
          "
        >
          <motion.div
            key={selectedLayer.id}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 5 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.2,
            }}
          >
            <ActiveIcon
              size={38}
              aria-hidden="true"
              className="mb-5 text-[#A9DCE6]"
            />

            <h3
              className="
                text-[clamp(24px,2.8vw,38px)]
                font-normal leading-[1.2]
                tracking-[-0.04em]

                text-[#F2F5F6]
              "
            >
              {selectedLayer.title}
            </h3>

            <p
              className="
                mt-3 max-w-[550px]
                text-[14px] leading-[1.8]
                text-[#A1ADB3]
                sm:text-[15px]
              "
            >
              {selectedLayer.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {selectedLayer.technologies.map(
                (technology) => (
                  <li
                    key={technology}
                    className="
                      rounded-md
                      border border-[#35474E]
                      px-3 py-2

                      text-[11px]
                      text-[#B2E2EB]
                    "
                  >
                    {technology}
                  </li>
                )
              )}
            </ul>
          </motion.div>
        </div>
      </div>

      <p
        className="
          mt-4 text-[11px]
          leading-relaxed text-[#82969F]
        "
      >
        Conceptual architecture. Implementation varies
        according to business requirements.
      </p>
    </section>
  );
}

/* ========================================
   Technology Category
======================================== */

function TechnologyCategory({ group }) {
  const GroupIcon = group.icon;

  return (
    <div className="min-w-0">
      <div className="mb-4 flex items-center gap-3">
        <GroupIcon
          size={19}
          aria-hidden="true"
          className="shrink-0 text-[#A9DCE6]"
        />

        <h3
          className="
            text-[16px] font-semibold
            tracking-[-0.02em]
            text-[#E3E8EB]
          "
        >
          {group.title}
        </h3>
      </div>

      <ul className="flex flex-wrap gap-2">
        {group.items.map(([name, description, Icon]) => (
          <li
            key={name}
            title={description}
            className="
              group flex min-w-0
              items-center gap-2

              rounded-md border border-[#29363C]
              px-3 py-2.5

              transition-colors duration-200

              hover:border-[#496069]
              hover:bg-[#182126]
            "
          >
            {Icon ? (
              <Icon
                size={17}
                aria-hidden="true"
                className="shrink-0 text-[#A9DCE6]"
              />
            ) : (
              <span
                aria-hidden="true"
                className="
                  h-1.5 w-1.5 shrink-0
                  rounded-full bg-[#82969F]
                "
              />
            )}

            <span
              className="
                text-[12px] font-medium
                leading-relaxed text-[#C9D3D8]
              "
            >
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ========================================
   AI Technology Stack
======================================== */

function TechnologyStack({ reducedMotion }) {
  return (
    <section
      aria-labelledby="technology-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div
        {...reveal(reducedMotion, 0, true)}
      >
        <SectionHeading
          id="technology-heading"
          label="AI Technology Ecosystem"
          description="A model-agnostic approach to AI engineering, with technologies selected around accuracy, latency, security, privacy and operational cost."
        >
          Intelligence without{" "}

          <span className="text-[#B2E2EB]">
            model boundaries.
          </span>
        </SectionHeading>
      </motion.div>

      <motion.div
        {...reveal(reducedMotion, 0.05, true)}
        className="
          mt-8 grid grid-cols-1
          gap-x-8 gap-y-8

          sm:grid-cols-2
          lg:grid-cols-3
          lg:gap-y-10
        "
      >
        {TECHNOLOGY_GROUPS.map((group) => (
          <TechnologyCategory
            key={group.title}
            group={group}
          />
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   Responsible AI & Contact
======================================== */

function AIContact({ reducedMotion }) {
  return (
    <motion.section
      {...reveal(reducedMotion, 0, true)}
      aria-labelledby="ai-contact-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12
      "
    >
      {/* Responsible AI */}

      <div
        className="
          mb-8 flex flex-col gap-5

          lg:flex-row lg:items-center
          lg:justify-between
        "
      >
        <div className="flex items-center gap-3">
          <FiShield
            size={24}
            aria-hidden="true"
            className="shrink-0 text-[#A9DCE6]"
          />

          <h3
            className="
              text-[16px] font-semibold
              text-[#E3E8EB]
            "
          >
            Responsible AI Engineering
          </h3>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-3">
          {AI_PRINCIPLES.map((principle) => (
            <li
              key={principle}
              className="
                flex items-center gap-2
                text-[12px] text-[#A1ADB3]
              "
            >
              <FiCheckCircle
                size={14}
                aria-hidden="true"
                className="shrink-0 text-[#A9DCE6]"
              />

              {principle}
            </li>
          ))}
        </ul>
      </div>

      {/* Project CTA */}

      <div
        className="
          flex flex-col items-start
          justify-between gap-6

          border-t border-[#29363C] pt-8

          lg:flex-row lg:items-center
        "
      >
        <div>
          <h2
            id="ai-contact-heading"
            className="
              text-[clamp(28px,3.5vw,48px)]
              font-normal leading-[1.15]
              tracking-[-0.045em]

              text-[#F2F5F6]
            "
          >
            Build what{" "}

            <span className="text-[#B2E2EB]">
              intelligence makes possible.
            </span>
          </h2>

          <p
            className="
              mt-3 max-w-[650px]
              text-[14px] leading-[1.8]
              text-[#A1ADB3]

              sm:text-[16px]
            "
          >
            Discover how AI can improve your operations,
            products and business capabilities.
          </p>
        </div>

        <ProjectButton>
          Discuss an AI project
        </ProjectButton>
      </div>
    </motion.section>
  );
}

/* ========================================
   Main AI Page
======================================== */

export default function AI() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="
        w-full bg-[#101619]
        text-[#F2F5F6]
        font-['Manrope_Variable',sans-serif]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1800px]
          px-5 sm:px-8
          lg:px-12 xl:px-16
        "
      >
        <AIHero
          reducedMotion={reducedMotion}
        />

        <AICapabilities
          reducedMotion={reducedMotion}
        />

        <BusinessEnablement
          reducedMotion={reducedMotion}
        />

        <AIArchitecture
          reducedMotion={reducedMotion}
        />

        <TechnologyStack
          reducedMotion={reducedMotion}
        />

        <AIContact
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
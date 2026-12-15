import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiCpu,
  FiZap,
  FiLayers,
  FiGitMerge,
  FiDatabase,
  FiCloud,
  FiCode,
  FiTerminal,
  FiServer,
} from "react-icons/fi";

import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaAws,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiFastapi,
  SiExpress,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiHuggingface,
  SiVercel,
} from "react-icons/si";

import "@fontsource-variable/manrope";

/* ========================================
   Configuration
======================================== */

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss technology and AI solutions for my business."
  );

/* ========================================
   Technology Enablement
======================================== */

const ENABLEMENTS = [
  {
    title: "AI Enablement",
    icon: FiCpu,
    description:
      "Integrate AI agents, intelligent assistants, language models and knowledge systems into business operations.",
  },
  {
    title: "Business Automation",
    icon: FiZap,
    description:
      "Automate sales, marketing, customer support, data processing and repetitive operational workflows.",
  },
  {
    title: "Digital Product Engineering",
    icon: FiLayers,
    description:
      "Engineer SaaS platforms, web applications, mobile experiences and intelligent digital products.",
  },
  {
    title: "Systems Integration",
    icon: FiGitMerge,
    description:
      "Connect existing applications, APIs, CRM platforms and business tools into unified ecosystems.",
  },
  {
    title: "Data & Intelligence",
    icon: FiDatabase,
    description:
      "Transform business data into actionable insights through analytics, intelligent search and data engineering.",
  },
  {
    title: "Cloud & Infrastructure",
    icon: FiCloud,
    description:
      "Build cloud-ready infrastructure, scalable backend systems and automated deployment workflows.",
  },
];

/* ========================================
   Technology Stack
======================================== */

const TECHNOLOGY_STACK = [
  {
    title: "Languages",
    icon: FiCode,
    technologies: [
      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        name: "TypeScript",
        icon: SiTypescript,
        color: "#3178C6",
      },
      {
        name: "Python",
        icon: FaPython,
        color: "#79A9D1",
      },
    ],
  },
  {
    title: "Frontend",
    icon: FiLayers,
    technologies: [
      {
        name: "React",
        icon: FaReact,
        color: "#61DAFB",
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        color: "#F2F5F6",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#38BDF8",
      },
    ],
  },
  {
    title: "Backend",
    icon: FiServer,
    technologies: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "#83CD29",
      },
      {
        name: "Express",
        icon: SiExpress,
        color: "#E3E8EB",
      },
      {
        name: "FastAPI",
        icon: SiFastapi,
        color: "#009688",
      },
    ],
  },
  {
    title: "AI & Intelligence",
    icon: FiCpu,
    technologies: [
 
      {
        name: "Hugging Face",
        icon: SiHuggingface,
        color: "#FFD21E",
      },
      {
        name: "LLMs",
        icon: FiCpu,
        color: "#A9DCE6",
      },
      {
        name: "AI Agents",
        icon: FiZap,
        color: "#A9DCE6",
      },
      {
        name: "RAG",
        icon: FiDatabase,
        color: "#A9DCE6",
      },
    ],
  },
  {
    title: "Data & Storage",
    icon: FiDatabase,
    technologies: [
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        color: "#699EC8",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
      },
      {
        name: "Redis",
        icon: SiRedis,
        color: "#DC6666",
      },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: FiTerminal,
    technologies: [
      {
        name: "AWS",
        icon: FaAws,
        color: "#FF9900",
      },
      {
        name: "Docker",
        icon: FaDocker,
        color: "#2496ED",
      },
      {
        name: "Git",
        icon: FaGitAlt,
        color: "#F05032",
      },
      {
        name: "Vercel",
        icon: SiVercel,
        color: "#F2F5F6",
      },
    ],
  },
];

/* ========================================
   Lightweight Animation
======================================== */

function reveal(reducedMotion, delay = 0, inView = false) {
  if (reducedMotion) {
    return { initial: false };
  }

  const visible = {
    opacity: 1,
    y: 0,
  };

  return {
    initial: {
      opacity: 0,
      y: 12,
    },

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
      duration: 0.5,
      delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Section Label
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

/* ========================================
   Project Button
======================================== */

function ProjectButton({
  children = "Discuss your business",
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex min-h-12 w-fit
        max-w-full items-center
        justify-center gap-5

        rounded-full bg-[#B2E2EB]
        px-5 py-3

        text-[13px] font-semibold
        text-[#101619]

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
          shrink-0
          transition-[translate] duration-200

          motion-safe:group-hover:-translate-y-0.5
          motion-safe:group-hover:translate-x-0.5

          motion-reduce:transition-none
        "
      />
    </a>
  );
}

/* ========================================
   Technology Enablement Hero
======================================== */

function SoftwareHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="software-heading"
      className="py-10 sm:py-14 lg:py-20"
    >
      <motion.div {...reveal(reducedMotion)}>
        <SectionLabel>
          Solutions / Technology Enablement
        </SectionLabel>
      </motion.div>

      <div
        className="
          mt-6 grid items-center gap-7

          lg:grid-cols-[1.2fr_1fr]
          lg:gap-14

          xl:gap-20
        "
      >
        {/* Heading */}

        <motion.div
          {...reveal(reducedMotion, 0.05)}
          className="min-w-0"
        >
          <h1
            id="software-heading"
            className="
              max-w-[850px]

              text-[clamp(34px,4.5vw,72px)]
              font-normal leading-[1.12]
              tracking-[-0.05em]

              text-[#F2F5F6]
              text-balance
            "
          >
            Enabling businesses{" "}

            <span className="block text-[#B2E2EB]">
              through technology.
            </span>
          </h1>
        </motion.div>

        {/* Introduction */}

        <motion.div
          {...reveal(reducedMotion, 0.12)}
          className="min-w-0 max-w-[600px]"
        >
          <p
            className="
              text-[15px] leading-[1.8]
              tracking-[-0.01em]
              text-[#A1ADB3]

              sm:text-[16px]
              xl:text-[18px]
            "
          >
            We help businesses adopt artificial
            intelligence, automate operations,
            modernize existing systems and build
            intelligent digital products through
            software engineering.
          </p>

          <div className="mt-6">
            <ProjectButton />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================
   Individual Enablement
======================================== */

function EnablementItem({ item }) {
  const Icon = item.icon;

  return (
    <article
      className="
        group min-w-0
        border-t border-[#29363C]

        pt-5 pb-3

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
          duration-250 ease-out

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

          transition-colors duration-200
          group-hover:text-[#B2E2EB]

          sm:text-[20px]
        "
      >
        {item.title}
      </h3>

      <p
        className="
          mt-3 max-w-[400px]

          text-[14px] font-normal
          leading-[1.75]
          text-[#A1ADB3]

          xl:text-[15px]
        "
      >
        {item.description}
      </p>
    </article>
  );
}

/* ========================================
   Business Technology Enablement
======================================== */

function BusinessEnablement({ reducedMotion }) {
  return (
    <section
      aria-labelledby="enablement-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div
        {...reveal(reducedMotion, 0, true)}
      >
        <SectionLabel>
          Business Transformation
        </SectionLabel>

        <h2
          id="enablement-heading"
          className="
            mt-4

            text-[clamp(28px,3.5vw,52px)]
            font-normal leading-[1.15]
            tracking-[-0.045em]

            text-[#F2F5F6]
          "
        >
          What we enable.
        </h2>
      </motion.div>

      <motion.div
        {...reveal(reducedMotion, 0.06, true)}
        className="
          mt-8 grid grid-cols-1

          gap-x-7 gap-y-6

          sm:grid-cols-2

          lg:grid-cols-3
          lg:gap-x-10 lg:gap-y-8
        "
      >
        {ENABLEMENTS.map((item) => (
          <EnablementItem
            key={item.title}
            item={item}
          />
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   Technology Item
======================================== */

function TechnologyItem({ technology }) {
  const Icon = technology.icon;

  return (
    <li
      className="
        group flex min-w-0
        items-center gap-2.5

        rounded-md
        border border-[#29363C]

        px-3 py-2.5

        transition-colors duration-200

        hover:border-[#496069]
        hover:bg-[#182126]
      "
    >
      <Icon
        size={19}
        aria-hidden="true"
        style={{ color: technology.color }}
        className="
          shrink-0

          transition-[scale] duration-200

          motion-safe:group-hover:scale-110
          motion-reduce:transition-none
        "
      />

      <span
        className="
          text-[12px] font-medium
          leading-relaxed

          text-[#C9D3D8]

          sm:text-[13px]
        "
      >
        {technology.name}
      </span>
    </li>
  );
}

/* ========================================
   Technology Category
======================================== */

function TechnologyCategory({ category }) {
  const Icon = category.icon;

  return (
    <div className="min-w-0">
      <div className="mb-4 flex items-center gap-3">
        <Icon
          size={19}
          aria-hidden="true"
          className="shrink-0 text-[#A9DCE6]"
        />

        <h3
          className="
            text-[15px] font-semibold
            tracking-[-0.02em]
            text-[#E3E8EB]

            sm:text-[16px]
          "
        >
          {category.title}
        </h3>
      </div>

      <ul className="flex flex-wrap gap-2">
        {category.technologies.map((technology) => (
          <TechnologyItem
            key={technology.name}
            technology={technology}
          />
        ))}
      </ul>
    </div>
  );
}

/* ========================================
   Technology Stack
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
        className="
          grid items-end gap-5

          lg:grid-cols-[1fr_1fr]
          lg:gap-12
        "
      >
        <div>
          <SectionLabel>
            Engineering Ecosystem
          </SectionLabel>

          <h2
            id="technology-heading"
            className="
              mt-4

              text-[clamp(28px,3.5vw,52px)]
              font-normal leading-[1.15]
              tracking-[-0.045em]

              text-[#F2F5F6]
            "
          >
            Technologies{" "}

            <span className="text-[#B2E2EB]">
              we build with.
            </span>
          </h2>
        </div>

        <p
          className="
            max-w-[550px]

            text-[14px] leading-[1.8]
            text-[#A1ADB3]

            sm:text-[16px]
          "
        >
          We select technologies around business
          requirements, performance, security and
          long-term scalability, rather than
          limiting solutions to a single stack.
        </p>
      </motion.div>

      <motion.div
        {...reveal(reducedMotion, 0.06, true)}
        className="
          mt-8 grid grid-cols-1

          gap-x-8 gap-y-8

          sm:grid-cols-2

          lg:mt-10
          lg:grid-cols-3
          lg:gap-y-10

          xl:gap-x-12
        "
      >
        {TECHNOLOGY_STACK.map((category) => (
          <TechnologyCategory
            key={category.title}
            category={category}
          />
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   Technology Consultation
======================================== */

function SoftwareContact({ reducedMotion }) {
  return (
    <motion.section
      {...reveal(reducedMotion, 0, true)}
      aria-labelledby="contact-heading"
      className="
        flex flex-col items-start
        justify-between gap-6

        border-t border-[#29363C]

        py-9 sm:py-12

        lg:flex-row
        lg:items-center
      "
    >
      <div>
        <h2
          id="contact-heading"
          className="
            text-[clamp(26px,3vw,44px)]
            font-normal leading-[1.2]
            tracking-[-0.045em]

            text-[#F2F5F6]
          "
        >
          Build a more{" "}

          <span className="text-[#B2E2EB]">
            intelligent business.
          </span>
        </h2>

        <p
          className="
            mt-3 text-[14px]
            leading-relaxed text-[#A1ADB3]

            sm:text-[16px]
          "
        >
          Explore where technology and AI can
          create value in your business.
        </p>
      </div>

      <ProjectButton>
        Let's discuss
      </ProjectButton>
    </motion.section>
  );
}

/* ========================================
   Main Custom Software Page
======================================== */

export default function CustomSoftware() {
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
        <SoftwareHero
          reducedMotion={reducedMotion}
        />

        <BusinessEnablement
          reducedMotion={reducedMotion}
        />

        <TechnologyStack
          reducedMotion={reducedMotion}
        />

        <SoftwareContact
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
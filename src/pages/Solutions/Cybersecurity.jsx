import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiCrosshair,
  FiTerminal,
  FiGlobe,
  FiCloud,
  FiShield,
  FiLock,
  FiCode,
  FiCheckCircle,
} from "react-icons/fi";

import {
  SiKalilinux,
  SiPython,
  SiWireshark,
  SiLinux,
  SiDocker,
} from "react-icons/si";

import "@fontsource-variable/manrope";

/* ========================================
   Configuration
======================================== */

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss cybersecurity solutions for my business."
  );

/* ========================================
   Security Capabilities
======================================== */

const CAPABILITIES = [
  {
    title: "Red Team Operations",
    icon: FiCrosshair,
    description:
      "Evaluate organizational resilience through authorized adversary emulation and security control validation.",
    areas: [
      "Adversary Emulation",
      "Threat-Informed Assessments",
      "Detection Validation",
    ],
  },
  {
    title: "Penetration Testing",
    icon: FiTerminal,
    description:
      "Identify, validate and prioritize vulnerabilities across applications and digital infrastructure.",
    areas: [
      "Web & API Security",
      "Network Security",
      "Mobile Security",
    ],
  },
  {
    title: "Attack Surface Management",
    icon: FiGlobe,
    description:
      "Understand digital exposure and identify weaknesses across authorized business assets.",
    areas: [
      "OSINT",
      "Asset Discovery",
      "Exposure Assessment",
    ],
  },
  {
    title: "Identity & Access Security",
    icon: FiLock,
    description:
      "Strengthen authentication, authorization and identity infrastructure against unauthorized access.",
    areas: [
      "Active Directory",
      "IAM Assessment",
      "Privilege Management",
    ],
  },
  {
    title: "Cloud & Infrastructure Security",
    icon: FiCloud,
    description:
      "Evaluate cloud environments, containers and deployment infrastructure for security risks.",
    areas: [
      "Cloud Configuration",
      "Container Security",
      "Infrastructure Hardening",
    ],
  },
  {
    title: "Detection & Defense",
    icon: FiShield,
    description:
      "Improve security visibility, detection capabilities and organizational response readiness.",
    areas: [
      "Purple Teaming",
      "SIEM & EDR Validation",
      "Detection Engineering",
    ],
  },
];

/* ========================================
   Security Frameworks
======================================== */

const FRAMEWORKS = [
  {
    name: "MITRE ATT&CK",
    description: "Adversary behavior and threat modeling",
    url: "https://attack.mitre.org/",
  },
  {
    name: "OWASP WSTG",
    description: "Web application security testing",
    url: "https://wstg.owasp.org/",
  },
  {
    name: "OWASP ASVS",
    description: "Application security verification",
    url: "https://asvs.owasp.org/",
  },
  {
    name: "NIST SP 800-115",
    description: "Technical security assessment guidance",
    url: "https://csrc.nist.gov/pubs/sp/800/115/final",
  },
  {
    name: "PTES",
    description: "Penetration testing methodology",
    url: "https://www.pentest-standard.org/",
  },
  {
    name: "CVSS",
    description: "Vulnerability severity assessment",
    url: "https://www.first.org/cvss/",
  },
];

/* ========================================
   Security Technology Stack
======================================== */

const CATEGORIES = [
  "All",
  "Offensive",
  "Application",
  "Network",
  "Research",
  "Engineering",
];

const TOOLS = [
  {
    name: "Kali Linux",
    category: "Offensive",
    icon: SiKalilinux,
    color: "#76A9D5",
  },
  {
    name: "Metasploit",
    category: "Offensive",
    initials: "MSF",
  },
  {
    name: "BloodHound",
    category: "Offensive",
    initials: "BH",
  },
  {
    name: "Burp Suite",
    category: "Application",
    initials: "BS",
    color: "#E5A477",
  },
  {
    name: "OWASP ZAP",
    category: "Application",
    initials: "ZAP",
  },
  {
    name: "Semgrep",
    category: "Application",
    icon: FiCode,
  },
  {
    name: "Trivy",
    category: "Application",
    initials: "TR",
  },
  {
    name: "Nmap",
    category: "Network",
    initials: "NM",
  },
  {
    name: "Wireshark",
    category: "Network",
    icon: SiWireshark,
    color: "#70B5E2",
  },
  {
    name: "Ghidra",
    category: "Research",
    initials: "GH",
  },
  {
    name: "YARA",
    category: "Research",
    initials: "YR",
  },
  {
    name: "Python",
    category: "Engineering",
    icon: SiPython,
    color: "#79A9D1",
  },
  {
    name: "Linux",
    category: "Engineering",
    icon: SiLinux,
  },
  {
    name: "Docker",
    category: "Engineering",
    icon: SiDocker,
    color: "#2496ED",
  },
  {
    name: "Bash",
    category: "Engineering",
    icon: FiTerminal,
  },
  {
    name: "PowerShell",
    category: "Engineering",
    initials: "PS",
  },
];

const ASSESSMENT_STAGES = [
  "Define authorized assessment scope",
  "Establish rules of engagement",
  "Analyze digital exposure",
  "Evaluate security controls",
  "Validate identified risks",
  "Develop remediation recommendations",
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
   Section Heading
======================================== */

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
          mt-4 text-[clamp(28px,3.5vw,52px)]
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
            mt-4 max-w-[750px]
            text-[14px] leading-[1.8]
            text-[#A1ADB3]
            sm:text-[16px]
          "
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* ========================================
   Engagement Button
======================================== */

function EngagementButton({
  children = "Discuss your security",
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex min-h-12 w-fit
        max-w-full items-center
        justify-center gap-4

        rounded-full bg-[#B2E2EB]
        px-5 py-3 sm:px-6

        text-[13px] font-semibold
        text-[#101619]

        transition-colors duration-200
        hover:bg-[#D0EFF4]

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#B2E2EB]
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
   Security Terminal
======================================== */

function SecurityTerminal() {
  return (
    <div
      className="
        min-w-0 overflow-hidden
        rounded-xl border border-[#29363C]
        bg-[#0B1114]
      "
    >
      {/* Terminal Header */}

      <div
        className="
          flex items-center justify-between gap-3
          border-b border-[#29363C]
          px-4 py-3 sm:px-5
        "
      >
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-1.5"
        >
          <span className="h-2 w-2 rounded-full bg-[#A9DCE6]" />
          <span className="h-2 w-2 rounded-full bg-[#35474E]" />
          <span className="h-2 w-2 rounded-full bg-[#35474E]" />
        </div>

        <span
          className="
            truncate font-mono
            text-[10px] text-[#A1ADB3]
            sm:text-[11px]
          "
        >
          security.workspace
        </span>

        <FiTerminal
          size={15}
          aria-hidden="true"
          className="shrink-0 text-[#82969F]"
        />
      </div>

      {/* Terminal Content */}

      <div
        className="
          px-4 py-5 sm:p-6
          font-mono text-[11px]
          leading-[1.8] sm:text-[12px]
        "
      >
        <p className="break-words text-[#A1ADB3]">
          <span className="text-[#B2E2EB]">
            aetosmic@security
          </span>
          :~$ assessment --preview
        </p>

        <ul className="mt-5 space-y-3">
          {ASSESSMENT_STAGES.map((stage, index) => (
            <li
              key={stage}
              className="
                flex min-w-0 items-start
                gap-3 text-[#C9D3D8]
              "
            >
              <span
                aria-hidden="true"
                className="shrink-0 text-[#A9DCE6]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{stage}</span>
            </li>
          ))}
        </ul>

        <p
          className="
            mt-5 border-t border-[#29363C]
            pt-4 text-[10px] text-[#82969F]
          "
        >
          // Illustrative assessment workflow
        </p>
      </div>

      {/* Terminal Status */}

      <div
        className="
          flex flex-wrap items-center
          justify-between gap-2

          border-t border-[#29363C]
          px-4 py-3 sm:px-5

          font-mono text-[9px]
          uppercase tracking-wider
          text-[#A1ADB3]
        "
      >
        <span className="flex items-center gap-2">
          <FiShield
            size={13}
            aria-hidden="true"
            className="text-[#A9DCE6]"
          />
          Authorized testing only
        </span>

        <span>Simulation</span>
      </div>
    </div>
  );
}

/* ========================================
   Cybersecurity Hero
======================================== */

function CyberHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="cyber-heading"
      className="py-10 sm:py-14 lg:py-20"
    >
      <motion.div {...reveal(reducedMotion)}>
        <SectionLabel>
          Solutions / Cybersecurity
        </SectionLabel>
      </motion.div>

      <div
        className="
          mt-6 grid items-center gap-9

          lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]
          lg:gap-14 xl:gap-20
        "
      >
        {/* Introduction */}

        <motion.div
          {...reveal(reducedMotion, 0.05)}
          className="min-w-0"
        >
          <h1
            id="cyber-heading"
            className="
              text-[clamp(34px,4.5vw,72px)]
              font-normal leading-[1.12]
              tracking-[-0.05em]
              text-[#F2F5F6] text-balance
            "
          >
            Think like an adversary.{" "}

            <span className="block text-[#B2E2EB]">
              Engineer resilience.
            </span>
          </h1>

          <p
            className="
              mt-5 max-w-[650px]
              text-[15px] leading-[1.85]
              tracking-[-0.01em]
              text-[#A1ADB3]

              sm:text-[16px]
              xl:text-[18px]
            "
          >
            We help businesses understand their digital
            exposure, validate security controls and
            strengthen cyber resilience through
            offensive security, security engineering
            and threat-informed assessments.
          </p>

          <div className="mt-6">
            <EngagementButton />
          </div>
        </motion.div>

        {/* Security Terminal */}

        <motion.div
          {...reveal(reducedMotion, 0.1)}
          className="min-w-0"
        >
          <SecurityTerminal />
        </motion.div>
      </div>

      {/* Security Disciplines */}

      <div
        className="
          mt-8 flex flex-wrap items-center
          gap-x-5 gap-y-3

          border-t border-[#29363C]
          pt-5 sm:mt-10
        "
      >
        {[
          "RED TEAM",
          "VAPT",
          "OSINT",
          "APPSEC",
          "CLOUD SECURITY",
          "THREAT MODELING",
        ].map((term) => (
          <span
            key={term}
            className="
              flex items-center gap-2
              text-[10px] font-medium
              tracking-[0.1em]
              text-[#A1ADB3]
            "
          >
            <span
              aria-hidden="true"
              className="
                h-1 w-1 rounded-full
                bg-[#A9DCE6]
              "
            />

            {term}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Security Capability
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
        size={36}
        strokeWidth={1.4}
        aria-hidden="true"
        className="
          mb-4 text-[#82969F]

          transition-[color,translate]
          duration-300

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
          mt-3 text-[14px] leading-[1.75]
          text-[#A1ADB3]
          xl:text-[15px]
        "
      >
        {item.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {item.areas.map((area) => (
          <li
            key={area}
            className="
              rounded border border-[#29363C]
              px-2.5 py-1.5

              text-[11px] leading-relaxed
              text-[#B9C4CA]
            "
          >
            {area}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ========================================
   Security Enablement
======================================== */

function SecurityCapabilities({ reducedMotion }) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>
        <SectionHeading
          id="capabilities-heading"
          label="Security Enablement"
          description="Security capabilities designed around business risk, digital infrastructure and operational resilience."
        >
          Securing your{" "}

          <span className="text-[#B2E2EB]">
            digital ecosystem.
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
   Technology Item
======================================== */

function ToolItem({ tool }) {
  const Icon = tool.icon;

  return (
    <li
      className="
        group flex min-w-0 items-center
        gap-3 rounded-lg

        border border-[#29363C]
        px-3 py-3 sm:px-4

        transition-colors duration-200
        hover:border-[#496069]
        hover:bg-[#182126]
      "
    >
      <div
        className="
          flex h-8 w-8 shrink-0
          items-center justify-center

          text-[#A9DCE6]
          transition-[scale] duration-200

          motion-safe:group-hover:scale-105
          motion-reduce:transition-none
        "
        style={{ color: tool.color }}
      >
        {Icon ? (
          <Icon size={25} aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className="font-mono text-xs font-bold"
          >
            {tool.initials}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h3
          className="
            text-[13px] font-semibold
            leading-snug text-[#E3E8EB]
            sm:text-[14px]
          "
        >
          {tool.name}
        </h3>

        <p className="mt-1 text-[11px] text-[#A1ADB3]">
          {tool.category}
        </p>
      </div>
    </li>
  );
}

/* ========================================
   Interactive Security Toolkit
======================================== */

function SecurityToolkit({ reducedMotion }) {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredTools =
    activeCategory === "All"
      ? TOOLS
      : TOOLS.filter(
          (tool) => tool.category === activeCategory
        );

  return (
    <section
      aria-labelledby="toolkit-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>
        <SectionHeading
          id="toolkit-heading"
          label="Security Technology Stack"
          description="Security tools, research environments and engineering technologies selected according to the assessment scope."
        >
          Our security{" "}

          <span className="text-[#B2E2EB]">
            engineering toolkit.
          </span>
        </SectionHeading>
      </motion.div>

      {/* Category Filters */}

      <div
        role="group"
        aria-label="Filter security technologies"
        className="
          mt-7 flex flex-wrap items-center gap-2
        "
      >
        {CATEGORIES.map((category) => {
          const isActive =
            activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                setActiveCategory(category)
              }
              className={`
                min-h-11 cursor-pointer
                rounded-full border
                px-4 py-2

                text-[12px] font-medium

                transition-colors duration-200

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#B2E2EB]

                ${
                  isActive
                    ? "border-[#B2E2EB] bg-[#B2E2EB] text-[#101619]"
                    : "border-[#29363C] text-[#A1ADB3] hover:border-[#82969F] hover:text-[#E3E8EB]"
                }
              `}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Technology Count */}

      <p
        aria-live="polite"
        className="
          mt-5 text-[10px] font-medium
          uppercase tracking-[0.12em]
          text-[#A1ADB3]
        "
      >
        {filteredTools.length} technologies
      </p>

      {/* Filtered Technology Grid */}

      <ul
        className="
          mt-4 grid grid-cols-1
          min-[360px]:grid-cols-2

          gap-3

          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
        "
      >
        {filteredTools.map((tool) => (
          <ToolItem
            key={tool.name}
            tool={tool}
          />
        ))}
      </ul>
    </section>
  );
}

/* ========================================
   Security Frameworks
======================================== */

function SecurityFrameworks({ reducedMotion }) {
  return (
    <section
      aria-labelledby="frameworks-heading"
      className="
        border-t border-[#29363C]
        py-9 sm:py-12 lg:py-14
      "
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>
        <SectionHeading
          id="frameworks-heading"
          label="Industry References"
          description="Recognized frameworks and technical guidance that inform assessment planning, security validation and reporting."
        >
          Frameworks &{" "}

          <span className="text-[#B2E2EB]">
            methodologies.
          </span>
        </SectionHeading>
      </motion.div>

      <div
        className="
          mt-7 grid grid-cols-1
          gap-x-7

          sm:grid-cols-2
          lg:grid-cols-3
          lg:gap-x-10
        "
      >
        {FRAMEWORKS.map((framework) => (
          <a
            key={framework.name}
            href={framework.url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group block min-w-0

              border-b border-[#29363C]
              py-5

              transition-colors duration-200
              hover:border-[#A9DCE6]

              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#B2E2EB]
            "
          >
            <div
              className="
                flex items-center
                justify-between gap-3
              "
            >
              <h3
                className="
                  text-[17px] font-semibold
                  tracking-[-0.025em]
                  text-[#E3E8EB]

                  transition-colors duration-200
                  group-hover:text-[#B2E2EB]

                  sm:text-[19px]
                "
              >
                {framework.name}
              </h3>

              <FiArrowUpRight
                size={18}
                aria-hidden="true"
                className="
                  shrink-0 text-[#82969F]

                  transition-[color,translate]
                  duration-200

                  group-hover:text-[#B2E2EB]

                  motion-safe:group-hover:-translate-y-0.5
                  motion-safe:group-hover:translate-x-0.5

                  motion-reduce:transition-none
                "
              />
            </div>

            <p
              className="
                mt-2 text-[13px]
                leading-relaxed text-[#A1ADB3]
              "
            >
              {framework.description}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Security Consultation
======================================== */

function SecurityContact({ reducedMotion }) {
  return (
    <motion.section
      {...reveal(reducedMotion, 0, true)}
      aria-labelledby="security-contact-heading"
      className="
        flex flex-col items-start
        justify-between gap-7

        border-t border-[#29363C]
        py-10 sm:py-12

        lg:flex-row lg:items-center
      "
    >
      <div className="max-w-[850px]">
        <SectionLabel>
          Responsible Security Operations
        </SectionLabel>

        <h2
          id="security-contact-heading"
          className="
            mt-4 text-[clamp(28px,3.5vw,48px)]
            font-normal leading-[1.15]
            tracking-[-0.045em]
            text-[#F2F5F6]
          "
        >
          Understand your{" "}

          <span className="text-[#B2E2EB]">
            real exposure.
          </span>
        </h2>

        <p
          className="
            mt-4 max-w-[700px]
            text-[14px] leading-[1.8]
            text-[#A1ADB3]
            sm:text-[16px]
          "
        >
          Identify security weaknesses, prioritize business
          risks and strengthen your digital infrastructure
          through controlled security assessments.
        </p>

        {/* Engagement Requirements */}

        <div
          className="
            mt-5 flex flex-wrap items-center
            gap-x-5 gap-y-3
          "
        >
          {[
            "Written authorization",
            "Defined scope",
            "Responsible testing",
          ].map((item) => (
            <span
              key={item}
              className="
                flex items-center gap-2
                text-[12px] text-[#A1ADB3]
              "
            >
              <FiCheckCircle
                size={15}
                aria-hidden="true"
                className="shrink-0 text-[#A9DCE6]"
              />

              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="shrink-0">
        <EngagementButton>
          Discuss an engagement
        </EngagementButton>
      </div>
    </motion.section>
  );
}

/* ========================================
   Main Cybersecurity Page
======================================== */

export default function Cybersecurity() {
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
        <CyberHero
          reducedMotion={reducedMotion}
        />

        <SecurityCapabilities
          reducedMotion={reducedMotion}
        />

        <SecurityToolkit
          reducedMotion={reducedMotion}
        />

        <SecurityFrameworks
          reducedMotion={reducedMotion}
        />

        <SecurityContact
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
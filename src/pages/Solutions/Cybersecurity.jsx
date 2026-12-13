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
  FiActivity,
  FiCode,
  FiChevronRight,
} from "react-icons/fi";

import {
  SiKalilinux,
  SiPython,
  SiWireshark,
  SiLinux,
  SiDocker,
} from "react-icons/si";

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a cybersecurity engagement."
  );

/* ========================================
   Security Capabilities
======================================== */

const CAPABILITIES = [
  {
    id: "red-team",
    title: "Red Team Operations",
    label: "ADVERSARIAL ASSESSMENT",
    icon: FiCrosshair,
    description:
      "Objective-driven security engagements that emulate realistic adversary behavior to evaluate organizational resilience.",
    areas: [
      "Adversary Emulation",
      "Threat-Informed Testing",
      "Security Control Validation",
      "Detection Coverage Analysis",
    ],
  },
  {
    id: "pentest",
    title: "Penetration Testing",
    label: "VAPT",
    icon: FiTerminal,
    description:
      "Manual and automated security assessments designed to identify, validate and prioritize technical vulnerabilities.",
    areas: [
      "Web Application Security",
      "API Security Testing",
      "Network Penetration Testing",
      "Mobile Application Security",
    ],
  },
  {
    id: "attack-surface",
    title: "Attack Surface Analysis",
    label: "EXPOSURE MANAGEMENT",
    icon: FiGlobe,
    description:
      "Identifying exposed assets, security misconfigurations and potential weaknesses across an organization's authorized digital footprint.",
    areas: [
      "OSINT Assessment",
      "Asset Discovery",
      "External Exposure Analysis",
      "Risk Prioritization",
    ],
  },
  {
    id: "identity",
    title: "Identity Security",
    label: "AD / IAM",
    icon: FiLock,
    description:
      "Evaluating authentication, authorization and identity infrastructure for excessive privileges and security weaknesses.",
    areas: [
      "Active Directory Assessment",
      "Identity and Access Management",
      "Privilege Exposure Analysis",
      "Authentication Security",
    ],
  },
  {
    id: "cloud",
    title: "Cloud Security",
    label: "CLOUD / CONTAINER",
    icon: FiCloud,
    description:
      "Assessing cloud infrastructure, containerized environments and deployment configurations against security requirements.",
    areas: [
      "AWS, Azure and GCP",
      "Container Security",
      "IAM Configuration Review",
      "Cloud Exposure Assessment",
    ],
  },
  {
    id: "purple-team",
    title: "Purple Teaming",
    label: "DETECTION ENGINEERING",
    icon: FiShield,
    description:
      "Collaborative security validation focused on improving detection capabilities, visibility and incident response readiness.",
    areas: [
      "SIEM Validation",
      "EDR Control Assessment",
      "Detection Engineering",
      "Incident Response Readiness",
    ],
  },
];

/* ========================================
   Industry Frameworks
======================================== */

const FRAMEWORKS = [
  {
    name: "MITRE ATT&CK",
    type: "THREAT KNOWLEDGE BASE",
    description:
      "Adversary behavior modeling and threat-informed assessment planning.",
    url: "https://attack.mitre.org/",
  },
  {
    name: "OWASP WSTG",
    type: "TESTING FRAMEWORK",
    description:
      "Structured security testing for web applications and web services.",
    url: "https://wstg.owasp.org/",
  },
  {
    name: "OWASP ASVS",
    type: "VERIFICATION STANDARD",
    description:
      "Application security requirements and technical control verification.",
    url: "https://asvs.owasp.org/",
  },
  {
    name: "NIST SP 800-115",
    type: "TECHNICAL GUIDANCE",
    description:
      "Guidance for planning and conducting technical information security assessments.",
    url: "https://csrc.nist.gov/pubs/sp/800/115/final",
  },
  {
    name: "PTES",
    type: "TESTING METHODOLOGY",
    description:
      "A structured approach to penetration testing engagements.",
    url: "https://www.pentest-standard.org/",
  },
  {
    name: "CVSS",
    type: "SEVERITY SCORING",
    description:
      "Standardized technical vulnerability severity assessment.",
    url: "https://www.first.org/cvss/",
  },
];

/* ========================================
   Security Engineering Toolkit
======================================== */

const TOOL_CATEGORIES = [
  "All",
  "Offensive Security",
  "Application Security",
  "Network Security",
  "Research",
  "Engineering",
];

const TOOLS = [
  {
    name: "Kali Linux",
    category: "Offensive Security",
    description: "Security assessment environment",
    icon: SiKalilinux,
  },
  {
    name: "Metasploit",
    category: "Offensive Security",
    description: "Controlled vulnerability validation",
    initials: "MSF",
  },
  {
    name: "BloodHound",
    category: "Offensive Security",
    description: "Identity relationship analysis",
    initials: "BH",
  },
  {
    name: "Burp Suite",
    category: "Application Security",
    description: "Web and API security assessment",
    initials: "BS",
  },
  {
    name: "OWASP ZAP",
    category: "Application Security",
    description: "Application security testing",
    initials: "ZAP",
  },
  {
    name: "Nmap",
    category: "Network Security",
    description: "Network discovery and assessment",
    initials: "NM",
  },
  {
    name: "Wireshark",
    category: "Network Security",
    description: "Network protocol analysis",
    icon: SiWireshark,
  },
  {
    name: "Ghidra",
    category: "Research",
    description: "Binary analysis and reverse engineering",
    initials: "GH",
  },
  {
    name: "YARA",
    category: "Research",
    description: "Pattern-based malware analysis",
    initials: "YR",
  },
  {
    name: "Python",
    category: "Engineering",
    description: "Security research and automation",
    icon: SiPython,
  },
  {
    name: "Linux",
    category: "Engineering",
    description: "Security engineering environments",
    icon: SiLinux,
  },
  {
    name: "Docker",
    category: "Engineering",
    description: "Isolated security testing environments",
    icon: SiDocker,
  },
  {
    name: "Bash",
    category: "Engineering",
    description: "System administration and automation",
    icon: FiTerminal,
  },
  {
    name: "PowerShell",
    category: "Engineering",
    description: "Windows security assessment and administration",
    initials: "PS",
  },
  {
    name: "Semgrep",
    category: "Application Security",
    description: "Static application security testing",
    icon: FiCode,
  },
  {
    name: "Trivy",
    category: "Application Security",
    description: "Container and dependency security analysis",
    initials: "TR",
  },
];

/* ========================================
   Engagement Methodology
======================================== */

const METHODOLOGY = [
  {
    number: "01",
    title: "Scoping",
    label: "RULES OF ENGAGEMENT",
    description:
      "Establish written authorization, assessment boundaries, objectives, exclusions and operational constraints.",
  },
  {
    number: "02",
    title: "Discovery",
    label: "ATTACK SURFACE",
    description:
      "Identify authorized assets, technologies, exposed services and relevant security controls.",
  },
  {
    number: "03",
    title: "Assessment",
    label: "SECURITY ANALYSIS",
    description:
      "Evaluate weaknesses and security control effectiveness within the approved engagement scope.",
  },
  {
    number: "04",
    title: "Validation",
    label: "RISK VERIFICATION",
    description:
      "Validate findings through controlled testing and assess their potential business impact.",
  },
  {
    number: "05",
    title: "Reporting",
    label: "THREAT INTELLIGENCE",
    description:
      "Document evidence, severity, affected assets, security gaps and recommended remediation.",
  },
  {
    number: "06",
    title: "Retesting",
    label: "REMEDIATION VALIDATION",
    description:
      "Verify security improvements and reassess previously identified vulnerabilities.",
  },
];

const DELIVERABLES = [
  {
    title: "Executive Summary",
    description:
      "Business-oriented assessment outcomes and prioritized security risks.",
  },
  {
    title: "Technical Findings",
    description:
      "Documented vulnerabilities, affected assets and supporting evidence.",
  },
  {
    title: "ATT&CK Mapping",
    description:
      "Relevant adversary behavior and security control coverage mapping.",
  },
  {
    title: "Risk Classification",
    description:
      "Technical severity and business-context risk prioritization.",
  },
  {
    title: "Remediation Roadmap",
    description:
      "Actionable recommendations for addressing identified weaknesses.",
  },
  {
    title: "Retest Assessment",
    description:
      "Verification of remediation effectiveness for agreed findings.",
  },
];

/* ========================================
   Animation Helper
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
   Reusable Section Label
======================================== */

function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 bg-[#B74343]"
      />

      <span
        className="
          font-mono text-[10px]
          uppercase tracking-[0.15em]
          text-neutral-400
          sm:text-[11px]
        "
      >
        {children}
      </span>
    </div>
  );
}

/* ========================================
   Engagement Button
======================================== */

function EngagementButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex w-fit
        items-center gap-5

        rounded-full
        border border-[#353535]
        bg-[#151515]
        py-1.5 pl-5 pr-1.5
        text-sm font-medium text-white

        transition-colors duration-300
        hover:border-[#B74343]
        hover:bg-[#1D1D1D]

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
      "
    >
      Discuss an engagement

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
   Simulated Security Terminal
======================================== */

const TERMINAL_LINES = [
  {
    text: "Assessment scope defined",
    type: "success",
  },
  {
    text: "Rules of engagement established",
    type: "success",
  },
  {
    text: "Attack surface analysis",
    type: "normal",
  },
  {
    text: "Adversary behavior mapping",
    type: "normal",
  },
  {
    text: "Security control validation",
    type: "normal",
  },
  {
    text: "Detection coverage analysis",
    type: "normal",
  },
  {
    text: "Risk and remediation assessment",
    type: "normal",
  },
];

function SecurityTerminal({ reducedMotion }) {
  return (
    <motion.div
      {...getReveal(reducedMotion, 0.2)}
      className="
        min-w-0 overflow-hidden
        rounded-xl border border-[#252525]
        bg-[#0D0D0D]
      "
    >
      {/* Terminal window header */}

      <div
        className="
          flex items-center justify-between gap-3
          border-b border-[#252525]
          px-4 py-3.5 sm:px-5
        "
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#B74343]" />
          <span className="h-2 w-2 rounded-full bg-[#444444]" />
          <span className="h-2 w-2 rounded-full bg-[#444444]" />
        </div>

        <span className="font-mono text-[10px] text-neutral-400">
          assessment.workspace
        </span>

        <FiTerminal
          size={15}
          className="text-neutral-500"
          aria-hidden="true"
        />
      </div>

      {/* Terminal body */}

      <div
        className="
          min-w-0 px-4 py-6
          font-mono text-[10px]
          leading-[1.9]
          sm:px-6 sm:py-7
          sm:text-[12px]
        "
      >
        <p className="break-words text-neutral-400">
          <span className="text-[#CE7373]">
            aetosmic@security
          </span>
          :~$ assessment
        </p>

        <div className="mt-5 space-y-2">
          {TERMINAL_LINES.map((line, index) => (
            <motion.div
              key={line.text}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 5 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.3,
                delay: reducedMotion
                  ? 0
                  : 0.3 + index * 0.13,
              }}
              className="flex items-start gap-3"
            >
              <span className="shrink-0 text-[#CE7373]">
                [+]
              </span>

              <span
                className={
                  line.type === "success"
                    ? "text-neutral-200"
                    : "text-neutral-400"
                }
              >
                {line.text}
              </span>
            </motion.div>
          ))}
        </div>

        <div
          className="
            mt-6 border-t border-[#252525]
            pt-4 text-[10px] text-neutral-500
          "
        >
          // Illustrative assessment workflow
        </div>
      </div>

      {/* Terminal footer */}

      <div
        className="
          flex items-center justify-between gap-2
          border-t border-[#252525]
          px-4 py-3
          font-mono text-[9px]
          uppercase tracking-wider
          sm:px-5 sm:text-[10px]
        "
      >
        <span className="flex items-center gap-2 text-neutral-400">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B74343]" />
          Authorized testing only
        </span>

        <span className="text-neutral-500">
          DEMO / 001
        </span>
      </div>
    </motion.div>
  );
}

/* ========================================
   Cybersecurity Hero
======================================== */

function CyberHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="cyber-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Cybersecurity / Offensive Security
        </SectionLabel>
      </motion.div>

      <div
        className="
          grid items-center gap-10
          lg:grid-cols-[1.15fr_1fr]
          lg:gap-16 xl:gap-24
        "
      >
        {/* Left introduction */}

        <div>
          <h1
            id="cyber-heading"
            className="
              font-['Space_Grotesk',sans-serif]
              text-[clamp(36px,5vw,76px)]
              font-medium leading-[1.08]
              tracking-[-0.055em]
            "
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={
                  reducedMotion
                    ? false
                    : { y: "105%" }
                }
                animate={{ y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  ease: EASE,
                }}
                className="block pb-1"
              >
                Think like an adversary.
              </motion.span>
            </span>

            <span className="mt-2 block overflow-hidden">
              <motion.span
                initial={
                  reducedMotion
                    ? false
                    : { y: "105%" }
                }
                animate={{ y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  delay: reducedMotion ? 0 : 0.12,
                  ease: EASE,
                }}
                className="block pb-1 text-[#858585]"
              >
                Engineer resilience.
              </motion.span>
            </span>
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
              AETOSMIC focuses on offensive security,
              red team operations, adversary emulation
              and technical security assessments.
              We approach cybersecurity from an
              adversarial perspective to identify
              exposure, evaluate security controls
              and strengthen digital resilience.
            </p>

            <div className="mt-7">
              <EngagementButton />
            </div>
          </motion.div>
        </div>

        {/* Right terminal */}

        <SecurityTerminal
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Technical terminology strip */}

      <motion.div
        {...getReveal(reducedMotion, 0.3)}
        className="
          mt-10 flex flex-wrap items-center
          gap-x-6 gap-y-3
          border-t border-[#252525]
          pt-5 sm:mt-14
        "
      >
        {[
          "RED TEAM",
          "VAPT",
          "OSINT",
          "TTPs",
          "AD SECURITY",
          "APPSEC",
          "THREAT MODELING",
        ].map((term) => (
          <span
            key={term}
            className="
              flex items-center gap-2
              font-mono text-[10px]
              tracking-wider text-neutral-400
            "
          >
            <span className="h-1 w-1 bg-[#B74343]" />

            {term}
          </span>
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   Red Team Focus
======================================== */

function RedTeamFocus({ reducedMotion }) {
  return (
    <section
      aria-labelledby="red-team-heading"
      className="
        grid gap-8
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
        lg:grid-cols-[1fr_1.4fr]
        lg:gap-20
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Primary Security Discipline
        </SectionLabel>

        <h2
          id="red-team-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(32px,4.5vw,64px)]
            font-medium leading-[1.12]
            tracking-[-0.045em]
          "
        >
          Red Team Operations.

          <span className="mt-2 block text-[#858585]">
            Beyond vulnerability scanning.
          </span>
        </h2>
      </motion.div>

      <motion.div
        {...getReveal(reducedMotion, 0.15)}
        className="
          space-y-5 text-[15px]
          leading-[1.85] text-neutral-400
          sm:text-[17px]
        "
      >
        <p className="text-neutral-200">
          Red teaming is not simply running automated
          vulnerability scanners. It is an objective-driven
          assessment of how effectively an organization
          can prevent, detect and respond to realistic
          adversarial behavior.
        </p>

        <p>
          Our approach considers attack surfaces,
          identity infrastructure, application security,
          network architecture and security monitoring
          within an explicitly authorized scope.
        </p>

        <p>
          Engagement objectives are defined through
          threat modeling, rules of engagement and
          relevant adversary tactics, techniques and
          procedures (TTPs).
        </p>

        <div
          className="
            flex flex-wrap items-center gap-x-4
            gap-y-2 pt-2
            font-mono text-[10px]
            text-[#CE7373]
          "
        >
          <span>ADVERSARY EMULATION</span>
          <FiChevronRight aria-hidden="true" />
          <span>CONTROL VALIDATION</span>
          <FiChevronRight aria-hidden="true" />
          <span>RESILIENCE</span>
        </div>
      </motion.div>
    </section>
  );
}

/* ========================================
   Security Capability Item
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
        size={40}
        strokeWidth={1.3}
        aria-hidden="true"
        className="
          mb-5 text-[#B74343]
          transition-transform duration-300
          group-hover:-translate-y-1
          motion-reduce:translate-y-0
        "
      />

      <p
        className="
          mb-3 font-mono text-[10px]
          tracking-[0.12em]
          text-neutral-500
        "
      >
        {capability.label}
      </p>

      <h3
        className="
          font-['Space_Grotesk',sans-serif]
          text-xl font-medium tracking-tight
          sm:text-[25px]
        "
      >
        {capability.title}
      </h3>

      <p
        className="
          mt-3 text-[14px]
          leading-[1.8] text-neutral-400
          sm:text-[15px]
        "
      >
        {capability.description}
      </p>

      <ul className="mt-5 space-y-2.5">
        {capability.areas.map((area) => (
          <li
            key={area}
            className="
              flex items-start gap-3
              text-[13px] text-neutral-400
            "
          >
            <span
              aria-hidden="true"
              className="
                mt-[7px] h-1 w-1
                shrink-0 bg-[#B74343]
              "
            />

            {area}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

/* ========================================
   Offensive Security Capabilities
======================================== */

function SecurityCapabilities({ reducedMotion }) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Security Engineering Disciplines
        </SectionLabel>

        <h2
          id="capabilities-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium tracking-[-0.045em]
          "
        >
          Offensive security capabilities.
        </h2>
      </motion.div>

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
   Frameworks and Standards
======================================== */

function SecurityFrameworks({ reducedMotion }) {
  return (
    <section
      aria-labelledby="frameworks-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Industry References
        </SectionLabel>

        <h2
          id="frameworks-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium tracking-[-0.045em]
          "
        >
          Frameworks and methodologies.
        </h2>

        <p
          className="
            mt-3 max-w-[800px]
            text-[15px] leading-relaxed
            text-neutral-400 sm:text-[17px]
          "
        >
          Recognized security frameworks, technical
          guidance and verification standards used
          to inform assessment planning and reporting.
        </p>
      </motion.div>

      <div
        className="
          mt-9 grid grid-cols-1 gap-x-12
          sm:grid-cols-2 lg:grid-cols-3
        "
      >
        {FRAMEWORKS.map((framework, index) => (
          <motion.a
            key={framework.name}
            {...getReveal(
              reducedMotion,
              (index % 3) * 0.08
            )}
            href={framework.url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group block min-w-0
              border-b border-[#252525]
              py-6

              focus-visible:outline-2
              focus-visible:outline-offset-4
            "
          >
            <p
              className="
                mb-3 font-mono text-[10px]
                tracking-wider text-neutral-500
              "
            >
              {framework.type}
            </p>

            <div className="flex items-center justify-between gap-3">
              <h3
                className="
                  font-['Space_Grotesk',sans-serif]
                  text-xl font-medium
                  tracking-tight sm:text-2xl
                "
              >
                {framework.name}
              </h3>

              <FiArrowUpRight
                size={18}
                aria-hidden="true"
                className="
                  shrink-0 text-neutral-500
                  transition-colors
                  group-hover:text-[#CE7373]
                "
              />
            </div>

            <p
              className="
                mt-3 text-sm leading-[1.8]
                text-neutral-400
              "
            >
              {framework.description}
            </p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Individual Tool
======================================== */

function ToolItem({ tool }) {
  const Icon = tool.icon;

  return (
    <div
      className="
        group flex min-w-0
        items-start gap-4
        border-b border-[#252525]
        py-5
      "
    >
      {/* Tool icon or typographic identifier */}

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
          <Icon size={32} aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className="
              font-mono text-sm
              font-bold tracking-tight
            "
          >
            {tool.initials}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h3 className="text-[15px] font-medium text-neutral-100">
          {tool.name}
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-neutral-400">
          {tool.description}
        </p>
      </div>
    </div>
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
          (tool) =>
            tool.category === activeCategory
        );

  return (
    <section
      aria-labelledby="toolkit-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Security Technology Stack
        </SectionLabel>

        <h2
          id="toolkit-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium tracking-[-0.045em]
          "
        >
          Security engineering toolkit.
        </h2>

        <p
          className="
            mt-3 max-w-[850px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          Professional security tools, research
          environments and engineering technologies
          relevant to our assessment disciplines.
          Tool selection depends on the engagement scope.
        </p>
      </motion.div>

      {/* Interactive category filters */}

      <div
        role="group"
        aria-label="Filter security tools"
        className="
          mt-8 flex flex-wrap items-center
          gap-x-6 gap-y-3
          border-b border-[#252525]
          pb-3
        "
      >
        {TOOL_CATEGORIES.map((category) => {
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
              {category}

              {isActive && (
                <span
                  aria-hidden="true"
                  className="
                    absolute inset-x-0 bottom-0
                    h-px bg-[#B74343]
                  "
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tool count */}

      <p
        aria-live="polite"
        className="
          mt-4 font-mono
          text-[10px] tracking-wider
          text-neutral-500
        "
      >
        {String(filteredTools.length).padStart(2, "0")}
        {" "}TECHNOLOGIES
      </p>

      {/* Filtered tool results */}

      <motion.div
        key={activeCategory}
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
        {filteredTools.map((tool) => (
          <ToolItem key={tool.name} tool={tool} />
        ))}
      </motion.div>
    </section>
  );
}

/* ========================================
   Security Engagement Methodology
======================================== */

function EngagementMethodology({
  reducedMotion,
}) {
  return (
    <section
      aria-labelledby="methodology-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Engagement Lifecycle
        </SectionLabel>

        <h2
          id="methodology-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium tracking-[-0.045em]
          "
        >
          From exposure to resilience.
        </h2>

        <p
          className="
            mt-3 max-w-[850px]
            text-[15px] leading-relaxed
            text-neutral-400 sm:text-[17px]
          "
        >
          A structured security assessment lifecycle
          with clearly defined objectives, controlled
          testing and evidence-based reporting.
        </p>
      </motion.div>

      <ol
        className="
          mt-10 grid grid-cols-1
          gap-x-6 gap-y-8
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-6
        "
      >
        {METHODOLOGY.map((step, index) => (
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
                absolute -top-[2px] left-0
                h-[3px] w-8 bg-[#B74343]
              "
            />

            <span
              className="
                font-mono text-4xl
                font-medium text-[#444444]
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

            <h3 className="mt-2 text-xl font-medium">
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
   Engagement Deliverables
======================================== */

function SecurityDeliverables({
  reducedMotion,
}) {
  return (
    <section
      aria-labelledby="deliverables-heading"
      className="
        grid gap-8
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
        lg:grid-cols-[1fr_1.5fr]
        lg:gap-20
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Intelligence and Reporting
        </SectionLabel>

        <h2
          id="deliverables-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium leading-[1.12]
            tracking-[-0.045em]
          "
        >
          Evidence over assumptions.
        </h2>

        <p
          className="
            mt-5 max-w-[500px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          Security assessments should produce
          actionable intelligence, not just a list
          of vulnerabilities. Deliverables are
          defined according to the engagement.
        </p>
      </motion.div>

      <div className="divide-y divide-[#252525]">
        {DELIVERABLES.map((item, index) => (
          <motion.div
            key={item.title}
            {...getReveal(
              reducedMotion,
              index * 0.05
            )}
            className="
              flex items-start gap-4
              py-5 first:pt-0
            "
          >
            <FiActivity
              size={18}
              aria-hidden="true"
              className="mt-1 shrink-0 text-[#B74343]"
            />

            <div>
              <h3 className="font-medium text-neutral-200">
                {item.title}
              </h3>

              <p
                className="
                  mt-2 text-sm leading-[1.8]
                  text-neutral-400
                "
              >
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Responsible Security Operations
======================================== */

function SecurityContact({ reducedMotion }) {
  return (
    <motion.section
      {...getReveal(reducedMotion)}
      aria-labelledby="security-contact-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14
      "
    >
      <div
        className="
          flex flex-col items-start
          justify-between gap-8
          lg:flex-row lg:items-center
        "
      >
        <div>
          <SectionLabel>
            Responsible Security Operations
          </SectionLabel>

          <h2
            id="security-contact-heading"
            className="
              font-['Space_Grotesk',sans-serif]
              text-[clamp(28px,3.5vw,48px)]
              font-medium tracking-[-0.045em]
            "
          >
            Understand your real exposure.
          </h2>

          <p
            className="
              mt-4 max-w-[750px]
              text-[14px] leading-[1.8]
              text-neutral-400 sm:text-[16px]
            "
          >
            Security engagements require explicit
            written authorization, agreed scope
            and rules of engagement. Our focus
            is improving security through controlled
            and responsible assessment.
          </p>
        </div>

        <EngagementButton />
      </div>
    </motion.section>
  );
}

/* ========================================
   Cybersecurity Page
======================================== */

export default function Cybersecurity() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full bg-[#090909] text-[#F5F5F5]">
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-8 lg:px-16 xl:px-20
        "
      >
        <CyberHero
          reducedMotion={reducedMotion}
        />

        <RedTeamFocus
          reducedMotion={reducedMotion}
        />

        <SecurityCapabilities
          reducedMotion={reducedMotion}
        />

        <SecurityFrameworks
          reducedMotion={reducedMotion}
        />

        <SecurityToolkit
          reducedMotion={reducedMotion}
        />

        <EngagementMethodology
          reducedMotion={reducedMotion}
        />

        <SecurityDeliverables
          reducedMotion={reducedMotion}
        />

        <SecurityContact
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
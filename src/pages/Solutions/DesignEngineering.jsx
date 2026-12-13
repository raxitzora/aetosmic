import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiGrid,
  FiLayers,
  FiPenTool,
  FiCode,
  FiSmartphone,
  FiMonitor,
  FiTablet,
  FiActivity,
  FiPlay,
  FiEye,
  FiCheckCircle,
  FiZap,
} from "react-icons/fi";

import {
  FaFigma,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a design engineering project."
  );

/* ========================================
   Design Engineering Capabilities
======================================== */

const CAPABILITIES = [
  {
    id: "ui-ux",
    title: "UI / UX Engineering",
    label: "EXPERIENCE DESIGN",
    icon: FiGrid,
    description:
      "Designing intuitive digital experiences through visual hierarchy, information architecture and user-centered interaction patterns.",
    features: [
      "Interface design",
      "User experience architecture",
      "Wireframing and prototyping",
      "Interaction patterns",
    ],
  },
  {
    id: "design-systems",
    title: "Design Systems",
    label: "SYSTEMATIC DESIGN",
    icon: FiLayers,
    description:
      "Engineering reusable visual systems that maintain consistency across applications, platforms and product experiences.",
    features: [
      "Design tokens",
      "Component libraries",
      "Typography and color systems",
      "Scalable UI architecture",
    ],
  },
  {
    id: "motion",
    title: "Motion & Interaction Design",
    label: "INTERACTIVE EXPERIENCES",
    icon: FiActivity,
    description:
      "Creating meaningful motion that communicates system behavior, guides attention and improves digital interactions.",
    features: [
      "Micro-interactions",
      "Scroll-driven animations",
      "Gesture-based interactions",
      "Page transitions",
    ],
  },
  {
    id: "creative-development",
    title: "Creative Development",
    label: "DESIGN TO CODE",
    icon: FiCode,
    description:
      "Translating visual concepts into functional interfaces through modern frontend technologies and creative engineering.",
    features: [
      "Custom frontend development",
      "SVG illustrations",
      "Interactive websites",
      "Creative digital experiences",
    ],
  },
  {
    id: "responsive",
    title: "Responsive Engineering",
    label: "ADAPTIVE INTERFACES",
    icon: FiSmartphone,
    description:
      "Building flexible interfaces that adapt naturally across screen sizes, device capabilities and interaction methods.",
    features: [
      "Fluid typography",
      "Responsive layout systems",
      "Mobile-first development",
      "Cross-device experiences",
    ],
  },
  {
    id: "performance",
    title: "Performance & Accessibility",
    label: "EXPERIENCE QUALITY",
    icon: FiZap,
    description:
      "Optimizing digital experiences for loading performance, responsiveness, accessibility and long-term usability.",
    features: [
      "Core Web Vitals",
      "Semantic HTML",
      "Keyboard accessibility",
      "Rendering optimization",
    ],
  },
];

/* ========================================
   Technology Stack
======================================== */

const TECHNOLOGIES = [
  {
    name: "Figma",
    category: "Design",
    icon: FaFigma,
    description: "Interface design and prototyping",
  },
  {
    name: "React",
    category: "Development",
    icon: FaReact,
    description: "Component-driven UI engineering",
  },
  {
    name: "Next.js",
    category: "Development",
    initials: "N",
    description: "React application framework",
  },
  {
    name: "Vite",
    category: "Development",
    initials: "V",
    description: "Frontend development tooling",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    initials: "TW",
    description: "Utility-based design implementation",
  },
  {
    name: "CSS",
    category: "Styling",
    icon: FaCss3Alt,
    description: "Layouts and visual systems",
  },
  {
    name: "Motion",
    category: "Animation",
    initials: "M",
    description: "Declarative interface animations",
  },
  {
    name: "GSAP",
    category: "Animation",
    initials: "GS",
    description: "Advanced animation timelines",
  },
  {
    name: "SVG",
    category: "Graphics",
    icon: FiPenTool,
    description: "Scalable vector graphics",
  },
  {
    name: "Canvas API",
    category: "Graphics",
    initials: "CA",
    description: "Programmatic graphics rendering",
  },
  {
    name: "JavaScript",
    category: "Development",
    icon: FaJs,
    description: "Interactive application logic",
  },
  {
    name: "HTML",
    category: "Development",
    icon: FaHtml5,
    description: "Semantic interface structure",
  },
];

const TECHNOLOGY_CATEGORIES = [
  "All",
  "Design",
  "Development",
  "Styling",
  "Animation",
  "Graphics",
];

/* ========================================
   Design Engineering Process
======================================== */

const PROCESS = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the product, audience, business objectives and experience requirements.",
  },
  {
    number: "02",
    title: "Explore",
    description:
      "Explore creative directions, visual concepts, interface patterns and interaction possibilities.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Define typography, layouts, components, design tokens and high-fidelity interfaces.",
  },
  {
    number: "04",
    title: "Engineer",
    description:
      "Translate design into reusable, maintainable and responsive frontend components.",
  },
  {
    number: "05",
    title: "Refine",
    description:
      "Evaluate motion, accessibility, responsiveness, usability and visual consistency.",
  },
  {
    number: "06",
    title: "Deliver",
    description:
      "Release the experience with production-ready code and reusable design foundations.",
  },
];

/* ========================================
   Design Principles
======================================== */

const PRINCIPLES = [
  {
    title: "Form follows function.",
    description:
      "Visual decisions should support the purpose of the product, not distract from it.",
    icon: FiPenTool,
  },
  {
    title: "Motion with meaning.",
    description:
      "Animation should communicate change, provide feedback and establish spatial relationships.",
    icon: FiActivity,
  },
  {
    title: "Consistency through systems.",
    description:
      "Design tokens and reusable components create predictable, maintainable experiences.",
    icon: FiLayers,
  },
  {
    title: "Accessibility by design.",
    description:
      "Interfaces should consider keyboard navigation, contrast, reduced motion and diverse user needs.",
    icon: FiEye,
  },
  {
    title: "Performance is experience.",
    description:
      "Loading speed, input responsiveness and visual stability are fundamental design considerations.",
    icon: FiZap,
  },
  {
    title: "Precision in implementation.",
    description:
      "The final product should preserve design intent while respecting technical constraints.",
    icon: FiCheckCircle,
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
   Shared Section Components
======================================== */

function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 bg-neutral-400"
      />

      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-neutral-400 sm:text-[11px]">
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
        "
      >
        {children}
      </h2>

      {description && (
        <p className="mt-4 max-w-[850px] text-[15px] leading-[1.8] text-neutral-400 sm:text-[17px]">
          {description}
        </p>
      )}
    </motion.div>
  );
}

/* ========================================
   Project Discussion Button
======================================== */

function ProjectButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex w-fit items-center gap-5
        rounded-full border border-[#333333]
        bg-[#151515] py-1.5 pl-5 pr-1.5
        text-sm font-medium text-white
        transition-colors duration-300
        hover:border-neutral-500 hover:bg-[#242424]
        focus-visible:outline-2
        focus-visible:outline-offset-4
      "
    >
      <span className="relative h-5 overflow-hidden whitespace-nowrap">
        <span className="block h-5 leading-5 transition-transform duration-300 group-hover:-translate-y-full motion-reduce:translate-y-0">
          Discuss your project
        </span>

        <span
          aria-hidden="true"
          className="absolute left-0 top-full h-5 leading-5 transition-transform duration-300 group-hover:-translate-y-full motion-reduce:hidden"
        >
          Discuss your project
        </span>
      </span>

      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5] text-[#090909]">
        <FiArrowUpRight
          size={19}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:translate-0"
        />
      </span>
    </a>
  );
}

/* ========================================
   Typography Blueprint
======================================== */

function TypographyBlueprint({ reducedMotion }) {
  return (
    <motion.div
      {...getReveal(reducedMotion, 0.1)}
      className="
        relative flex aspect-square min-w-0
        flex-col justify-between overflow-hidden
        border border-[#292929] bg-[#0D0D0D]
        p-4 sm:p-6
      "
    >
      <div className="flex justify-between gap-2 font-mono text-[9px] tracking-wider text-neutral-500">
        <span>01 / TYPOGRAPHY</span>
        <span>TYPE SYSTEM</span>
      </div>

      <svg
        viewBox="0 0 300 230"
        aria-hidden="true"
        className="block w-full"
      >
        {[35, 85, 170, 210].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="300"
            y2={y}
            stroke="#444444"
            strokeDasharray="4 5"
            strokeWidth="0.7"
          />
        ))}

        <path
          d="M20 20V220 M280 20V220"
          stroke="#444444"
          strokeDasharray="4 5"
          fill="none"
        />

        <motion.text
          x="150"
          y="170"
          textAnchor="middle"
          fill="#DEDEDE"
          fontSize="180"
          fontWeight="500"
          letterSpacing="-12"
          className="font-['Space_Grotesk',sans-serif]"
          initial={
            reducedMotion ? false : { opacity: 0, y: 10 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
          }}
        >
          Aa
        </motion.text>

        <g
          fontSize="8"
          fill="#858585"
          className="font-mono"
        >
          <text x="5" y="30">ASCENDER</text>
          <text x="5" y="80">X-HEIGHT</text>
          <text x="5" y="165">BASELINE</text>
          <text x="5" y="225">DESCENDER</text>
        </g>
      </svg>

      <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-neutral-500">
        <span>SPACE GROTESK</span>
        <span>FORM / 001</span>
      </div>
    </motion.div>
  );
}

/* ========================================
   Geometry Blueprint
======================================== */

function GeometryBlueprint({ reducedMotion }) {
  return (
    <motion.div
      {...getReveal(reducedMotion, 0.2)}
      className="
        relative flex aspect-square min-w-0
        flex-col justify-between overflow-hidden
        border border-[#292929] bg-[#0D0D0D]
        p-4 sm:p-6
      "
    >
      <div className="flex justify-between gap-2 font-mono text-[9px] tracking-wider text-neutral-500">
        <span>02 / GEOMETRY</span>
        <span>VECTOR SYSTEM</span>
      </div>

      <svg
        viewBox="0 0 300 230"
        aria-hidden="true"
        className="block w-full"
      >
        {[50, 75, 100].map((radius) => (
          <circle
            key={radius}
            cx="150"
            cy="115"
            r={radius}
            stroke="#303030"
            fill="none"
          />
        ))}

        <rect
          x="50"
          y="15"
          width="200"
          height="200"
          stroke="#444444"
          fill="none"
        />

        <path
          d="M50 215V15H150 M250 15V215H150"
          stroke="#777777"
          strokeDasharray="5 5"
          fill="none"
        />

        <motion.path
          d="M50 215C50 15 250 215 250 15"
          stroke="#DDDDDD"
          strokeWidth="2"
          fill="none"
          initial={
            reducedMotion ? false : { pathLength: 0 }
          }
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reducedMotion ? 0 : 1.5,
            ease: EASE,
          }}
        />

        {[
          [50, 215],
          [50, 15],
          [250, 215],
          [250, 15],
        ].map(([x, y], index) => (
          <rect
            key={index}
            x={x - 4}
            y={y - 4}
            width="8"
            height="8"
            fill="#111111"
            stroke="#BBBBBB"
          />
        ))}

        <circle
          cx="150"
          cy="115"
          r="5"
          fill="#111111"
          stroke="#BBBBBB"
        />
      </svg>

      <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-neutral-500">
        <span>CUBIC BÉZIER</span>
        <span>FORM / 002</span>
      </div>
    </motion.div>
  );
}

/* ========================================
   Component Blueprint
======================================== */

function ComponentBlueprint({ reducedMotion }) {
  const [enabled, setEnabled] = useState(true);
  const [value, setValue] = useState(65);
  const [pressed, setPressed] = useState(false);

  return (
    <motion.div
      {...getReveal(reducedMotion, 0.3)}
      className="
        relative flex aspect-square min-w-0
        flex-col justify-between overflow-hidden
        border border-[#292929] bg-[#0D0D0D]
        p-4 sm:p-6
      "
    >
      <div className="flex justify-between gap-2 font-mono text-[9px] tracking-wider text-neutral-500">
        <span>03 / COMPONENTS</span>
        <span>UI SYSTEM</span>
      </div>

      <div className="space-y-5 sm:space-y-7">
        {/* Interactive button */}

        <motion.button
          type="button"
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          onClick={() => setPressed(!pressed)}
          aria-pressed={pressed}
          className="
            flex w-full cursor-pointer items-center
            justify-between gap-3 rounded-full
            bg-[#E5E5E5] py-2 pl-4 pr-2
            text-xs font-medium text-[#090909]
            focus-visible:outline-2
            focus-visible:outline-offset-4
          "
        >
          {pressed ? "Interaction complete" : "Explore interaction"}

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#090909] text-white">
            {pressed ? (
              <FiCheckCircle size={15} />
            ) : (
              <FiArrowUpRight size={15} />
            )}
          </span>
        </motion.button>

        {/* Interactive toggle */}

        <div className="flex items-center justify-between gap-3 border-b border-[#252525] pb-4">
          <span className="text-xs text-neutral-400">
            Component state
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Toggle component state"
            onClick={() => setEnabled(!enabled)}
            className={`
              flex h-6 w-11 cursor-pointer items-center
              rounded-full p-1 transition-colors
              focus-visible:outline-2
              focus-visible:outline-offset-4
              ${enabled ? "bg-neutral-300" : "bg-neutral-700"}
            `}
          >
            <motion.span
              animate={{ x: enabled ? 20 : 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.2,
              }}
              className="block h-4 w-4 rounded-full bg-[#111111]"
            />
          </button>
        </div>

        {/* Interactive slider */}

        <div>
          <div className="mb-3 flex justify-between text-xs text-neutral-400">
            <label htmlFor="component-value">
              Variable
            </label>

            <span className="font-mono">{value}%</span>
          </div>

          <input
            id="component-value"
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(event) =>
              setValue(Number(event.target.value))
            }
            className="w-full cursor-pointer accent-neutral-200"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-neutral-500">
        <span>INTERACTIVE STATES</span>
        <span>FORM / 003</span>
      </div>
    </motion.div>
  );
}

/* ========================================
   Design Blueprint Collection
======================================== */

function DesignBlueprint({ reducedMotion }) {
  return (
    <div
      className="
        relative mt-12 overflow-hidden
        border border-[#252525] p-4
        sm:mt-16 sm:p-6 lg:p-8
      "
    >
      {/* Lightweight static construction grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(#1c1c1c 1px, transparent 1px),
            linear-gradient(90deg, #1c1c1c 1px, transparent 1px)
          `,
          backgroundSize: "28px 28px",
          opacity: 0.45,
        }}
      />

      <div className="relative">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-wider text-neutral-500">
          <span>DESIGN ENGINEERING / EXPLORATION 001</span>
          <span>FORM. FUNCTION. INTERACTION.</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <TypographyBlueprint reducedMotion={reducedMotion} />

          <GeometryBlueprint reducedMotion={reducedMotion} />

          <ComponentBlueprint reducedMotion={reducedMotion} />
        </div>
      </div>
    </div>
  );
}

/* ========================================
   Design Engineering Hero
======================================== */

function DesignHero({ reducedMotion }) {
  const headings = [
    "Designed with intent.",
    "Engineered with precision.",
  ];

  return (
    <section
      aria-labelledby="design-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <motion.div {...getReveal(reducedMotion)}>
        <SectionLabel>
          Solutions / Design Engineering
        </SectionLabel>
      </motion.div>

      <div className="mx-auto max-w-[1150px] py-6 text-center sm:py-10">
        <h1
          id="design-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(34px,5.5vw,86px)]
            font-medium leading-[1.08]
            tracking-[-0.055em]
            text-balance
          "
        >
          {headings.map((heading, index) => (
            <span
              key={heading}
              className={`block overflow-hidden ${
                index === 1 ? "mt-2 text-[#858585]" : ""
              }`}
            >
              <motion.span
                initial={
                  reducedMotion ? false : { y: "105%" }
                }
                animate={{ y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.85,
                  delay: reducedMotion ? 0 : index * 0.12,
                  ease: EASE,
                }}
                className="block pb-1"
              >
                {heading}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div {...getReveal(reducedMotion, 0.25)}>
          <p className="mx-auto mt-6 max-w-[800px] text-[15px] leading-[1.85] text-neutral-400 sm:text-[18px]">
            At AETOSMIC, we combine visual design,
            interaction design and frontend engineering
            to create digital experiences where
            aesthetics and functionality work together.
          </p>

          <div className="mt-7 flex justify-center">
            <ProjectButton />
          </div>
        </motion.div>
      </div>

      <DesignBlueprint reducedMotion={reducedMotion} />

      {/* Technical terminology */}

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {[
          "UI / UX",
          "DESIGN TOKENS",
          "MOTION DESIGN",
          "DESIGN SYSTEMS",
          "CREATIVE DEVELOPMENT",
          "FRONTEND ENGINEERING",
        ].map((term) => (
          <span
            key={term}
            className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-neutral-500"
          >
            <span className="h-1 w-1 bg-neutral-500" />
            {term}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Design Engineering Capabilities
======================================== */

function DesignCapabilities({ reducedMotion }) {
  return (
    <section
      aria-labelledby="design-capabilities-heading"
      className="border-t border-[#252525] py-10 sm:py-14 lg:py-16"
    >
      <SectionHeading
        id="design-capabilities-heading"
        label="Design Engineering Disciplines"
        description="From interface concepts to production-ready applications, we engineer experiences across visual systems, interaction and frontend technology."
        reducedMotion={reducedMotion}
      >
        Engineering digital experiences.
      </SectionHeading>

      <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
        {CAPABILITIES.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              key={item.id}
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
                  transition-[transform,color] duration-300
                  group-hover:-translate-y-1
                  group-hover:text-white
                  motion-reduce:translate-y-0
                "
              />

              <p className="mb-3 font-mono text-[10px] tracking-wider text-neutral-500">
                {item.label}
              </p>

              <h3 className="font-['Space_Grotesk',sans-serif] text-xl font-medium tracking-tight sm:text-[25px]">
                {item.title}
              </h3>

              <p className="mt-3 text-[14px] leading-[1.8] text-neutral-400 sm:text-[15px]">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {item.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[13px] leading-relaxed text-neutral-400"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1 w-1 shrink-0 bg-neutral-600"
                    />

                    {feature}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* ========================================
   Motion Laboratory Configuration
======================================== */

const EASINGS = [
  {
    id: "linear",
    name: "Linear",
    ease: "linear",
    css: "linear",
    path: "M30 170L210 30",
    description:
      "Constant movement without acceleration or deceleration.",
  },
  {
    id: "ease-in",
    name: "Ease In",
    ease: [0.42, 0, 1, 1],
    css: "cubic-bezier(0.42, 0, 1, 1)",
    path: "M30 170C105.6 170 210 30 210 30",
    description:
      "A gradual start followed by faster movement.",
  },
  {
    id: "ease-out",
    name: "Ease Out",
    ease: [0, 0, 0.58, 1],
    css: "cubic-bezier(0, 0, 0.58, 1)",
    path: "M30 170C30 170 134.4 30 210 30",
    description:
      "A responsive start with gradual deceleration.",
  },
  {
    id: "ease-in-out",
    name: "Ease In Out",
    ease: [0.42, 0, 0.58, 1],
    css: "cubic-bezier(0.42, 0, 0.58, 1)",
    path: "M30 170C105.6 170 134.4 30 210 30",
    description:
      "Smooth acceleration and deceleration.",
  },
  {
    id: "custom",
    name: "Custom Bézier",
    ease: [0.22, 1, 0.36, 1],
    css: "cubic-bezier(0.22, 1, 0.36, 1)",
    path: "M30 170C69.6 30 94.8 30 210 30",
    description:
      "A fast initial response followed by a soft, extended finish.",
  },
];

/* ========================================
   Interactive Motion Laboratory
======================================== */

function MotionLaboratory({ reducedMotion }) {
  const [selectedEasing, setSelectedEasing] =
    useState("custom");

  const [duration, setDuration] = useState(800);

  const [animationKey, setAnimationKey] = useState(0);

  const selected = EASINGS.find(
    (item) => item.id === selectedEasing
  );

  function replay() {
    setAnimationKey((previous) => previous + 1);
  }

  return (
    <section
      aria-labelledby="motion-heading"
      className="border-t border-[#252525] py-10 sm:py-14 lg:py-16"
    >
      <SectionHeading
        id="motion-heading"
        label="Interactive Experiment / 001"
        description="Motion is not decoration. Explore how duration and easing change the perception and behavior of an interface."
        reducedMotion={reducedMotion}
      >
        The motion laboratory.
      </SectionHeading>

      <div className="mt-9 grid gap-8 border border-[#292929] bg-[#0D0D0D] p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        {/* Animation controls */}

        <div>
          <p className="mb-4 font-mono text-[10px] tracking-wider text-neutral-500">
            EASING FUNCTION
          </p>

          <div
            role="group"
            aria-label="Select animation easing"
            className="space-y-2"
          >
            {EASINGS.map((item) => {
              const active = selectedEasing === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedEasing(item.id);
                    replay();
                  }}
                  className={`
                    flex w-full cursor-pointer
                    items-center justify-between
                    border px-4 py-3 text-left text-sm
                    transition-colors duration-200
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    ${
                      active
                        ? "border-neutral-500 bg-[#1B1B1B] text-white"
                        : "border-[#252525] text-neutral-400 hover:border-neutral-600"
                    }
                  `}
                >
                  {item.name}

                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      active
                        ? "bg-neutral-200"
                        : "bg-neutral-700"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Duration control */}

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <label
                htmlFor="motion-duration"
                className="font-mono text-[10px] tracking-wider text-neutral-400"
              >
                DURATION
              </label>

              <span className="font-mono text-xs text-neutral-300">
                {duration}ms
              </span>
            </div>

            <input
              id="motion-duration"
              type="range"
              min="200"
              max="2000"
              step="100"
              value={duration}
              onChange={(event) =>
                setDuration(Number(event.target.value))
              }
              className="w-full cursor-pointer accent-neutral-200"
            />
          </div>

          <button
            type="button"
            onClick={replay}
            className="
              mt-6 flex cursor-pointer items-center gap-3
              rounded-full bg-neutral-200 px-5 py-3
              text-sm font-medium text-[#090909]
              transition-colors hover:bg-white
              focus-visible:outline-2
              focus-visible:outline-offset-4
            "
          >
            <FiPlay size={15} aria-hidden="true" />
            Replay animation
          </button>
        </div>

        {/* Easing graph and motion preview */}

        <div className="min-w-0">
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-wider text-neutral-500">
            <span>ANIMATION PREVIEW</span>
            <span>{selected.name.toUpperCase()}</span>
          </div>

          <svg
            viewBox="0 0 240 200"
            role="img"
            aria-label={`${selected.name} easing curve`}
            className="mx-auto mt-4 block w-full max-w-[330px]"
          >
            {[30, 65, 100, 135, 170].map((y) => (
              <line
                key={y}
                x1="30"
                y1={y}
                x2="210"
                y2={y}
                stroke="#292929"
              />
            ))}

            {[30, 75, 120, 165, 210].map((x) => (
              <line
                key={x}
                x1={x}
                y1="30"
                x2={x}
                y2="170"
                stroke="#292929"
              />
            ))}

            <path
              d="M30 20V170H220"
              stroke="#666666"
              fill="none"
            />

            <path
              d={selected.path}
              stroke="#EEEEEE"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            <circle
              cx="30"
              cy="170"
              r="4"
              fill="#DDDDDD"
            />

            <circle
              cx="210"
              cy="30"
              r="4"
              fill="#DDDDDD"
            />

            <text
              x="120"
              y="192"
              textAnchor="middle"
              fontSize="8"
              fill="#858585"
              className="font-mono"
            >
              TIME
            </text>

            <text
              x="12"
              y="100"
              transform="rotate(-90 12 100)"
              textAnchor="middle"
              fontSize="8"
              fill="#858585"
              className="font-mono"
            >
              PROGRESS
            </text>
          </svg>

          {/* Responsive animation track */}

          <div className="mt-4 rounded-full border border-[#333333] bg-[#151515] p-2">
            <div className="relative h-9">
              <motion.div
                key={animationKey}
                initial={
                  reducedMotion ? false : { left: "0%" }
                }
                animate={{
                  left: "calc(100% - 36px)",
                }}
                transition={{
                  duration: reducedMotion
                    ? 0
                    : duration / 1000,
                  ease: selected.ease,
                }}
                className="
                  absolute top-0 h-9 w-9
                  rounded-full bg-[#E5E5E5]
                "
              />
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-neutral-400">
            {selected.description}
          </p>

          <div className="mt-4 overflow-x-auto border border-[#252525] bg-[#090909] p-4">
            <code className="whitespace-nowrap font-mono text-[11px] text-neutral-400">
              transition: {duration}ms {selected.css};
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================
   Responsive Layout Configuration
======================================== */

const DEVICES = [
  {
    id: "desktop",
    name: "Desktop",
    width: "100%",
    resolution: "1440px",
    columns: 3,
    icon: FiMonitor,
  },
  {
    id: "tablet",
    name: "Tablet",
    width: "72%",
    resolution: "768px",
    columns: 2,
    icon: FiTablet,
  },
  {
    id: "mobile",
    name: "Mobile",
    width: "42%",
    resolution: "390px",
    columns: 1,
    icon: FiSmartphone,
  },
];

/* ========================================
   Responsive Layout Simulator
======================================== */

function ResponsiveLaboratory({ reducedMotion }) {
  const [device, setDevice] = useState("desktop");

  const selected = DEVICES.find(
    (item) => item.id === device
  );

  return (
    <section
      aria-labelledby="responsive-heading"
      className="border-t border-[#252525] py-10 sm:py-14 lg:py-16"
    >
      <SectionHeading
        id="responsive-heading"
        label="Interactive Experiment / 002"
        description="Responsive design is an adaptive system, not a collection of separate screen layouts. Explore how interface components reorganize across different device sizes."
        reducedMotion={reducedMotion}
      >
        One experience. Every screen.
      </SectionHeading>

      <div className="mt-9 overflow-hidden border border-[#292929] bg-[#0D0D0D]">
        {/* Device controls */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252525] p-4 sm:px-6">
          <div
            role="group"
            aria-label="Select preview device"
            className="flex flex-wrap gap-2"
          >
            {DEVICES.map((item) => {
              const Icon = item.icon;
              const active = item.id === device;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevice(item.id)}
                  className={`
                    flex cursor-pointer items-center gap-2
                    px-3 py-2 text-xs
                    transition-colors duration-200
                    focus-visible:outline-2
                    ${
                      active
                        ? "bg-[#242424] text-white"
                        : "text-neutral-500 hover:text-neutral-200"
                    }
                  `}
                >
                  <Icon size={17} aria-hidden="true" />
                  {item.name}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] text-neutral-500">
            {selected.resolution} / SIMULATED VIEW
          </span>
        </div>

        {/* Responsive interface preview */}

        <div className="flex min-h-[440px] items-start justify-center p-4 sm:p-8 lg:p-12">
          <motion.div
            animate={{ width: selected.width }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              ease: EASE,
            }}
            className="
              min-w-[min(100%,240px)] max-w-[900px]
              overflow-hidden border border-[#444444]
              bg-[#111111]
            "
          >
            {/* Mock browser bar */}

            <div className="flex items-center justify-between gap-2 border-b border-[#303030] p-3">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((item) => (
                  <span
                    key={item}
                    className="h-1.5 w-1.5 rounded-full bg-neutral-600"
                  />
                ))}
              </div>

              <span className="truncate font-mono text-[8px] text-neutral-500">
                design.aetosmic
              </span>
            </div>

            {/* Mock interface navigation */}

            <div className="flex items-center justify-between gap-3 border-b border-[#252525] p-4">
              <span className="text-xs font-bold tracking-tight">
                AETOSMIC
              </span>

              <div className="flex gap-2">
                <span className="h-1 w-5 bg-neutral-600" />
                <span className="h-1 w-5 bg-neutral-600" />
              </div>
            </div>

            {/* Mock hero */}

            <div className="px-4 py-9 text-center sm:px-6">
              <p className="font-mono text-[8px] tracking-wider text-neutral-500">
                DESIGN ENGINEERING
              </p>

              <p
                className="
                  mt-3 font-['Space_Grotesk',sans-serif]
                  text-xl font-medium leading-tight
                  tracking-tight sm:text-2xl
                "
              >
                Form meets function.
              </p>

              <div className="mx-auto mt-4 h-1 w-3/4 max-w-[250px] bg-[#333333]" />

              <div className="mx-auto mt-2 h-1 w-1/2 max-w-[180px] bg-[#333333]" />

              <div className="mx-auto mt-5 h-6 w-20 rounded-full bg-neutral-300" />
            </div>

            {/* Adaptive components */}

            <div
              className="grid gap-2 px-4 pb-5"
              style={{
                gridTemplateColumns: `repeat(${selected.columns}, minmax(0, 1fr))`,
              }}
            >
              {[1, 2, 3].map((item) => (
                <motion.div
                  layout={!reducedMotion}
                  key={item}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                  }}
                  className="min-w-0 border border-[#303030] p-3"
                >
                  <div className="flex aspect-[2/1] items-center justify-center bg-[#1B1B1B]">
                    <FiGrid
                      size={20}
                      aria-hidden="true"
                      className="text-neutral-600"
                    />
                  </div>

                  <p className="mt-3 text-[10px] text-neutral-300">
                    Component 0{item}
                  </p>

                  <div className="mt-2 h-1 w-3/4 bg-[#333333]" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#252525] px-5 py-4 font-mono text-[10px] text-neutral-500">
          <span>ADAPTIVE INTERFACE SYSTEM</span>
          <span>
            {selected.columns} COLUMN
            {selected.columns > 1 ? "S" : ""} /{" "}
            {selected.name.toUpperCase()}
          </span>
        </div>
      </div>
    </section>
  );
}

/* ========================================
   Design Technology Stack
======================================== */

function DesignTechnologyStack({ reducedMotion }) {
  const [category, setCategory] = useState("All");

  const filteredTechnologies =
    category === "All"
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter(
          (item) => item.category === category
        );

  return (
    <section
      aria-labelledby="technology-heading"
      className="border-t border-[#252525] py-10 sm:py-14 lg:py-16"
    >
      <SectionHeading
        id="technology-heading"
        label="Design and Development Ecosystem"
        description="Design tools, frontend frameworks, animation libraries and graphics technologies that connect creative exploration with production engineering."
        reducedMotion={reducedMotion}
      >
        Design engineering toolkit.
      </SectionHeading>

      <div
        role="group"
        aria-label="Filter design technologies"
        className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#252525] pb-3"
      >
        {TECHNOLOGY_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`
              relative cursor-pointer pb-2
              text-[13px] font-medium
              transition-colors duration-200
              focus-visible:outline-2
              ${
                category === item
                  ? "text-white"
                  : "text-neutral-500 hover:text-neutral-200"
              }
            `}
          >
            {item}

            {category === item && (
              <span className="absolute inset-x-0 bottom-0 h-px bg-neutral-200" />
            )}
          </button>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mt-5 font-mono text-[10px] tracking-wider text-neutral-500"
      >
        {String(filteredTechnologies.length).padStart(2, "0")}{" "}
        TECHNOLOGIES
      </p>

      <motion.div
        key={category}
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.25,
        }}
        className="mt-2 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {filteredTechnologies.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="group flex min-w-0 items-center gap-4 border-b border-[#252525] py-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center text-neutral-400 transition-colors group-hover:text-white">
                {Icon ? (
                  <Icon size={30} aria-hidden="true" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="font-mono text-xl font-medium tracking-tight"
                  >
                    {item.initials}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <h3 className="text-[15px] font-medium">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

/* ========================================
   Design Tokens
======================================== */

function DesignTokenSystem({ reducedMotion }) {
  const COLORS = [
    { name: "Background", value: "#090909" },
    { name: "Surface", value: "#151515" },
    { name: "Border", value: "#252525" },
    { name: "Secondary", value: "#858585" },
    { name: "Foreground", value: "#F5F5F5" },
  ];

  return (
    <section
      aria-labelledby="tokens-heading"
      className="grid gap-8 border-t border-[#252525] py-10 sm:py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-16"
    >
      <SectionHeading
        id="tokens-heading"
        label="Systematic Design"
        description="Design tokens establish a shared visual foundation between design and code. Colors, typography, spacing and component states become consistent engineering decisions."
        reducedMotion={reducedMotion}
      >
        A system, not just a screen.
      </SectionHeading>

      <motion.div
        {...getReveal(reducedMotion, 0.15)}
        className="min-w-0"
      >
        {/* Color tokens */}

        <p className="mb-4 font-mono text-[10px] tracking-wider text-neutral-500">
          01 / COLOR TOKENS
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {COLORS.map((color) => (
            <div key={color.name}>
              <div
                className="aspect-square border border-[#353535]"
                style={{
                  backgroundColor: color.value,
                }}
              />

              <p className="mt-2 text-[11px] text-neutral-300">
                {color.name}
              </p>

              <p className="mt-1 font-mono text-[10px] text-neutral-500">
                {color.value}
              </p>
            </div>
          ))}
        </div>

        {/* Typography tokens */}

        <div className="mt-8 border-t border-[#252525] pt-6">
          <p className="mb-5 font-mono text-[10px] tracking-wider text-neutral-500">
            02 / TYPE SCALE
          </p>

          {[
            ["Display", "48px", "text-5xl"],
            ["Heading", "32px", "text-[32px]"],
            ["Title", "24px", "text-2xl"],
            ["Body", "16px", "text-base"],
            ["Caption", "12px", "text-xs"],
          ].map(([name, size, className]) => (
            <div
              key={name}
              className="flex items-baseline justify-between gap-4 border-b border-[#252525] py-3"
            >
              <span
                className={`font-['Space_Grotesk',sans-serif] tracking-tight ${className}`}
              >
                {name}
              </span>

              <span className="font-mono text-[10px] text-neutral-500">
                {size}
              </span>
            </div>
          ))}
        </div>

        {/* Spacing tokens */}

        <div className="mt-8">
          <p className="mb-5 font-mono text-[10px] tracking-wider text-neutral-500">
            03 / SPACING SYSTEM
          </p>

          <div className="flex flex-wrap items-end gap-4">
            {[4, 8, 12, 16, 24, 32, 48, 64].map(
              (size) => (
                <div
                  key={size}
                  className="flex flex-col items-center gap-2"
                >
                  <div
                    className="bg-[#353535]"
                    style={{
                      width: size,
                      height: 24,
                    }}
                  />

                  <span className="font-mono text-[9px] text-neutral-500">
                    {size}px
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ========================================
   Design Engineering Process
======================================== */

function DesignProcess({ reducedMotion }) {
  return (
    <section
      aria-labelledby="design-process-heading"
      className="border-t border-[#252525] py-10 sm:py-14 lg:py-16"
    >
      <SectionHeading
        id="design-process-heading"
        label="Design to Production"
        description="A connected workflow where visual exploration, interaction design and frontend engineering continuously inform each other."
        reducedMotion={reducedMotion}
      >
        From imagination to implementation.
      </SectionHeading>

      <ol className="mt-10 grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {PROCESS.map((step, index) => (
          <motion.li
            key={step.number}
            {...getReveal(reducedMotion, index * 0.07)}
            className="relative min-w-0 border-t border-[#353535] pt-5"
          >
            <span className="absolute -top-px left-0 h-[2px] w-8 bg-neutral-500" />

            <span className="font-mono text-4xl font-medium text-[#555555]">
              {step.number}
            </span>

            <h3 className="mt-4 font-['Space_Grotesk',sans-serif] text-xl font-medium">
              {step.title}
            </h3>

            <p className="mt-3 text-[13px] leading-[1.8] text-neutral-400">
              {step.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ========================================
   Design Philosophy
======================================== */

function DesignPhilosophy({ reducedMotion }) {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="grid gap-10 border-t border-[#252525] py-10 sm:py-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-16"
    >
      <div>
        <SectionHeading
          id="philosophy-heading"
          label="Our Engineering Philosophy"
          description="Good design is not measured by visual complexity. It is measured by how effectively an experience communicates, responds and solves problems."
          reducedMotion={reducedMotion}
        >
          Purpose in every pixel.
        </SectionHeading>

        <div className="mt-6 flex flex-col items-start gap-3">
          <a
            href="https://www.w3.org/WAI/standards-guidelines/wcag/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            WCAG accessibility guidelines
            <FiArrowUpRight size={14} aria-hidden="true" />
          </a>

          <a
            href="https://web.dev/vitals/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            Core Web Vitals
            <FiArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {PRINCIPLES.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.article
              key={item.title}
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

              <h3 className="font-['Space_Grotesk',sans-serif] text-xl font-medium tracking-tight">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.8] text-neutral-400">
                {item.description}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* ========================================
   Project Contact
======================================== */

function DesignContact({ reducedMotion }) {
  return (
    <motion.section
      {...getReveal(reducedMotion)}
      aria-labelledby="design-contact-heading"
      className="flex flex-col items-start justify-between gap-8 border-t border-[#252525] py-10 sm:py-14 lg:flex-row lg:items-center"
    >
      <div>
        <SectionLabel>
          Design / Technology / Experience
        </SectionLabel>

        <h2
          id="design-contact-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(28px,3.5vw,48px)]
            font-medium tracking-[-0.045em]
          "
        >
          Beyond interfaces. Into experiences.
        </h2>

        <p className="mt-4 max-w-[750px] text-[15px] leading-[1.8] text-neutral-400 sm:text-[17px]">
          We bring design and technology together to
          engineer digital experiences that are visually
          considered, technically reliable and
          meaningfully interactive.
        </p>
      </div>

      <ProjectButton />
    </motion.section>
  );
}

/* ========================================
   Main Design Engineering Page
======================================== */

export default function DesignEngineering() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full bg-[#090909] text-[#F5F5F5]">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-16 xl:px-20">

        <DesignHero
          reducedMotion={reducedMotion}
        />

        <DesignCapabilities
          reducedMotion={reducedMotion}
        />

        <MotionLaboratory
          reducedMotion={reducedMotion}
        />

        <ResponsiveLaboratory
          reducedMotion={reducedMotion}
        />

        <DesignTokenSystem
          reducedMotion={reducedMotion}
        />

        <DesignTechnologyStack
          reducedMotion={reducedMotion}
        />

        <DesignProcess
          reducedMotion={reducedMotion}
        />

        <DesignPhilosophy
          reducedMotion={reducedMotion}
        />

        <DesignContact
          reducedMotion={reducedMotion}
        />

      </div>
    </div>
  );
}
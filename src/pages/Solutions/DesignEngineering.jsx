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
  FiZap,
  FiCheckCircle,
} from "react-icons/fi";

import {
  FaFigma,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import "@fontsource-variable/manrope";

/* ========================================
   Configuration
======================================== */

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a design engineering project."
  );

const SECTION_CLASS =
  "border-t border-[#29363C] py-9 sm:py-12 lg:py-14";

const FOCUS_CLASS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B2E2EB]";

/* ========================================
   Design Engineering Capabilities
======================================== */

const CAPABILITIES = [
  {
    title: "Digital Product Design",
    icon: FiGrid,
    description:
      "Design intuitive experiences for SaaS platforms, AI applications and business products.",
    technologies: [
      "UI / UX",
      "Prototyping",
      "Product Strategy",
    ],
  },
  {
    title: "Design Systems",
    icon: FiLayers,
    description:
      "Build consistent and scalable visual foundations across digital products.",
    technologies: [
      "Design Tokens",
      "Component Libraries",
      "Typography",
    ],
  },
  {
    title: "Motion & Interaction",
    icon: FiActivity,
    description:
      "Engineer meaningful animations and interactions that improve the user experience.",
    technologies: [
      "Micro-interactions",
      "Motion Design",
      "Scroll Animations",
    ],
  },
  {
    title: "Creative Development",
    icon: FiCode,
    description:
      "Transform design concepts into functional, expressive and production-ready interfaces.",
    technologies: [
      "Frontend Engineering",
      "SVG",
      "Creative Websites",
    ],
  },
  {
    title: "Responsive Engineering",
    icon: FiSmartphone,
    description:
      "Build adaptive interfaces across screen sizes, devices and interaction methods.",
    technologies: [
      "Mobile First",
      "Fluid Layouts",
      "Adaptive UI",
    ],
  },
  {
    title: "Experience Optimization",
    icon: FiZap,
    description:
      "Improve loading performance, accessibility, visual stability and usability.",
    technologies: [
      "Core Web Vitals",
      "Accessibility",
      "Rendering Performance",
    ],
  },
];

/* ========================================
   Technology Ecosystem
======================================== */

const TECHNOLOGY_GROUPS = [
  {
    title: "Design & Prototyping",
    icon: FiPenTool,
    items: [
      ["Figma", FaFigma, "#B2E2EB"],
      ["Design Tokens", FiLayers],
      ["Prototyping", FiGrid],
    ],
  },
  {
    title: "Frontend Engineering",
    icon: FiCode,
    items: [
      ["React", FaReact, "#61DAFB"],
      ["Next.js", SiNextdotjs],
      ["Vite", SiVite, "#A78BFA"],
      ["TypeScript", SiTypescript, "#3178C6"],
      ["JavaScript", FaJs, "#F7DF1E"],
    ],
  },
  {
    title: "Visual Engineering",
    icon: FiLayers,
    items: [
      ["Tailwind CSS", SiTailwindcss, "#38BDF8"],
      ["CSS", FaCss3Alt, "#699EC8"],
      ["HTML", FaHtml5, "#E98765"],
      ["SVG", FiPenTool],
    ],
  },
  {
    title: "Motion & Graphics",
    icon: FiActivity,
    items: [
      ["Motion", FiActivity],
      ["GSAP", FiZap, "#A8D897"],
      ["Canvas API", FiGrid],
      ["CSS Animations", FaCss3Alt],
    ],
  },
];

/* ========================================
   Motion Configuration
======================================== */

const EASINGS = [
  {
    name: "Linear",
    css: "linear",
    path: "M30 170L210 30",
    description: "Constant movement throughout the animation.",
  },
  {
    name: "Ease In",
    css: "cubic-bezier(0.42,0,1,1)",
    path: "M30 170C105.6 170 210 30 210 30",
    description: "Starts slowly and gradually accelerates.",
  },
  {
    name: "Ease Out",
    css: "cubic-bezier(0,0,0.58,1)",
    path: "M30 170C30 170 134.4 30 210 30",
    description: "Responds quickly and finishes smoothly.",
  },
  {
    name: "Custom Bézier",
    css: "cubic-bezier(0.22,1,0.36,1)",
    path: "M30 170C69.6 30 94.8 30 210 30",
    description: "Fast initial response with a refined finish.",
  },
];

/* ========================================
   Responsive Device Configuration
======================================== */

const DEVICES = [
  {
    name: "Desktop",
    icon: FiMonitor,
    width: "100%",
    columns: 3,
    resolution: "1440px",
  },
  {
    name: "Tablet",
    icon: FiTablet,
    width: "75%",
    columns: 2,
    resolution: "768px",
  },
  {
    name: "Mobile",
    icon: FiSmartphone,
    width: "45%",
    columns: 1,
    resolution: "390px",
  },
];

/* ========================================
   Lightweight Animations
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
          viewport: { once: true, amount: 0.1 },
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
   Shared Typography
======================================== */

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-px w-6 shrink-0 bg-[#A9DCE6]"
      />

      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A9DCE6] sm:text-[11px]">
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
          mt-4 text-[clamp(28px,3.5vw,52px)]
          font-normal leading-[1.15]
          tracking-[-0.045em]
          text-[#F2F5F6] text-balance
        "
      >
        {children}
      </h2>

      {description && (
        <p className="mt-3 max-w-[750px] text-[14px] leading-[1.8] text-[#A1ADB3] sm:text-[16px]">
          {description}
        </p>
      )}
    </div>
  );
}

/* ========================================
   Project Button
======================================== */

function ProjectButton({
  children = "Discuss your project",
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group inline-flex min-h-12 w-fit max-w-full
        items-center justify-center gap-4
        rounded-full bg-[#B2E2EB]

        px-5 py-3 sm:px-6

        text-[13px] font-semibold text-[#101619]

        transition-colors duration-200
        hover:bg-[#D0EFF4]

        ${FOCUS_CLASS}
      `}
    >
      {children}

      <FiArrowUpRight
        size={18}
        aria-hidden="true"
        className="
          shrink-0 transition-[translate] duration-200
          motion-safe:group-hover:-translate-y-0.5
          motion-safe:group-hover:translate-x-0.5
          motion-reduce:transition-none
        "
      />
    </a>
  );
}

/* ========================================
   Typography Blueprint
======================================== */

function TypographyBlueprint() {
  return (
    <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[#29363C] bg-[#141B1F] p-4 sm:p-5">

      <div className="flex justify-between gap-2 text-[10px] font-medium uppercase tracking-wider text-[#82969F]">
        <span>01 / Typography</span>
        <span>Type system</span>
      </div>

      <svg
        viewBox="0 0 300 210"
        aria-hidden="true"
        className="mx-auto block w-full max-w-[260px]"
      >
        {[35, 85, 160, 195].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="300"
            y2={y}
            stroke="#496069"
            strokeDasharray="4 5"
            strokeWidth="0.7"
          />
        ))}

        <path
          d="M20 15V200M280 15V200"
          stroke="#35474E"
          strokeDasharray="4 5"
          fill="none"
        />

        <text
          x="150"
          y="160"
          textAnchor="middle"
          fill="#E3E8EB"
          fontSize="165"
          fontWeight="500"
          letterSpacing="-10"
        >
          Aa
        </text>

        <g fill="#82969F" fontSize="8">
          <text x="5" y="29">ASCENDER</text>
          <text x="5" y="79">X-HEIGHT</text>
          <text x="5" y="154">BASELINE</text>
          <text x="5" y="207">DESCENDER</text>
        </g>
      </svg>

      <div className="flex justify-between text-[10px] text-[#A1ADB3]">
        <span>Manrope Variable</span>
        <span>400 — 800</span>
      </div>
    </div>
  );
}

/* ========================================
   Geometry Blueprint
======================================== */

function GeometryBlueprint() {
  return (
    <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[#29363C] bg-[#141B1F] p-4 sm:p-5">

      <div className="flex justify-between gap-2 text-[10px] font-medium uppercase tracking-wider text-[#82969F]">
        <span>02 / Geometry</span>
        <span>Vector system</span>
      </div>

      <svg
        viewBox="0 0 300 210"
        aria-hidden="true"
        className="mx-auto block w-full max-w-[260px]"
      >
        {[45, 70, 95].map((radius) => (
          <circle
            key={radius}
            cx="150"
            cy="105"
            r={radius}
            fill="none"
            stroke="#29363C"
          />
        ))}

        <rect
          x="60"
          y="15"
          width="180"
          height="180"
          fill="none"
          stroke="#35474E"
        />

        <path
          d="M60 195V15H150M240 15V195H150"
          stroke="#82969F"
          strokeDasharray="4 5"
          fill="none"
        />

        <path
          d="M60 195C60 15 240 195 240 15"
          stroke="#B2E2EB"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {[
          [60, 195],
          [60, 15],
          [240, 195],
          [240, 15],
        ].map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x - 4}
            y={y - 4}
            width="8"
            height="8"
            fill="#141B1F"
            stroke="#B2E2EB"
          />
        ))}

        <circle
          cx="150"
          cy="105"
          r="5"
          fill="#141B1F"
          stroke="#B2E2EB"
        />
      </svg>

      <div className="flex justify-between text-[10px] text-[#A1ADB3]">
        <span>Cubic Bézier</span>
        <span>Vector geometry</span>
      </div>
    </div>
  );
}

/* ========================================
   Interactive Component Blueprint
======================================== */

function ComponentBlueprint() {
  const [enabled, setEnabled] = useState(true);
  const [pressed, setPressed] = useState(false);
  const [value, setValue] = useState(65);

  return (
    <div className="flex min-w-0 flex-col justify-between gap-5 rounded-lg border border-[#29363C] bg-[#141B1F] p-4 sm:p-5">

      <div className="flex justify-between gap-2 text-[10px] font-medium uppercase tracking-wider text-[#82969F]">
        <span>03 / Components</span>
        <span>UI system</span>
      </div>

      <div className="space-y-5">

        {/* Interactive button */}

        <button
          type="button"
          aria-pressed={pressed}
          onClick={() => setPressed((previous) => !previous)}
          className={`
            flex min-h-11 w-full cursor-pointer
            items-center justify-between gap-3
            rounded-full bg-[#B2E2EB]

            px-4 py-2
            text-[12px] font-semibold text-[#101619]

            transition-[scale,background-color] duration-150
            hover:bg-[#D0EFF4]
            motion-safe:active:scale-[0.98]

            ${FOCUS_CLASS}
          `}
        >
          {pressed ? "Interaction complete" : "Explore interaction"}

          {pressed ? (
            <FiCheckCircle size={17} aria-hidden="true" />
          ) : (
            <FiArrowUpRight size={17} aria-hidden="true" />
          )}
        </button>

        {/* Accessible switch */}

        <div className="flex items-center justify-between gap-3 border-b border-[#29363C] pb-3">
          <span className="text-[12px] text-[#A1ADB3]">
            Component state
          </span>

          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label="Toggle component state"
            onClick={() => setEnabled((previous) => !previous)}
            className={`
              relative flex h-11 w-14 shrink-0
              cursor-pointer items-center
              rounded-full

              ${FOCUS_CLASS}
            `}
          >
            <span
              aria-hidden="true"
              className={`
                relative flex h-7 w-14 items-center
                rounded-full p-1
                transition-colors duration-200

                ${enabled ? "bg-[#B2E2EB]" : "bg-[#35474E]"}
              `}
            >
              <span
                className={`
                  h-5 w-5 rounded-full bg-[#101619]
                  transition-[translate] duration-200
                  motion-reduce:transition-none

                  ${enabled ? "translate-x-7" : "translate-x-0"}
                `}
              />
            </span>
          </button>
        </div>

        {/* Variable control */}

        <div>
          <div className="mb-2 flex justify-between text-[12px] text-[#A1ADB3]">
            <label htmlFor="component-variable">
              Variable
            </label>

            <span className="tabular-nums text-[#B2E2EB]">
              {value}%
            </span>
          </div>

          <input
            id="component-variable"
            type="range"
            min="0"
            max="100"
            value={value}
            onChange={(event) =>
              setValue(Number(event.target.value))
            }
            className="h-7 w-full cursor-pointer accent-[#B2E2EB]"
          />
        </div>
      </div>

      <p className="text-[10px] text-[#82969F]">
        Interactive component states
      </p>
    </div>
  );
}

/* ========================================
   Design Hero
======================================== */

function DesignHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="design-heading"
      className="py-10 sm:py-14 lg:py-16"
    >
      <motion.div {...reveal(reducedMotion)}>
        <SectionLabel>
          Solutions / Design Engineering
        </SectionLabel>

        <div className="mx-auto mt-7 max-w-[1100px] text-center sm:mt-10">

          <h1
            id="design-heading"
            className="
              text-[clamp(34px,5vw,76px)]
              font-normal leading-[1.12]
              tracking-[-0.05em]
              text-[#F2F5F6] text-balance
            "
          >
            Designed with intent.{" "}

            <span className="block text-[#B2E2EB]">
              Engineered with precision.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[720px] text-[15px] leading-[1.8] text-[#A1ADB3] sm:text-[17px]">
            We combine digital product design, interaction
            design and frontend engineering to create
            intelligent, accessible and high-performance
            experiences.
          </p>

          <div className="mt-6 flex justify-center">
            <ProjectButton />
          </div>
        </div>
      </motion.div>

      {/* Compact design blueprint */}

      <motion.div
        {...reveal(reducedMotion, 0.08)}
        className="
          mx-auto mt-9 grid max-w-[1250px]
          grid-cols-1 gap-3

          sm:mt-12 sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        <TypographyBlueprint />
        <GeometryBlueprint />
        <ComponentBlueprint />
      </motion.div>
    </section>
  );
}

/* ========================================
   Capability Item
======================================== */

function CapabilityItem({ item }) {
  const Icon = item.icon;

  return (
    <article className="group min-w-0 border-t border-[#29363C] pt-5 transition-colors duration-200 hover:border-[#A9DCE6]">

      <Icon
        size={34}
        strokeWidth={1.4}
        aria-hidden="true"
        className="
          mb-4 text-[#82969F]

          transition-[color,translate] duration-250
          group-hover:text-[#B2E2EB]

          motion-safe:group-hover:-translate-y-1
          motion-reduce:transition-none
        "
      />

      <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.025em] text-[#E3E8EB] sm:text-[20px]">
        {item.title}
      </h3>

      <p className="mt-3 text-[14px] leading-[1.75] text-[#A1ADB3] xl:text-[15px]">
        {item.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {item.technologies.map((technology) => (
          <li
            key={technology}
            className="rounded border border-[#29363C] px-2.5 py-1.5 text-[11px] leading-relaxed text-[#B9C4CA]"
          >
            {technology}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ========================================
   Design Capabilities
======================================== */

function DesignCapabilities({ reducedMotion }) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className={SECTION_CLASS}
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>
        <SectionHeading
          id="capabilities-heading"
          label="Design Engineering"
        >
          Engineering digital{" "}

          <span className="text-[#B2E2EB]">
            experiences.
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
   Motion Laboratory
======================================== */

function MotionLaboratory({ reducedMotion }) {
  const [easing, setEasing] = useState(3);
  const [duration, setDuration] = useState(600);
  const [animationKey, setAnimationKey] = useState(0);

  const selected = EASINGS[easing];

  function replay() {
    setAnimationKey((previous) => previous + 1);
  }

  return (
    <section
      aria-labelledby="motion-heading"
      className={SECTION_CLASS}
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>
        <SectionHeading
          id="motion-heading"
          label="Interactive Engineering / 01"
          description="Explore how timing and easing influence the behavior of a digital interface."
        >
          Motion with{" "}

          <span className="text-[#B2E2EB]">
            meaning.
          </span>
        </SectionHeading>
      </motion.div>

      <div className="mt-7 grid gap-7 rounded-xl border border-[#29363C] bg-[#141B1F] p-5 sm:p-7 lg:grid-cols-2 lg:gap-12">

        {/* Animation controls */}

        <div className="min-w-0">

          <p className="mb-3 text-[11px] font-medium uppercase tracking-wider text-[#82969F]">
            Easing function
          </p>

          <div
            role="group"
            aria-label="Select animation easing"
            className="grid grid-cols-2 gap-2"
          >
            {EASINGS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={easing === index}
                onClick={() => {
                  setEasing(index);
                  replay();
                }}
                className={`
                  min-h-11 cursor-pointer rounded-md
                  border px-3 py-2.5
                  text-left text-[12px] font-medium

                  transition-colors duration-200

                  ${FOCUS_CLASS}

                  ${
                    easing === index
                      ? "border-[#82969F] bg-[#20292E] text-[#B2E2EB]"
                      : "border-[#29363C] text-[#A1ADB3] hover:bg-[#182126]"
                  }
                `}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Duration */}

          <div className="mt-6">
            <div className="mb-2 flex justify-between gap-3 text-[12px] text-[#A1ADB3]">

              <label htmlFor="motion-duration">
                Duration
              </label>

              <span className="tabular-nums text-[#B2E2EB]">
                {duration}ms
              </span>
            </div>

            <input
              id="motion-duration"
              type="range"
              min="200"
              max="1500"
              step="100"
              value={duration}
              onChange={(event) =>
                setDuration(Number(event.target.value))
              }
              className="h-7 w-full cursor-pointer accent-[#B2E2EB]"
            />
          </div>

          <button
            type="button"
            onClick={replay}
            className={`
              mt-5 inline-flex min-h-11 cursor-pointer
              items-center gap-3 rounded-full
              bg-[#B2E2EB] px-5 py-2.5
              text-[12px] font-semibold text-[#101619]

              transition-colors duration-200
              hover:bg-[#D0EFF4]

              ${FOCUS_CLASS}
            `}
          >
            <FiPlay size={15} aria-hidden="true" />
            Replay animation
          </button>

          <p className="mt-4 text-[13px] leading-relaxed text-[#A1ADB3]">
            {selected.description}
          </p>
        </div>

        {/* Easing graph */}

        <div className="min-w-0">

          <svg
            viewBox="0 0 240 200"
            role="img"
            aria-label={`${selected.name} easing curve`}
            className="mx-auto block w-full max-w-[230px]"
          >
            {[30, 65, 100, 135, 170].map((y) => (
              <line
                key={y}
                x1="30"
                y1={y}
                x2="210"
                y2={y}
                stroke="#29363C"
              />
            ))}

            {[30, 75, 120, 165, 210].map((x) => (
              <line
                key={x}
                x1={x}
                y1="30"
                x2={x}
                y2="170"
                stroke="#29363C"
              />
            ))}

            <path
              d="M30 20V170H220"
              stroke="#82969F"
              fill="none"
            />

            <path
              d={selected.path}
              stroke="#B2E2EB"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />

            <circle cx="30" cy="170" r="3" fill="#B2E2EB" />
            <circle cx="210" cy="30" r="3" fill="#B2E2EB" />

            <text
              x="120"
              y="192"
              textAnchor="middle"
              fontSize="8"
              fill="#82969F"
            >
              TIME
            </text>

            <text
              x="12"
              y="100"
              transform="rotate(-90 12 100)"
              textAnchor="middle"
              fontSize="8"
              fill="#82969F"
            >
              PROGRESS
            </text>
          </svg>

          {/* Transform-based animation track */}

          <div className="mt-3 overflow-hidden rounded-full border border-[#35474E] bg-[#101619] p-2">

            <motion.div
              key={animationKey}
              initial={
                reducedMotion ? false : { x: "0%" }
              }
              animate={{ x: "100%" }}
              transition={{
                duration: reducedMotion ? 0 : duration / 1000,
                ease:
                  easing === 0
                    ? "linear"
                    : easing === 1
                      ? [0.42, 0, 1, 1]
                      : easing === 2
                        ? [0, 0, 0.58, 1]
                        : EASE,
              }}
              className="relative mr-8 h-8"
            >
              <span className="absolute left-0 top-0 h-8 w-8 rounded-full bg-[#B2E2EB]" />
            </motion.div>

          </div>

          <div className="mt-3 rounded-md border border-[#29363C] bg-[#101619] p-3">

            <code className="block break-all font-mono text-[11px] leading-relaxed text-[#A1ADB3]">
              transition: transform {duration}ms {selected.css};
            </code>

          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================
   Responsive Laboratory
======================================== */

function ResponsiveLaboratory({ reducedMotion }) {
  const [device, setDevice] = useState(0);

  const selected = DEVICES[device];

  return (
    <section
      aria-labelledby="responsive-heading"
      className={SECTION_CLASS}
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>
        <SectionHeading
          id="responsive-heading"
          label="Interactive Engineering / 02"
          description="Adaptive interfaces engineered around different devices, screen sizes and interaction methods."
        >
          One experience.{" "}

          <span className="text-[#B2E2EB]">
            Every screen.
          </span>
        </SectionHeading>
      </motion.div>

      <div className="mt-7 overflow-hidden rounded-xl border border-[#29363C] bg-[#141B1F]">

        {/* Device controls */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#29363C] p-4">

          <div
            role="group"
            aria-label="Select preview device"
            className="flex flex-wrap gap-2"
          >
            {DEVICES.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={device === index}
                  onClick={() => setDevice(index)}
                  className={`
                    flex min-h-11 cursor-pointer
                    items-center gap-2 rounded-md
                    px-3 py-2 text-[12px]

                    transition-colors duration-200

                    ${FOCUS_CLASS}

                    ${
                      device === index
                        ? "bg-[#20292E] text-[#B2E2EB]"
                        : "text-[#A1ADB3] hover:bg-[#182126]"
                    }
                  `}
                >
                  <Icon size={17} aria-hidden="true" />
                  {item.name}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] text-[#82969F]">
            {selected.resolution} / Simulated view
          </span>
        </div>

        {/* Responsive interface */}

        <div className="flex min-h-[330px] items-start justify-center p-4 sm:p-7">

          <div
            style={{ width: selected.width }}
            className="
              min-w-[min(100%,240px)]
              max-w-[850px]

              overflow-hidden rounded-md
              border border-[#35474E]
              bg-[#101619]

              transition-[width] duration-300
              motion-reduce:transition-none
            "
          >
            {/* Browser bar */}

            <div className="flex items-center justify-between gap-2 border-b border-[#29363C] px-3 py-2.5">

              <div
                aria-hidden="true"
                className="flex gap-1.5"
              >
                {[0, 1, 2].map((item) => (
                  <span
                    key={item}
                    className="h-1.5 w-1.5 rounded-full bg-[#496069]"
                  />
                ))}
              </div>

              <span className="truncate text-[9px] text-[#82969F]">
                design.aetosmic
              </span>
            </div>

            {/* Preview navigation */}

            <div className="flex items-center justify-between gap-3 border-b border-[#29363C] p-3">

              <span className="text-[12px] font-extrabold tracking-tight text-[#E3E8EB]">
                AETOSMIC
              </span>

              <div aria-hidden="true" className="flex gap-2">
                <span className="h-1 w-4 bg-[#496069]" />
                <span className="h-1 w-4 bg-[#496069]" />
              </div>
            </div>

            {/* Preview hero */}

            <div className="px-3 py-7 text-center">

              <p className="text-[8px] uppercase tracking-wider text-[#82969F]">
                Design engineering
              </p>

              <p className="mt-3 text-[clamp(18px,2.5vw,28px)] font-normal leading-tight tracking-[-0.04em] text-[#E3E8EB]">
                Form meets{" "}
                <span className="text-[#B2E2EB]">
                  function.
                </span>
              </p>

              <div className="mx-auto mt-4 h-1 w-3/4 max-w-[230px] rounded bg-[#29363C]" />

              <div className="mx-auto mt-2 h-1 w-1/2 max-w-[150px] rounded bg-[#29363C]" />

              <div className="mx-auto mt-5 h-6 w-20 rounded-full bg-[#B2E2EB]" />

            </div>

            {/* Adaptive component grid */}

            <div
              style={{
                gridTemplateColumns: `repeat(${selected.columns}, minmax(0, 1fr))`,
              }}
              className="grid gap-2 px-3 pb-4"
            >
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="min-w-0 rounded border border-[#29363C] p-2"
                >
                  <div className="flex aspect-[2/1] items-center justify-center rounded bg-[#182126]">

                    <FiGrid
                      size={18}
                      aria-hidden="true"
                      className="text-[#82969F]"
                    />
                  </div>

                  <p className="mt-2 text-[10px] leading-snug text-[#A1ADB3]">
                    Component 0{item}
                  </p>

                  <div className="mt-2 h-1 w-3/4 rounded bg-[#29363C]" />

                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-[#29363C] px-4 py-3 text-[10px] text-[#82969F]">

          <span>Adaptive interface system</span>

          <span aria-live="polite">
            {selected.columns}{" "}
            {selected.columns === 1 ? "column" : "columns"}{" "}
            / {selected.name}
          </span>
        </div>
      </div>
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

        <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#E3E8EB]">
          {group.title}
        </h3>
      </div>

      <ul className="flex flex-wrap gap-2">

        {group.items.map(([name, Icon, color]) => (
          <li
            key={name}
            className="
              group flex min-w-0 items-center gap-2.5
              rounded-md border border-[#29363C]
              px-3 py-2.5

              transition-colors duration-200
              hover:border-[#496069]
              hover:bg-[#182126]
            "
          >
            <Icon
              size={18}
              aria-hidden="true"
              style={{ color: color || "#A9DCE6" }}
              className="
                shrink-0 transition-[scale] duration-200
                motion-safe:group-hover:scale-110
                motion-reduce:transition-none
              "
            />

            <span className="text-[12px] font-medium leading-relaxed text-[#C9D3D8] sm:text-[13px]">
              {name}
            </span>

          </li>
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
      className={SECTION_CLASS}
    >
      <motion.div {...reveal(reducedMotion, 0, true)}>

        <SectionHeading
          id="technology-heading"
          label="Engineering Ecosystem"
          description="Modern design tools, frontend frameworks and graphics technologies connecting creative exploration with production engineering."
        >
          Technologies behind{" "}

          <span className="text-[#B2E2EB]">
            the experience.
          </span>
        </SectionHeading>

      </motion.div>

      <motion.div
        {...reveal(reducedMotion, 0.05, true)}
        className="
          mt-8 grid grid-cols-1 gap-8
          sm:grid-cols-2
          lg:gap-x-12 lg:gap-y-10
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
   Design Contact
======================================== */

function DesignContact({ reducedMotion }) {
  return (
    <motion.section
      {...reveal(reducedMotion, 0, true)}
      aria-labelledby="contact-heading"
      className={SECTION_CLASS}
    >
      {/* Engineering principles */}

      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3">

        {[
          "Performance First",
          "Accessible Design",
          "Responsive Engineering",
          "Reusable Components",
        ].map((item) => (
          <span
            key={item}
            className="flex items-center gap-2 text-[12px] text-[#A1ADB3]"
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

      <div className="flex flex-col items-start justify-between gap-6 border-t border-[#29363C] pt-8 lg:flex-row lg:items-center">

        <div>
          <h2
            id="contact-heading"
            className="
              text-[clamp(28px,3.5vw,48px)]
              font-normal leading-[1.15]
              tracking-[-0.045em]
              text-[#F2F5F6]
            "
          >
            Beyond interfaces.{" "}

            <span className="text-[#B2E2EB]">
              Into experiences.
            </span>
          </h2>

          <p className="mt-3 max-w-[650px] text-[14px] leading-[1.8] text-[#A1ADB3] sm:text-[16px]">
            Bring design and engineering together to create
            purposeful digital products.
          </p>
        </div>

        <ProjectButton />

      </div>
    </motion.section>
  );
}

/* ========================================
   Main Design Engineering Page
======================================== */

export default function DesignEngineering() {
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
        <DesignHero reducedMotion={reducedMotion} />

        <DesignCapabilities reducedMotion={reducedMotion} />

        <MotionLaboratory reducedMotion={reducedMotion} />

        <ResponsiveLaboratory reducedMotion={reducedMotion} />

        <TechnologyStack reducedMotion={reducedMotion} />

        <DesignContact reducedMotion={reducedMotion} />

      </div>
    </div>
  );
}
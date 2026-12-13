import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import { ArrowUpRight } from "lucide-react";

const NAVBAR_HEIGHT = 76;

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a project."
  );

/* ========================================
   Company Introduction
======================================== */

function Introduction() {
  return (
    <h1
      id="hero-heading"
      className="
        mx-auto max-w-[1100px]
        text-center
        font-['Space_Grotesk',sans-serif]
        text-[clamp(24px,3.2vw,50px)]
        font-medium leading-[1.3]
        tracking-[-0.045em]
        text-[#F5F5F5]
        text-balance
      "
    >
      Aetosmic builds custom software,
      AI and cybersecurity solutions.{" "}

      <span className="text-[#929292]">
        Researching the next generation
        of technology.
      </span>
    </h1>
  );
}

/* ========================================
   Customized Chat Button
======================================== */

function ChatButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Aetosmic on WhatsApp"
      className="
        group inline-flex shrink-0
        items-center gap-4

        rounded-full
        border border-[#303030]
        bg-[#171717]
        py-1.5 pl-5 pr-1.5
        text-[#F5F5F5]

        transition-colors duration-300
        hover:bg-[#242424]
        hover:border-neutral-600

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white

        sm:gap-6 sm:pl-6
      "
    >
      {/* Waterfall text */}

      <span
        className="
          relative h-5 overflow-hidden
          whitespace-nowrap
          text-[13px] font-medium
          sm:text-[14px]
        "
      >
        <span
          className="
            block h-5 leading-5
            transition-transform duration-300
            group-hover:-translate-y-full
            motion-reduce:transform-none
            motion-reduce:translate-y-0
          "
        >
          Chat with us
        </span>

        <span
          aria-hidden="true"
          className="
            absolute left-0 top-full
            h-5 leading-5
            transition-transform duration-300
            group-hover:-translate-y-full
            motion-reduce:hidden
          "
        >
          Chat with us
        </span>
      </span>

      {/* Arrow */}

      <span
        className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-full
          bg-[#F5F5F5] text-[#090909]
          sm:h-11 sm:w-11
        "
      >
        <ArrowUpRight
          size={19}
          strokeWidth={1.6}
          aria-hidden="true"
          className="
            transition-transform duration-300
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            motion-reduce:transform-none
            motion-reduce:translate-0
          "
        />
      </span>
    </a>
  );
}
/* ========================================
   Metallic Glass Wordmark
======================================== */
function GlassWordmark() {
  return (
    <svg
      viewBox="0 0 1000 180"
      aria-hidden="true"
      className="
        pointer-events-none
        relative z-10
        block h-auto w-[94%]
        select-none
      "
    >
      <defs>
        <linearGradient
          id="hero-dark-wordmark"
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#414141" />
          <stop offset="50%" stopColor="#292929" />
          <stop offset="100%" stopColor="#171717" />
        </linearGradient>
      </defs>

      <text
        x="500"
        y="148"
        textAnchor="middle"
        textLength="980"
        lengthAdjust="spacingAndGlyphs"
        fill="url(#hero-dark-wordmark)"
        stroke="#505050"
        strokeWidth="0.6"
        className="
          font-['Space_Grotesk',sans-serif]
          text-[160px] font-bold
        "
      >
        AETOSMIC
      </text>
    </svg>
  );
}
/* ========================================
   Lightweight Metallic Screen
======================================== */

function LiquidScreen({
  contentVisibility = "visible",
}) {
  return (
    <div
      className="
        relative isolate flex
        h-full w-full
        items-center justify-center
        overflow-hidden
        bg-[#0C0C0C]
        ring-1 ring-inset ring-[#222222]
      "
    >
      {/* Top screen information */}

      <div
        className="
          absolute left-[5%] right-[5%]
          top-[6%] z-20
          flex items-center justify-between gap-4
        "
      >
        <div
          aria-hidden="true"
          className="
            flex items-center gap-2
            text-[10px] font-medium
            tracking-[0.18em]
            text-neutral-400
            sm:text-[12px]
          "
        >
          <span
            className="
              h-1.5 w-1.5
              rounded-full bg-neutral-500
            "
          />

          AETOSMIC
        </div>

        <span
          className="
            hidden text-[10px]
            font-medium tracking-[0.15em]
            text-neutral-400 sm:block
          "
        >
          ENGINEERED FOR TOMORROW
        </span>
      </div>

      {/* Dark brand typography */}

      <GlassWordmark />

      {/* Bottom screen content */}

      <motion.div
        style={{
          visibility: contentVisibility,
        }}
        className="
          absolute bottom-[6%]
          left-[5%] right-[5%]
          z-20 flex flex-wrap
          items-end justify-between gap-3
        "
      >
        <p
          className="
            text-[11px] font-medium
            leading-relaxed text-neutral-400
            sm:text-[15px]
          "
        >
          Technology.
          <br />
          Without boundaries.
        </p>

        <ChatButton />
      </motion.div>
    </div>
  );
}

/* ========================================
   Reduced Motion Layout
======================================== */

function StaticHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full bg-[#090909]"
    >
      <div
        className="
          flex min-h-[calc(100svh-76px)]
          items-center justify-center
          px-6 py-12
          sm:px-12 lg:px-20
        "
      >
        <Introduction />
      </div>

      <div
        className="
          mx-auto h-[65svh]
          min-h-[320px]
          max-w-[1600px]
          px-3 pb-3
          sm:px-6 lg:px-10
        "
      >
        <LiquidScreen />
      </div>
    </section>
  );
}

/* ========================================
   Scroll Driven Hero
======================================== */
function ScrollHero() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: [
      `start ${NAVBAR_HEIGHT}px`,
      "end end",
    ],
  });

  // Introduction fades out on scroll.
  const introOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.65],
    [1, 1, 0]
  );

  const introY = useTransform(
    scrollYProgress,
    [0, 0.8],
    [0, -40]
  );

  // Screen is partially visible initially.
  const screenY = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    ["60%", "0%", "0%"]
  );

  // Screen expands horizontally.
  const screenWidth = useTransform(
    scrollYProgress,
    [0, 0.4, 0.85, 1],
    ["75%", "90%", "100%", "100%"]
  );

  // Corners become square as the screen expands.
  const screenRadius = useTransform(
    scrollYProgress,
    [0, 0.85],
    [24, 0]
  );

  // Prevent interaction until the bottom content is visible.
  const contentVisibility = useTransform(
    scrollYProgress,
    (progress) =>
      progress >= 0.85 ? "visible" : "hidden"
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="
        relative isolate w-full
        h-[calc(145svh-76px)]
        bg-[#090909] text-white
        sm:h-[calc(155svh-76px)]
      "
    >
      {/* Sticky viewport */}

      <div
        className="
          sticky top-[76px]
          h-[calc(100svh-76px)]
          w-full overflow-hidden
        "
      >
        {/* Company introduction */}

        <motion.div
          style={{
            opacity: introOpacity,
            y: introY,
          }}
          className="
            absolute inset-x-0 top-0
            flex h-[60%]
            items-center justify-center
            px-6 sm:px-12 lg:px-20
          "
        >
          <Introduction />
        </motion.div>

        {/* Screen vertical movement */}

        <motion.div
          style={{
            y: screenY,
          }}
          className="
            absolute inset-0 z-20
            flex items-center justify-center
          "
        >
          {/* Screen horizontal expansion */}

          <motion.div
            style={{
              width: screenWidth,
              borderRadius: screenRadius,
            }}
            className="
              relative h-full
              shrink-0 overflow-hidden
            "
          >
            <LiquidScreen
              contentVisibility={contentVisibility}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================
   Main Hero
======================================== */

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return reducedMotion
    ? <StaticHero />
    : <ScrollHero />;
}
import { motion, useReducedMotion } from "motion/react";
import { FiArrowUpRight } from "react-icons/fi";

import "@fontsource-variable/manrope";

const EASE = [0.22, 1, 0.36, 1];

const EYE_IMAGE =
  `${import.meta.env.BASE_URL}images/cybernetic-eye.webp`;

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a project."
  );

/* ========================================
   Animation Configuration
======================================== */

function reveal(reducedMotion, delay = 0) {
  return {
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 12 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Hero Background
======================================== */

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        bg-[radial-gradient(ellipse_at_50%_40%,#20292E_0%,#141B1F_45%,#0B0F12_100%)]
      "
    >
      <div
        className="
          absolute inset-x-0 bottom-0 h-[15%]
          bg-linear-to-t
          from-[#090909] to-transparent
        "
      />
    </div>
  );
}

/* ========================================
   Top Information
======================================== */

function HeroInformation({ reducedMotion }) {
  return (
    <motion.div
      {...reveal(reducedMotion)}
      className="
        relative z-30 flex items-center
        justify-between gap-4
      "
    >
      <span
        className="
          text-[9px] font-medium uppercase
          tracking-[0.14em] text-[#A1ADB3]
          sm:text-[11px]
        "
      >
        Independent technology company
      </span>

      <div className="hidden items-center gap-3 sm:flex">
        <span className="h-px w-6 bg-[#A9DCE6]" />

        <span
          className="
            text-[10px] font-medium uppercase
            tracking-[0.15em] text-[#D4DDE1]
          "
        >
          Designed for a smarter digital world
        </span>

        <span className="h-px w-6 bg-[#A9DCE6]" />
      </div>
    </motion.div>
  );
}

/* ========================================
   Full Width Brand Typography
======================================== */

function BrandTypography({ reducedMotion }) {
  return (
    <motion.div
      {...reveal(reducedMotion, 0.05)}
      aria-hidden="true"
      className="
        pointer-events-none relative z-10
        w-full select-none
      "
    >
      <svg
        viewBox="0 0 1000 155"
        className="block h-auto w-full"
      >
        <defs>
          <linearGradient
            id="aetosmic-hero-silver"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#E3E8EB"
            />

            <stop
              offset="100%"
              stopColor="#A0ADB5"
            />
          </linearGradient>
        </defs>

        <text
          x="500"
          y="136"
          textAnchor="middle"
          textLength="990"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#aetosmic-hero-silver)"
          className="
            font-['Manrope_Variable',sans-serif]
            text-[165px]
            font-extrabold
            tracking-[-4px]
          "
        >
          AETOSMIC
        </text>
      </svg>
    </motion.div>
  );
}

/* ========================================
   Cybernetic Eye
======================================== */

function CyberneticEye({ reducedMotion }) {
  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              scale: 0.96,
              y: 8,
            }
      }
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.85,
        delay: reducedMotion ? 0 : 0.1,
        ease: EASE,
      }}
      className="
        pointer-events-none relative
        flex h-full w-full
        items-center justify-center
      "
    >
      <img
        src={EYE_IMAGE}
        alt=""
        fetchPriority="high"
        loading="eager"
        decoding="async"
        draggable={false}
        className="
          block w-full
          max-w-[850px]

          max-h-[28svh]
          sm:max-h-[34svh]
          lg:max-h-[48svh]

          select-none object-contain
        "
      />
    </motion.div>
  );
}

/* ========================================
   Company Introduction
======================================== */

function HeroIntroduction({ reducedMotion }) {
  return (
    <motion.div
      {...reveal(reducedMotion, 0.15)}
      className="
        relative z-30
        w-full max-w-[400px]
      "
    >
      {/* Proper heading typography */}

      <h1
        id="hero-heading"
        className="
          font-normal
          text-[clamp(27px,3.1vw,48px)]

          leading-[1.12]
          tracking-[-0.045em]

          text-[#F2F5F6]

          lg:text-[clamp(27px,min(2.65vw,5.5svh),46px)]
        "
      >
        <span className="block">
          Building
        </span>{" "}

        <span className="block">
          Intelligent Digital
        </span>{" "}

        <span className="block text-[#B2E2EB]">
          Experiences
        </span>
      </h1>

      {/* Accent line */}

      <span
        aria-hidden="true"
        className="
          mt-4 block h-[2px] w-10
          bg-[#A9DCE6]
          lg:mt-5
        "
      />

      {/* Company description */}

      <p
        className="
          mt-4 max-w-[340px]

          text-[12px] font-normal
          leading-[1.7]
          tracking-[-0.01em]

          text-[#B9C4CA]

          sm:text-[13px]
          xl:text-[14px]
        "
      >
        Custom software, AI and cybersecurity
        solutions that help ambitious organizations
        build, scale and stay secure in a
        digital-first world.
      </p>
    </motion.div>
  );
}

/* ========================================
   Project Button
======================================== */

function ProjectButton({ reducedMotion }) {
  return (
    <motion.div
      {...reveal(reducedMotion, 0.2)}
      className="
        relative z-30 flex items-center
        lg:justify-end
      "
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="
          group inline-flex min-h-12

          items-center justify-center
          gap-4 whitespace-nowrap

          rounded-full bg-[#B2E2EB]

          px-5 py-3
          sm:px-6

          text-[13px] font-semibold
          text-[#101619]

          transition-colors duration-200
          hover:bg-[#D0EFF4]

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#B2E2EB]
        "
      >
        Start Your Project

        <FiArrowUpRight
          size={18}
          aria-hidden="true"
          className="
            transition-transform duration-200

            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5

            motion-reduce:transition-none
            motion-reduce:translate-0
          "
        />
      </a>
    </motion.div>
  );
}

/* ========================================
   Main Hero
======================================== */

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative isolate w-full
        overflow-hidden

        bg-[#101619] text-white
        font-['Manrope_Variable',sans-serif]
      "
    >
      <HeroBackground />

      {/* Viewport-constrained hero container */}

      <div
        className="
          relative mx-auto
          flex w-full max-w-[1800px]
          flex-col

          min-h-[calc(100svh-69px)]

          px-5 pb-6 pt-5
          sm:px-8

          lg:min-h-[calc(100svh-77px)]
          lg:px-12 lg:pb-8 lg:pt-7

          xl:px-16

          [@media(min-width:1024px)_and_(min-height:650px)]:h-[calc(100svh-77px)]
          [@media(min-width:1024px)_and_(min-height:650px)]:min-h-0
        "
      >
        {/* Small top information */}

        <HeroInformation
          reducedMotion={reducedMotion}
        />

        {/* Oversized AETOSMIC typography */}

        <div
          className="
            relative shrink-0

            mt-5 sm:mt-7
            lg:mt-[clamp(16px,4svh,36px)]
          "
        >
          <BrandTypography
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Main visual composition */}

        <div
          className="
            relative flex min-h-0
            flex-1 flex-col

            lg:grid
            lg:grid-cols-[28%_44%_28%]
            lg:items-center

            [@media(min-width:1024px)_and_(max-height:649px)]:min-h-[300px]
          "
        >
          {/* Cybernetic eye */}

          <div
            className="
              relative z-20 mx-auto

              -mt-1 w-full
              max-w-[680px]

              sm:-mt-3

              lg:absolute
              lg:inset-y-0
              lg:left-1/2

              lg:mt-0
              lg:w-[55%]
              lg:max-w-[850px]

              lg:-translate-x-1/2
              lg:-translate-y-[4%]
            "
          >
            <CyberneticEye
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Left introduction */}

          <div
            className="
              relative z-30

              mt-4 sm:mt-5

              lg:col-start-1
              lg:row-start-1

              lg:mt-0
              lg:self-center
              lg:pr-3
            "
          >
            <HeroIntroduction
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Right project button */}

          <div
            className="
              relative z-30

              mt-5

              lg:col-start-3
              lg:row-start-1

              lg:mt-0
              lg:self-end
              lg:pb-[clamp(12px,5svh,48px)]
            "
          >
            <ProjectButton
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
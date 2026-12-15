import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiCode,
  FiCpu,
  FiShield,
  FiCompass,
} from "react-icons/fi";

import "@fontsource-variable/manrope";

/* ========================================
   Configuration
======================================== */

const EASE = [0.22, 1, 0.36, 1];

const PURPOSES = [
  {
    title: "Software Solutions",
    description:
      "We engineer reliable and scalable software solutions that simplify business operations and solve real-world challenges.",
    icon: FiCode,
    path: "/solutions/custom-software",
  },
  {
    title: "Artificial Intelligence",
    description:
      "We develop intelligent applications, AI-powered products and automation systems that transform how businesses operate.",
    icon: FiCpu,
    path: "/solutions/ai",
  },
  {
    title: "Technology Research",
    description:
      "We research emerging technologies, experiment with new ideas and explore the next generation of computing.",
    icon: FiCompass,
    path: "/research",
  },
  {
    title: "Exploring Cyberspace",
    description:
      "We explore the digital landscape through cybersecurity research, security engineering and ethical security assessments.",
    icon: FiShield,
    path: "/solutions/cybersecurity",
  },
];

/* ========================================
   Lightweight Animation
======================================== */

function reveal(reducedMotion, delay = 0, inView = false) {
  const visible = {
    opacity: 1,
    y: 0,
  };

  return {
    initial: reducedMotion
      ? false
      : {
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
      duration: reducedMotion ? 0 : 0.55,
      delay: reducedMotion ? 0 : delay,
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
          text-[10px] font-medium
          uppercase tracking-[0.16em]
          text-[#A9DCE6]

          sm:text-[11px]
        "
      >
        {children}
      </span>
    </div>
  );
}

/* ========================================
   About Hero
======================================== */

function AboutHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="about-heading"
      className="
        py-12
        sm:py-16
        lg:py-20
        xl:py-24
      "
    >
      {/* Section Label */}

      <motion.div
        {...reveal(reducedMotion)}
        className="mb-6 sm:mb-8"
      >
        <SectionLabel>About us</SectionLabel>
      </motion.div>

      {/* Main Composition */}

      <div
        className="
          grid grid-cols-1 items-center
          gap-7

          sm:gap-9

          lg:grid-cols-[1.15fr_1fr]
          lg:gap-12

          xl:gap-20
        "
      >
        {/* Left Heading */}

        <motion.div
          {...reveal(reducedMotion, 0.05)}
          className="min-w-0"
        >
          <h1
            id="about-heading"
            className="
              max-w-[780px]

              text-[clamp(34px,4.5vw,72px)]
              font-normal

              leading-[1.12]
              tracking-[-0.05em]

              text-[#F2F5F6]
              text-balance
            "
          >
            <span className="block">
              We build technology.
            </span>{" "}

            <span
              className="
                mt-2 block
                text-[#B2E2EB]
              "
            >
              We explore what comes next.
            </span>
          </h1>

          {/* Minimal Accent Line */}

          <span
            aria-hidden="true"
            className="
              mt-6 block h-[2px] w-12
              bg-[#A9DCE6]

              sm:mt-8
            "
          />
        </motion.div>

        {/* Right Company Information */}

        <motion.div
          {...reveal(reducedMotion, 0.12)}
          className="
            min-w-0 max-w-[650px]
            space-y-5

            text-[15px] font-normal
            leading-[1.85]
            tracking-[-0.01em]

            text-[#A1ADB3]

            sm:text-[16px]
            xl:text-[18px]
          "
        >
          <p>
            <strong
              className="
                font-semibold
                text-[#E3E8EB]
              "
            >
              AETOSMIC
            </strong>{" "}
            is an independent information technology
            company delivering software solutions,
            artificial intelligence and digital products
            while exploring the next generation of
            technology.
          </p>

          <p>
            We operate as both a technology solutions
            provider and a product development company,
            engineering solutions for businesses while
            building our own digital products.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================
   Individual Purpose
======================================== */

function PurposeItem({ item }) {
  const Icon = item.icon;

  return (
    <li className="min-w-0">
      <Link
        to={item.path}
        className="
          group relative block h-full
          min-w-0

          border-t border-[#29363C]
          pt-6 pb-5

          transition-colors duration-200

          hover:border-[#A9DCE6]

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#B2E2EB]

          sm:pt-7
        "
      >
        {/* Icon */}

        <Icon
          size={42}
          strokeWidth={1.25}
          aria-hidden="true"
          className="
            mb-5

            text-[#82969F]

            transition-[color,translate]
            duration-300 ease-out

            group-hover:text-[#B2E2EB]

            motion-safe:group-hover:-translate-y-1
            motion-reduce:transition-none

            sm:mb-6
          "
        />

        {/* Purpose Title */}

        <div className="flex items-start gap-3">
          <h3
            className="
              min-w-0 flex-1

              text-[19px] font-semibold
              leading-[1.35]
              tracking-[-0.035em]

              text-[#E3E8EB]

              transition-colors duration-200
              group-hover:text-[#B2E2EB]

              xl:text-[21px]
            "
          >
            {item.title}
          </h3>

          <FiArrowUpRight
            size={18}
            aria-hidden="true"
            className="
              mt-1 shrink-0

              text-[#82969F]

              transition-[color,translate]
              duration-200

              group-hover:text-[#B2E2EB]

              motion-safe:group-hover:-translate-y-0.5
              motion-safe:group-hover:translate-x-0.5

              motion-reduce:transition-none
            "
          />
        </div>

        {/* Purpose Description */}

        <p
          className="
            mt-3

            text-[14px] font-normal
            leading-[1.8]
            tracking-[-0.01em]

            text-[#A1ADB3]

            xl:text-[15px]
          "
        >
          {item.description}
        </p>
      </Link>
    </li>
  );
}

/* ========================================
   Our Purpose
======================================== */

function OurPurpose({ reducedMotion }) {
  return (
    <section
      aria-labelledby="purpose-heading"
      className="
        border-t border-[#29363C]

        py-10

        sm:py-14
        lg:py-16
        xl:py-20
      "
    >
      {/* Purpose Introduction */}

      <motion.div
        {...reveal(reducedMotion, 0, true)}
        className="max-w-[900px]"
      >
        <SectionLabel>What drives us</SectionLabel>

        <h2
          id="purpose-heading"
          className="
            mt-5

            text-[clamp(30px,3.8vw,56px)]
            font-normal
            leading-[1.15]
            tracking-[-0.045em]

            text-[#F2F5F6]
          "
        >
          Our purpose.
        </h2>

        <p
          className="
            mt-4 max-w-[800px]

            text-[15px] font-normal
            leading-[1.8]
            tracking-[-0.01em]

            text-[#A1ADB3]

            sm:text-[16px]
            xl:text-[17px]
          "
        >
          To solve meaningful problems through technology,
          create intelligent products, explore cyberspace
          and continuously research what comes next.
        </p>
      </motion.div>

      {/* Responsive Purpose Grid */}

      <motion.ul
        {...reveal(reducedMotion, 0.08, true)}
        className="
          mt-9 grid grid-cols-1

          gap-x-6 gap-y-6

          sm:mt-12
          sm:grid-cols-2
          sm:gap-x-8 sm:gap-y-8

          lg:grid-cols-4
          lg:gap-x-7

          xl:gap-x-10
        "
      >
        {PURPOSES.map((item) => (
          <PurposeItem
            key={item.path}
            item={item}
          />
        ))}
      </motion.ul>
    </section>
  );
}

/* ========================================
   Main About Us Page
======================================== */

export default function AboutUs() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="
        relative w-full

        bg-[#101619]
        text-[#F2F5F6]

        font-['Manrope_Variable',sans-serif]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1800px]

          px-5
          sm:px-8
          lg:px-12
          xl:px-16
        "
      >
        <AboutHero
          reducedMotion={reducedMotion}
        />

        <OurPurpose
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
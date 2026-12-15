import { Link } from "react-router-dom";

import {
  FiArrowUpRight,
  FiArrowUp,
} from "react-icons/fi";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import "@fontsource-variable/manrope";

import { navigation } from "../Navbar/navbarData";

/* ========================================
   Configuration
======================================== */

const CURRENT_YEAR = new Date().getFullYear();

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a project."
  );

const LEGAL_LINKS = [
  {
    title: "Privacy Policy",
    path: "/privacy",
  },
  {
    title: "Terms of Service",
    path: "/terms",
  },
  {
    title: "Cookie Policy",
    path: "/cookies",
  },
];

/* ========================================
   Lightweight Reveal Animation
======================================== */

function reveal(reducedMotion, delay = 0) {
  return {
    initial: reducedMotion
      ? false
      : {
          opacity: 0,
          y: 14,
        },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.55,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Footer Call To Action
======================================== */

function FooterCTA({ reducedMotion }) {
  return (
    <motion.div
      {...reveal(reducedMotion)}
      className="
        flex flex-col items-start
        justify-between gap-6

        pb-9 sm:flex-row
        sm:items-center sm:pb-10

        lg:pb-12
      "
    >
      <div>
        {/* Section Label */}

        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-6 bg-[#A9DCE6]" />

          <span
            className="
              text-[10px] font-medium
              uppercase tracking-[0.16em]
              text-[#A9DCE6]
            "
          >
            Build with us
          </span>
        </div>

        {/* Main Heading */}

        <h2
          className="
            text-[clamp(28px,3.8vw,52px)]
            font-normal leading-[1.12]
            tracking-[-0.045em]

            text-[#F2F5F6]
            text-balance
          "
        >
          Have something in mind?
        </h2>

        <p
          className="
            mt-3 text-[14px]
            leading-relaxed text-[#A1ADB3]

            sm:text-[16px]
          "
        >
          Let's build what comes next.
        </p>
      </div>

      {/* WhatsApp Button */}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to Aetosmic on WhatsApp"
        className="
          group inline-flex min-h-12
          shrink-0 items-center justify-between
          gap-6 rounded-full

          bg-[#B2E2EB]
          py-1.5 pl-6 pr-1.5

          text-[#101619]

          transition-colors duration-200
          hover:bg-[#D0EFF4]

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#B2E2EB]
        "
      >
        {/* Animated Button Text */}

        <span
          className="
            relative h-5 overflow-hidden
            whitespace-nowrap
            text-[14px] font-semibold
          "
        >
          <span
            className="
              block h-5 leading-5

              transition-[translate]
              duration-300

              motion-safe:group-hover:-translate-y-full
              motion-reduce:transition-none
            "
          >
            Let's talk
          </span>

          <span
            aria-hidden="true"
            className="
              absolute left-0 top-full
              h-5 leading-5

              transition-[translate]
              duration-300

              motion-safe:group-hover:-translate-y-full
              motion-reduce:hidden
            "
          >
            Let's talk
          </span>
        </span>

        {/* Button Arrow */}

        <span
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center

            rounded-full
            bg-[#101619] text-[#B2E2EB]
          "
        >
          <FiArrowUpRight
            size={19}
            aria-hidden="true"
            className="
              transition-[translate]
              duration-200

              motion-safe:group-hover:-translate-y-0.5
              motion-safe:group-hover:translate-x-0.5

              motion-reduce:transition-none
            "
          />
        </span>
      </a>
    </motion.div>
  );
}

/* ========================================
   Footer Navigation Group
======================================== */

function FooterLinkGroup({ group }) {
  return (
    <div className="min-w-0">
      <h3
        className="
          mb-4 text-[14px]
          font-semibold
          tracking-[-0.015em]

          text-[#E3E8EB]
          sm:mb-5
        "
      >
        {group.title}
      </h3>

      <ul className="space-y-3">
        {group.links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className="
                group inline-flex
                max-w-full items-center gap-1.5

                text-[13px] font-normal
                leading-relaxed text-[#A1ADB3]

                transition-colors duration-200

                hover:text-[#B2E2EB]
                focus-visible:text-[#B2E2EB]

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#B2E2EB]

                sm:text-[14px]
              "
            >
              <span className="min-w-0">
                {link.title}
              </span>

              {/* Subtle Hover Arrow */}

              <FiArrowUpRight
                size={12}
                aria-hidden="true"
                className="
                  shrink-0
                  text-[#A9DCE6]

                  opacity-0 translate-y-0.5

                  transition-[opacity,translate]
                  duration-200

                  group-hover:opacity-100
                  group-focus-visible:opacity-100

                  motion-safe:group-hover:translate-y-0

                  motion-reduce:transition-none
                  motion-reduce:translate-y-0
                "
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ========================================
   Company Identity
======================================== */

function CompanyIdentity() {
  return (
    <div className="max-w-[340px]">
      <Link
        to="/"
        aria-label="Aetosmic home"
        className="
          inline-block

          text-[28px] font-extrabold
          leading-none tracking-[-0.045em]

          text-[#E3E8EB]

          transition-colors duration-200
          hover:text-[#B2E2EB]

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#B2E2EB]

          sm:text-[30px]
        "
      >
        AETOSMIC
      </Link>

      <p
        className="
          mt-4 text-[13px]
          font-normal leading-[1.8]
          text-[#A1ADB3]

          sm:text-[14px]
        "
      >
        An independent technology company building
        custom software, intelligent systems,
        secure digital infrastructure and
        next-generation technology.
      </p>

      {/* Company Location */}

      <div
        className="
          mt-5 flex items-center gap-2

          text-[12px]
          leading-relaxed text-[#A1ADB3]
        "
      >
        <span
          aria-hidden="true"
          className="
            h-1.5 w-1.5 shrink-0
            rounded-full bg-[#A9DCE6]
          "
        />

        Based in India. Working globally.
      </div>
    </div>
  );
}

/* ========================================
   Footer Navigation
======================================== */

function FooterNavigation({ reducedMotion }) {
  return (
    <motion.div
      {...reveal(reducedMotion, 0.05)}
      className="
        grid grid-cols-1 gap-9

        border-t border-[#29363C]
        pt-9

        sm:pt-10

        lg:grid-cols-[1fr_2.4fr]
        lg:gap-12
        lg:pt-12

        xl:gap-16
      "
    >
      {/* Company Information */}

      <CompanyIdentity />

      {/* Navigation Columns */}

      <nav
        aria-label="Footer navigation"
        className="
          grid grid-cols-2

          gap-x-5 gap-y-8

          sm:grid-cols-4
          sm:gap-x-6

          lg:gap-x-5
          xl:gap-x-8
        "
      >
        {navigation.map((group) => (
          <FooterLinkGroup
            key={group.id}
            group={group}
          />
        ))}
      </nav>
    </motion.div>
  );
}

/* ========================================
   Oversized AETOSMIC Wordmark
======================================== */

function FooterWordmark({ reducedMotion }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: 12,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.65,
        ease: EASE,
      }}
      className="
        pointer-events-none
        mt-10 select-none

        sm:mt-12
        lg:mt-14
      "
    >
      <svg
        viewBox="0 0 1000 145"
        className="block h-auto w-full"
        aria-hidden="true"
      >
        <text
          x="500"
          y="125"
          textAnchor="middle"
          textLength="985"
          lengthAdjust="spacingAndGlyphs"
          className="
            fill-[#243138]

            text-[145px]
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
   Back To Top
======================================== */

function BackToTop() {
  function handleClick() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="
        group flex h-11 w-11 shrink-0
        cursor-pointer items-center
        justify-center

        rounded-full
        border border-[#35474E]

        bg-[#182126]
        text-[#A9DCE6]

        transition-colors duration-200

        hover:border-[#B2E2EB]
        hover:bg-[#B2E2EB]
        hover:text-[#101619]

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#B2E2EB]
      "
    >
      <FiArrowUp
        size={18}
        aria-hidden="true"
        className="
          transition-[translate]
          duration-200

          motion-safe:group-hover:-translate-y-0.5

          motion-reduce:transition-none
        "
      />
    </button>
  );
}

/* ========================================
   Copyright and Legal Links
======================================== */

function FooterBottom() {
  return (
    <div
      className="
        flex flex-col gap-5

        border-t border-[#29363C]
        py-5

        md:flex-row md:flex-wrap
        md:items-center md:justify-between
      "
    >
      {/* Copyright */}

      <p
        className="
          text-[12px]
          leading-relaxed
          text-[#A1ADB3]
        "
      >
        © {CURRENT_YEAR} Aetosmic. All rights reserved.
      </p>

      <div
        className="
          flex flex-wrap items-center
          justify-between

          gap-x-5 gap-y-3
          md:justify-end
          md:gap-x-6
        "
      >
        {/* Legal Navigation */}

        <nav
          aria-label="Legal navigation"
          className="
            flex flex-wrap items-center

            gap-x-4 gap-y-3
            sm:gap-x-5
          "
        >
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="
                text-[12px]
                leading-relaxed
                text-[#A1ADB3]

                transition-colors duration-200

                hover:text-[#B2E2EB]
                focus-visible:text-[#B2E2EB]

                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#B2E2EB]
              "
            >
              {link.title}
            </Link>
          ))}
        </nav>

        <BackToTop />
      </div>
    </div>
  );
}

/* ========================================
   Main Footer
======================================== */

export default function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer
      className="
        relative isolate w-full

        border-t border-[#29363C]

        bg-[#101619]
        text-[#F2F5F6]

        font-['Manrope_Variable',sans-serif]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1800px]

          px-5 pt-12

          sm:px-8 sm:pt-14

          lg:px-12 lg:pt-16

          xl:px-16
        "
      >
        <FooterCTA
          reducedMotion={reducedMotion}
        />

        <FooterNavigation
          reducedMotion={reducedMotion}
        />

        <FooterWordmark
          reducedMotion={reducedMotion}
        />

        <FooterBottom />
      </div>
    </footer>
  );
}
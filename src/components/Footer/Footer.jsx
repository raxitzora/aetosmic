import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowUp } from "lucide-react";

import { navigation } from "../Navbar/navbarData";

const CURRENT_YEAR = new Date().getFullYear();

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
   Footer Call To Action
======================================== */

function FooterCTA() {
  return (
    <div
      className="
        flex flex-col items-start
        justify-between gap-6
        pb-10
        sm:flex-row sm:items-center
        lg:pb-12
      "
    >
      <div>
        <h2
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(28px,4vw,54px)]
            font-medium leading-[1.1]
            tracking-[-0.045em]
            text-[#F5F5F5]
          "
        >
          Have something in mind?
        </h2>

        <p
          className="
            mt-3 text-[15px]
            text-[#929292]
            sm:text-[17px]
          "
        >
          Let's build what comes next.
        </p>
      </div>

      {/* WhatsApp Contact */}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to Aetosmic on WhatsApp"
        className="
          group inline-flex shrink-0
          items-center gap-6
          rounded-full bg-[#F5F5F5]
          py-1.5 pl-6 pr-1.5
          text-[#090909]

          transition-colors duration-300
          hover:bg-[#D4D4D4]

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-white
        "
      >
        {/* Waterfall text */}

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
              transition-transform duration-500
              ease-[cubic-bezier(0.76,0,0.24,1)]
              group-hover:-translate-y-full
              motion-reduce:transform-none
            "
          >
            Let's talk
          </span>

          <span
            aria-hidden="true"
            className="
              absolute left-0 top-full
              h-5 leading-5
              transition-transform duration-500
              ease-[cubic-bezier(0.76,0,0.24,1)]
              group-hover:-translate-y-full
              motion-reduce:hidden
            "
          >
            Let's talk
          </span>
        </span>

        {/* Arrow */}

        <span
          className="
            relative flex h-10 w-10
            items-center justify-center
            overflow-hidden rounded-full
            bg-[#090909] text-white
          "
        >
          <ArrowUpRight
            size={19}
            strokeWidth={1.6}
            aria-hidden="true"
            className="
              transition-transform duration-500
              group-hover:translate-x-8
              group-hover:-translate-y-8
              motion-reduce:transform-none
            "
          />

          <ArrowUpRight
            size={19}
            strokeWidth={1.6}
            aria-hidden="true"
            className="
              absolute -translate-x-8 translate-y-8
              transition-transform duration-500
              group-hover:translate-x-0
              group-hover:translate-y-0
              motion-reduce:hidden
            "
          />
        </span>
      </a>
    </div>
  );
}

/* ========================================
   Reusable Navigation Group
======================================== */

function FooterLinkGroup({ group }) {
  return (
    <div>
      <h3
        className="
          mb-4 text-[14px]
          font-semibold text-[#EEEEEE]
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
                inline-block
                text-[13px] leading-relaxed
                text-[#929292]

                transition-colors duration-200
                hover:text-white
                focus-visible:text-white
                focus-visible:outline-2
                focus-visible:outline-offset-4

                sm:text-[14px]
              "
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ========================================
   Footer Navigation
======================================== */

function FooterNavigation() {
  return (
    <div
      className="
        grid grid-cols-1 gap-10
        border-t border-[#242424]
        pt-10

        lg:grid-cols-[1fr_2fr]
        lg:gap-16 lg:pt-12
      "
    >
      {/* Company Identity */}

      <div className="max-w-[300px]">
        <Link
          to="/"
          aria-label="Aetosmic home"
          className="
            inline-block
            font-['Space_Grotesk',sans-serif]
            text-[30px] font-bold
            leading-none tracking-[-0.055em]
            text-[#F5F5F5]
          "
        >
          AETOSMIC
        </Link>

        <p
          className="
            mt-4 text-[14px]
            leading-[1.8] text-[#929292]
          "
        >
          An independent technology company building
          custom software, intelligent systems,
          secure digital infrastructure and
          next-generation technology.
        </p>

        <div
          className="
            mt-5 flex items-center gap-2
            text-[12px] text-[#858585]
          "
        >
          <span
            aria-hidden="true"
            className="
              h-1.5 w-1.5 rounded-full
              bg-[#A3A3A3]
            "
          />

          Based in India. Working globally.
        </div>
      </div>

      {/* Navigation Links */}

      <nav
        aria-label="Footer navigation"
        className="
          grid grid-cols-2
          gap-x-6 gap-y-9
          sm:grid-cols-4
          lg:gap-x-8
        "
      >
        {navigation.map((group) => (
          <FooterLinkGroup
            key={group.id}
            group={group}
          />
        ))}
      </nav>
    </div>
  );
}

/* ========================================
   Oversized Brand Wordmark
======================================== */

function FooterWordmark() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        mt-10 select-none
        sm:mt-12 lg:mt-16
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
          textLength="990"
          lengthAdjust="spacingAndGlyphs"
          className="
            fill-[#222222]
            font-['Space_Grotesk',sans-serif]
            text-[145px] font-bold
          "
        >
          AETOSMIC
        </text>
      </svg>
    </div>
  );
}

/* ========================================
   Back To Top
======================================== */

function BackToTop() {
  const handleClick = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className="
        group flex h-10 w-10 shrink-0
        cursor-pointer items-center
        justify-center overflow-hidden
        rounded-full

        bg-[#171717] text-[#B5B5B5]

        transition-colors duration-300
        hover:bg-[#F5F5F5]
        hover:text-[#090909]

        focus-visible:outline-2
        focus-visible:outline-offset-4
      "
    >
      <ArrowUp
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
        className="
          transition-transform duration-300
          group-hover:-translate-y-0.5
          motion-reduce:transform-none
        "
      />
    </button>
  );
}

/* ========================================
   Legal and Copyright
======================================== */

function FooterBottom() {
  return (
    <div
      className="
        flex flex-col gap-5
        border-t border-[#242424]
        py-5

        sm:flex-row sm:flex-wrap
        sm:items-center
        sm:justify-between
      "
    >
      <p
        className="
          text-[12px] text-[#858585]
        "
      >
        © {CURRENT_YEAR} Aetosmic.
        All rights reserved.
      </p>

      <div
        className="
          flex flex-wrap items-center
          gap-x-5 gap-y-3
          sm:gap-x-6
        "
      >
        <nav
          aria-label="Legal navigation"
          className="
            flex flex-wrap items-center
            gap-x-4 gap-y-3
            sm:gap-x-6
          "
        >
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="
                text-[12px] text-[#929292]
                transition-colors duration-200
                hover:text-white
                focus-visible:text-white
                focus-visible:outline-2
                focus-visible:outline-offset-4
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
   Main Footer Component
======================================== */

export default function Footer() {
  return (
    <footer
      className="
        relative w-full
        bg-[#090909] text-[#F5F5F5]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 pt-12
          sm:px-8 sm:pt-16
          lg:px-16 lg:pt-20
        "
      >
        <FooterCTA />

        <FooterNavigation />

        <FooterWordmark />

        <FooterBottom />
      </div>
    </footer>
  );
}
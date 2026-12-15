import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight,
  FiGlobe,
  FiCode,
  FiCompass,
} from "react-icons/fi";

import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi2";

import "@fontsource-variable/manrope";

/* ========================================
   Configuration
======================================== */

const EASE = [0.22, 1, 0.36, 1];

const FOUNDER_IMAGE =
  `${import.meta.env.BASE_URL}images/Founder.png`;

const LEADER = {
  name: "Raxit Zora",
  designation: "Founder",
  profession: "Software Engineer · AI Engineer",

  description: [
    "Raxit Zora is the founder of AETOSMIC, an independent technology company focused on software engineering, artificial intelligence, cybersecurity and emerging technologies.",

    "His focus is on developing intelligent products, engineering practical software solutions and exploring the possibilities of next-generation technology through research and experimentation.",
  ],

  socialLinks: [
    {
      title: "LinkedIn",
      icon: FaLinkedinIn,
      url: "https://www.linkedin.com/in/raxitzora/",
    },
    {
      title: "Website",
      icon: FiGlobe,
      url: "https://raxitzora.in",
    },
  ],
};

const PRINCIPLES = [
  {
    title: "Engineering",
    icon: FiCode,
    description:
      "Building reliable, purposeful technology through thoughtful design and engineering.",
  },
  {
    title: "Innovation",
    icon: HiOutlineLightBulb,
    description:
      "Exploring new ideas and challenging conventional approaches to solving problems.",
  },
  {
    title: "Exploration",
    icon: FiCompass,
    description:
      "Continuously learning, researching and investigating the future of technology.",
  },
];

/* ========================================
   Lightweight Reveal Animation
======================================== */

function reveal(
  reducedMotion,
  delay = 0,
  inView = false
) {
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
      duration: 0.55,
      delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Reusable Section Label
======================================== */

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="
          h-px w-6 shrink-0
          bg-[#A9DCE6]
        "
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
   Leadership Introduction
======================================== */

function LeadershipHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="
        py-12

        sm:py-16
        lg:py-20
        xl:py-24
      "
    >
      <motion.div
        {...reveal(reducedMotion)}
        className="mb-6 sm:mb-8"
      >
        <SectionLabel>
          Leadership
        </SectionLabel>
      </motion.div>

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
        {/* Main Heading */}

        <motion.div
          {...reveal(reducedMotion, 0.05)}
          className="min-w-0"
        >
          <h1
            id="leadership-heading"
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
              Driven by curiosity.
            </span>{" "}

            <span
              className="
                mt-2 block
                text-[#B2E2EB]
              "
            >
              Built with purpose.
            </span>
          </h1>

          <span
            aria-hidden="true"
            className="
              mt-6 block
              h-[2px] w-12

              bg-[#A9DCE6]

              sm:mt-8
            "
          />
        </motion.div>

        {/* Leadership Introduction */}

        <motion.div
          {...reveal(reducedMotion, 0.12)}
          className="
            min-w-0 max-w-[650px]
            space-y-4

            text-[15px] font-normal
            leading-[1.85]
            tracking-[-0.01em]

            text-[#A1ADB3]

            sm:text-[16px]
            xl:text-[18px]
          "
        >
          <p>
            Our leadership is guided by engineering,
            innovation and a commitment to exploring
            the next generation of technology.
          </p>

          <p>
            We believe in building meaningful products,
            solving practical challenges and continuously
            exploring what comes next.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================
   Founder Portrait
======================================== */

function FounderPortrait() {
  return (
    <figure
      className="
        group relative
        mx-auto w-full max-w-[420px]

        overflow-hidden
        rounded-sm

        bg-[#182126]

        md:mx-0
      "
    >
      {/* Founder Image */}

      <div
        className="
          relative aspect-[4/5]
          overflow-hidden
        "
      >
        <img
          src={FOUNDER_IMAGE}
          alt="Raxit Zora, Founder of Aetosmic"
          loading="lazy"
          decoding="async"
          className="
            block h-full w-full

            object-cover object-center
            grayscale

            transition-[scale,filter]
            duration-500 ease-out

            group-hover:grayscale-0
            motion-safe:group-hover:scale-[1.025]

            motion-reduce:transition-none
          "
        />

        {/* Minimal Corner Accents */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            left-3 top-3

            h-5 w-5

            border-l border-t
            border-[#B2E2EB]/70
          "
        />

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            bottom-3 right-3

            h-5 w-5

            border-b border-r
            border-[#B2E2EB]/70
          "
        />
      </div>

      {/* Portrait Caption */}

      <figcaption
        className="
          flex items-center
          justify-between gap-3

          border-t border-[#29363C]
          bg-[#141B1F]

          px-4 py-3
        "
      >
        <span
          className="
            text-[11px] font-medium
            uppercase tracking-[0.12em]

            text-[#A1ADB3]
          "
        >
          Founder / AETOSMIC
        </span>

        <span
          aria-hidden="true"
          className="
            h-1.5 w-1.5 shrink-0
            rounded-full bg-[#A9DCE6]
          "
        />
      </figcaption>
    </figure>
  );
}

/* ========================================
   Social Links
======================================== */

function SocialLinks() {
  return (
    <div
      className="
        flex flex-wrap items-center
        gap-3 sm:gap-4
      "
    >
      {LEADER.socialLinks.map(
        ({ title, url, icon: Icon }) => (
          <a
            key={title}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex min-h-11

              items-center justify-center
              gap-2.5 rounded-full

              border border-[#35474E]

              px-4 py-2.5

              text-[13px] font-medium
              text-[#E3E8EB]

              transition-colors duration-200

              hover:border-[#A9DCE6]
              hover:bg-[#20292E]
              hover:text-[#B2E2EB]

              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#B2E2EB]
            "
          >
            <Icon
              size={16}
              aria-hidden="true"
            />

            {title}

            <FiArrowUpRight
              size={14}
              aria-hidden="true"
              className="
                text-[#82969F]

                transition-[color,translate]
                duration-200

                group-hover:text-[#B2E2EB]

                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5

                motion-reduce:transition-none
              "
            />
          </a>
        )
      )}
    </div>
  );
}

/* ========================================
   Founder Profile
======================================== */

function FounderProfile({ reducedMotion }) {
  return (
    <section
      aria-labelledby="founder-heading"
      className="
        border-t border-[#29363C]

        py-10

        sm:py-14
        lg:py-16
        xl:py-20
      "
    >
      <motion.div
        {...reveal(reducedMotion, 0, true)}
        className="
          grid grid-cols-1
          items-center gap-8

          md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)]
          md:gap-10

          lg:gap-16
          xl:gap-24
        "
      >
        {/* Founder Portrait */}

        <FounderPortrait />

        {/* Founder Information */}

        <div className="min-w-0 max-w-[750px]">
          <SectionLabel>
            {LEADER.designation}
          </SectionLabel>

          {/* Founder Name */}

          <h2
            id="founder-heading"
            className="
              mt-5

              text-[clamp(36px,5vw,76px)]
              font-normal

              leading-[1.1]
              tracking-[-0.05em]

              text-[#F2F5F6]
            "
          >
            {LEADER.name}
          </h2>

          {/* Profession */}

          <p
            className="
              mt-3

              text-[14px] font-medium
              leading-relaxed
              tracking-[-0.01em]

              text-[#B2E2EB]

              sm:text-[16px]
            "
          >
            {LEADER.profession}
          </p>

          {/* Biography */}

          <div
            className="
              mt-6 space-y-4

              text-[15px] font-normal
              leading-[1.85]
              tracking-[-0.01em]

              text-[#A1ADB3]

              sm:text-[16px]
              xl:text-[17px]
            "
          >
            {LEADER.description.map(
              (paragraph) => (
                <p key={paragraph}>
                  {paragraph}
                </p>
              )
            )}
          </div>

          {/* Social Profiles */}

          <div className="mt-7 sm:mt-8">
            <SocialLinks />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ========================================
   Leadership Principle
======================================== */

function PrincipleItem({ item }) {
  const Icon = item.icon;

  return (
    <li
      className="
        group min-w-0

        border-t border-[#29363C]
        pt-6 pb-4

        transition-colors duration-200
        hover:border-[#A9DCE6]
      "
    >
      <Icon
        size={42}
        aria-hidden="true"
        className="
          mb-5

          text-[#82969F]

          transition-[color,translate]
          duration-300 ease-out

          group-hover:text-[#B2E2EB]

          motion-safe:group-hover:-translate-y-1

          motion-reduce:transition-none
        "
      />

      <h3
        className="
          text-[20px] font-semibold
          leading-[1.35]
          tracking-[-0.035em]

          text-[#E3E8EB]

          transition-colors duration-200
          group-hover:text-[#B2E2EB]

          sm:text-[22px]
        "
      >
        {item.title}
      </h3>

      <p
        className="
          mt-3 max-w-[400px]

          text-[14px] font-normal
          leading-[1.8]
          tracking-[-0.01em]

          text-[#A1ADB3]

          lg:text-[15px]
        "
      >
        {item.description}
      </p>
    </li>
  );
}

/* ========================================
   Leadership Philosophy
======================================== */

function LeadershipPhilosophy({ reducedMotion }) {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="
        border-t border-[#29363C]

        py-10

        sm:py-14
        lg:py-16
        xl:py-20
      "
    >
      {/* Philosophy Heading */}

      <motion.div
        {...reveal(reducedMotion, 0, true)}
        className="max-w-[1100px]"
      >
        <SectionLabel>
          Leadership Philosophy
        </SectionLabel>

        <h2
          id="philosophy-heading"
          className="
            mt-5

            text-[clamp(30px,3.8vw,56px)]
            font-normal

            leading-[1.15]
            tracking-[-0.045em]

            text-[#F2F5F6]
            text-balance
          "
        >
          Engineering today.{" "}

          <span className="text-[#B2E2EB]">
            Exploring tomorrow.
          </span>
        </h2>
      </motion.div>

      {/* Philosophy Principles */}

      <motion.ul
        {...reveal(reducedMotion, 0.08, true)}
        className="
          mt-9 grid grid-cols-1

          gap-x-6 gap-y-6

          sm:mt-12
          md:grid-cols-3
          md:gap-8

          lg:gap-12
          xl:gap-16
        "
      >
        {PRINCIPLES.map((item) => (
          <PrincipleItem
            key={item.title}
            item={item}
          />
        ))}
      </motion.ul>
    </section>
  );
}

/* ========================================
   Main Leadership Page
======================================== */

export default function Leadership() {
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
        <LeadershipHero
          reducedMotion={reducedMotion}
        />

        <FounderProfile
          reducedMotion={reducedMotion}
        />

        <LeadershipPhilosophy
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
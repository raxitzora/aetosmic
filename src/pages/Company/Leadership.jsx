import { motion, useReducedMotion } from "motion/react";

import {
  FiArrowUpRight as ArrowUpRight,
  FiGlobe as Globe,
  FiCode as CodeXml,
  FiCompass as Compass,
} from "react-icons/fi";

import {
  FaLinkedinIn as Linkedin,
} from "react-icons/fa";

import {
  HiOutlineLightBulb as Lightbulb,
} from "react-icons/hi2";


const EASE = [0.22, 1, 0.36, 1];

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
      icon: Linkedin,
      url: "https://www.linkedin.com/in/raxitzora/",
    },
    {
      title: "Website",
      icon: Globe,
      url: "https://raxitzora.in",
    },
  ],
};

const PRINCIPLES = [
  {
    title: "Engineering",
    icon: CodeXml,
    description:
      "Building reliable, purposeful technology through thoughtful design and engineering.",
  },
  {
    title: "Innovation",
    icon: Lightbulb,
    description:
      "Exploring new ideas and challenging conventional approaches to solving problems.",
  },
  {
    title: "Exploration",
    icon: Compass,
    description:
      "Continuously learning, researching and investigating the future of technology.",
  },
];

/* ========================================
   Reusable Animation Configuration
======================================== */

function getReveal(reducedMotion, delay = 0) {
  return {
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 24 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.7,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Leadership Introduction
======================================== */

function LeadershipHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      <motion.p
        {...getReveal(reducedMotion)}
        className="
          mb-6 text-[11px] font-medium
          uppercase tracking-[0.2em]
          text-neutral-400
        "
      >
        Leadership
      </motion.p>

      <div
        className="
          grid items-center gap-6
          lg:grid-cols-[1.2fr_1fr]
          lg:gap-16 xl:gap-24
        "
      >
        {/* Left heading */}

        <h1
          id="leadership-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(34px,4.5vw,72px)]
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
              Driven by curiosity.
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
              Built with purpose.
            </motion.span>
          </span>
        </h1>

        {/* Right description */}

        <motion.p
          {...getReveal(reducedMotion, 0.2)}
          className="
            max-w-[650px]
            text-[15px] leading-[1.8]
            text-neutral-400
            sm:text-[17px] lg:text-[19px]
          "
        >
          Our leadership is guided by engineering,
          innovation and a commitment to exploring
          the next generation of technology.

          We believe in building meaningful products,
          solving practical challenges and continuously
          exploring what comes next.
        </motion.p>
      </div>
    </section>
  );
}

/* ========================================
   Founder Image
======================================== */
function FounderPortrait({ reducedMotion }) {
  return (
    <motion.div
      {...getReveal(reducedMotion)}
      className="
        group relative aspect-[4/5]
        w-full max-w-[420px]
        overflow-hidden bg-[#151515]
      "
    >
      <img
        src="/images/Founder.png"
        alt="Raxit Zora, Founder of Aetosmic"
        loading="lazy"
        decoding="async"
        className="
          h-full w-full object-cover object-center
          grayscale
          transition-[transform,filter]
          duration-700 ease-out
          group-hover:scale-[1.025]
          group-hover:grayscale-0
          motion-reduce:transition-none
          motion-reduce:group-hover:scale-100
        "
      />
    </motion.div>
  );
}
/* ========================================
   Social Links
======================================== */

function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {LEADER.socialLinks.map(
        ({ title, url, icon: Icon }) => (
          <a
            key={title}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex items-center gap-2
              text-sm text-neutral-400
              transition-colors duration-200
              hover:text-white

              focus-visible:outline-2
              focus-visible:outline-offset-4
            "
          >
            <Icon
              size={17}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            {title}

            <ArrowUpRight
              size={14}
              strokeWidth={1.5}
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
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <div
        className="
          grid items-center gap-8
          md:grid-cols-[0.85fr_1.4fr]
          lg:gap-16 xl:gap-24
        "
      >
        <FounderPortrait
          reducedMotion={reducedMotion}
        />

        <motion.div
          {...getReveal(reducedMotion, 0.15)}
          className="max-w-[750px]"
        >
          {/* Designation */}

          <p
            className="
              mb-4 text-[11px] font-medium
              uppercase tracking-[0.2em]
              text-neutral-400
            "
          >
            {LEADER.designation}
          </p>

          {/* Founder name */}

          <h2
            id="founder-heading"
            className="
              font-['Space_Grotesk',sans-serif]
              text-[clamp(36px,5vw,76px)]
              font-medium leading-[1.08]
              tracking-[-0.055em]
              text-[#F5F5F5]
            "
          >
            {LEADER.name}
          </h2>

          <p
            className="
              mt-3 text-sm font-medium
              text-neutral-400 sm:text-base
            "
          >
            {LEADER.profession}
          </p>

          {/* Biography */}

          <div
            className="
              mt-6 space-y-4
              text-[15px] leading-[1.85]
              text-neutral-400
              sm:text-[17px]
            "
          >
            {LEADER.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7">
            <SocialLinks />
          </div>
        </motion.div>
      </div>
    </section>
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
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <p
          className="
            mb-4 text-[11px] font-medium
            uppercase tracking-[0.2em]
            text-neutral-400
          "
        >
          Leadership Philosophy
        </p>

        <h2
          id="philosophy-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(28px,4vw,58px)]
            font-medium leading-[1.12]
            tracking-[-0.045em]
          "
        >
          Engineering today.
          <span className="text-neutral-500">
            {" "}Exploring tomorrow.
          </span>
        </h2>
      </motion.div>

      <ul
        className="
          mt-8 grid grid-cols-1 gap-8
          sm:mt-10 sm:grid-cols-3
          lg:gap-16
        "
      >
        {PRINCIPLES.map(
          ({ title, description, icon: Icon }, index) => (
            <motion.li
              key={title}
              {...getReveal(
                reducedMotion,
                index * 0.1
              )}
              className="group"
            >
              <Icon
                size={40}
                strokeWidth={1.2}
                aria-hidden="true"
                className="
                  mb-4 text-neutral-400
                  transition-colors duration-200
                  group-hover:text-white
                "
              />

              <h3
                className="
                  font-['Space_Grotesk',sans-serif]
                  text-xl font-medium
                  tracking-tight sm:text-2xl
                "
              >
                {title}
              </h3>

              <p
                className="
                  mt-3 max-w-[400px]
                  text-sm leading-[1.8]
                  text-neutral-400
                  sm:text-[15px]
                "
              >
                {description}
              </p>
            </motion.li>
          )
        )}
      </ul>
    </section>
  );
}

/* ========================================
   Leadership Page
======================================== */

export default function Leadership() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full bg-[#090909] text-[#F5F5F5]">
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-8
          lg:px-16 xl:px-20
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
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  CodeXml,
  BrainCircuit,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

const PURPOSES = [
  {
    title: "Software Solutions",
    description:
      "We engineer reliable and scalable software solutions that simplify business operations and solve real-world challenges.",
    icon: CodeXml,
    path: "/solutions/custom-software",
  },
  {
    title: "Artificial Intelligence",
    description:
      "We develop intelligent applications, AI-powered products and automation systems that transform how businesses operate.",
    icon: BrainCircuit,
    path: "/solutions/ai",
  },
  {
    title: "Technology Research",
    description:
      "We research emerging technologies, experiment with new ideas and explore the next generation of computing.",
    icon: FlaskConical,
    path: "/research",
  },
  {
    title: "Exploring Cyberspace",
    description:
      "We explore the digital landscape through cybersecurity research, security engineering and ethical security assessments.",
    icon: ShieldCheck,
    path: "/solutions/cybersecurity",
  },
];

const REVEAL_VARIANTS = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASE,
    },
  },
};

const STAGGER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* ========================================
   Reusable Text Reveal
======================================== */

function RevealText({
  children,
  className = "",
  delay = 0,
  reducedMotion,
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        initial={
          reducedMotion
            ? false
            : { y: "105%", opacity: 0 }
        }
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.85,
          delay: reducedMotion ? 0 : delay,
          ease: EASE,
        }}
        className="block pb-1"
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ========================================
   About Hero
======================================== */

function AboutHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="about-heading"
      className="py-12 sm:py-16 lg:py-20"
    >
      {/* Section label */}

      <motion.p
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.5,
        }}
        className="
          mb-6 text-[11px] font-medium
          uppercase tracking-[0.2em]
          text-neutral-400
        "
      >
        About Us
      </motion.p>

      <div
        className="
          grid grid-cols-1 items-center
          gap-6
          lg:grid-cols-[1.2fr_1fr]
          lg:gap-16 xl:gap-24
        "
      >
        {/* Left — Animated heading */}

        <h1
          id="about-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(34px,4.5vw,72px)]
            font-medium leading-[1.08]
            tracking-[-0.055em]
            text-[#F5F5F5]
          "
        >
          <RevealText
            reducedMotion={reducedMotion}
            delay={0.1}
          >
            We build technology.
          </RevealText>

          <RevealText
            reducedMotion={reducedMotion}
            delay={0.22}
            className="mt-2 text-[#858585]"
          >
            We explore what comes next.
          </RevealText>
        </h1>

        {/* Right — Company information */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : {
                  opacity: 0,
                  y: 24,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.8,
            delay: reducedMotion ? 0 : 0.3,
            ease: EASE,
          }}
          className="
            max-w-[650px] space-y-4
            text-[15px] leading-[1.8]
            text-neutral-400
            sm:text-[17px] lg:text-[19px]
          "
        >
          <p>
            <strong className="font-medium text-white">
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
   Purpose Item
======================================== */

function PurposeItem({ item }) {
  const Icon = item.icon;

  return (
    <motion.li
      variants={REVEAL_VARIANTS}
      className="min-w-0"
    >
      <Link
        to={item.path}
        className="
          group block h-full
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-white
        "
      >
        {/* Icon */}

        <Icon
          aria-hidden="true"
          strokeWidth={1.2}
          className="
            mb-5 h-10 w-10
            text-neutral-400

            transition-[transform,color]
            duration-300 ease-out

            group-hover:-translate-y-1
            group-hover:scale-105
            group-hover:text-white

            motion-reduce:transform-none
            sm:h-12 sm:w-12
          "
        />

        {/* Title */}

        <div className="flex items-start gap-2">
          <h3
            className="
              font-['Space_Grotesk',sans-serif]
              text-[19px] font-medium
              leading-[1.3]
              tracking-[-0.035em]
              text-neutral-200
              transition-colors duration-200
              group-hover:text-white
              xl:text-[23px]
            "
          >
            {item.title}
          </h3>

          <ArrowUpRight
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="
              mt-1 shrink-0 text-neutral-500

              transition-[color,transform]
              duration-300

              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:text-white

              motion-reduce:transform-none
            "
          />
        </div>

        {/* Description */}

        <p
          className="
            mt-3 text-[14px]
            leading-[1.8]
            text-neutral-400
            lg:text-[15px]
          "
        >
          {item.description}
        </p>
      </Link>
    </motion.li>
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
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      {/* Heading and description reveal */}

      <motion.div
        variants={REVEAL_VARIANTS}
        initial={reducedMotion ? false : "hidden"}
        whileInView={
          reducedMotion ? undefined : "visible"
        }
        viewport={{
          once: true,
          amount: 0.15,
        }}
      >
        <h2
          id="purpose-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium leading-tight
            tracking-[-0.045em]
            text-[#F5F5F5]
          "
        >
          Our purpose.
        </h2>

        <p
          className="
            mt-3 max-w-[850px]
            text-[15px] leading-[1.8]
            text-neutral-400
            sm:text-[17px]
          "
        >
          To solve meaningful problems through technology,
          create intelligent products, explore cyberspace
          and continuously research what comes next.
        </p>
      </motion.div>

      {/* Sequential horizontal reveal */}

      <motion.ul
        variants={STAGGER_VARIANTS}
        initial={reducedMotion ? false : "hidden"}
        whileInView={
          reducedMotion ? undefined : "visible"
        }
        viewport={{
          once: true,
          amount: 0.1,
        }}
        className="
          mt-8 grid grid-cols-1
          gap-x-8 gap-y-8

          sm:mt-10 sm:grid-cols-2
          lg:grid-cols-4 xl:gap-x-12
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
   About Us Page
======================================== */

export default function AboutUs() {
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
        <AboutHero reducedMotion={reducedMotion} />

        <OurPurpose reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}
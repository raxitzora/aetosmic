import { motion, useReducedMotion } from "motion/react";

import {
  FiCode,
  FiMonitor,
  FiLayers,
  FiSmartphone,
  FiDatabase,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  HiOutlineCpuChip,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  "https://wa.me/918490007820?text=" +
  encodeURIComponent(
    "Hello Aetosmic, I would like to discuss a custom software project."
  );

/* ========================================
   Software Solutions Data
======================================== */

const SOLUTIONS = [
  {
    id: "custom-software",
    title: "Custom Software",
    icon: FiCode,
    description:
      "Tailor-made software engineered around your business requirements, operational challenges and long-term objectives.",
  },
  {
    id: "ai-applications",
    title: "AI Applications",
    icon: HiOutlineCpuChip,
    description:
      "Intelligent applications powered by artificial intelligence, including AI agents, conversational systems and intelligent automation.",
  },
  {
    id: "saas",
    title: "SaaS Platforms",
    icon: FiLayers,
    description:
      "Scalable software-as-a-service platforms with subscription systems, user management and cloud-ready architecture.",
  },
  {
    id: "automation",
    title: "Business Automation",
    icon: HiOutlineCog6Tooth,
    description:
      "Automating repetitive operations, business workflows and complex processes through software and intelligent systems.",
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Applications",
    icon: FiSmartphone,
    description:
      "Responsive web applications, mobile applications and digital platforms designed around performance and user experience.",
  },
  {
    id: "backend",
    title: "Backend & API Systems",
    icon: FiDatabase,
    description:
      "Reliable backend infrastructure, REST APIs, database architecture, third-party integrations and scalable system engineering.",
  },
];

const DEVELOPMENT_PROCESS = [
  {
    number: "01",
    title: "Plan",
    description:
      "Understand requirements, objectives and technical possibilities.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Define user experiences, system architecture and interfaces.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Engineer software using appropriate technologies and practices.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Validate functionality, performance, reliability and security.",
  },
  {
    number: "05",
    title: "Deploy",
    description:
      "Prepare and release the application into its production environment.",
  },
  {
    number: "06",
    title: "Scale",
    description:
      "Improve and evolve the software as business requirements grow.",
  },
];

const ENGINEERING_PRINCIPLES = [
  {
    title: "Built around your business",
    description:
      "Software designed around your specific requirements rather than forcing your business into predefined solutions.",
  },
  {
    title: "AI-ready architecture",
    description:
      "Applications designed to integrate artificial intelligence where it provides practical value.",
  },
  {
    title: "Security by design",
    description:
      "Security considerations integrated throughout the software development lifecycle.",
  },
  {
    title: "Designed to evolve",
    description:
      "Maintainable and scalable architecture that can adapt to changing requirements.",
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
      amount: 0.15,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Reusable Heading Reveal
======================================== */

function RevealText({
  children,
  reducedMotion,
  delay = 0,
  className = "",
}) {
  return (
    <span
      className={`block overflow-hidden ${className}`}
    >
      <motion.span
        initial={
          reducedMotion
            ? false
            : { y: "105%" }
        }
        animate={{ y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.8,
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
   Project Discussion Button
======================================== */

function ProjectButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="
        group inline-flex w-fit
        shrink-0 items-center gap-5
        rounded-full bg-[#F5F5F5]
        py-1.5 pl-5 pr-1.5
        text-sm font-medium text-[#090909]

        transition-colors duration-200
        hover:bg-neutral-300

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
      "
    >
      Discuss your project

      <span
        className="
          flex h-10 w-10
          shrink-0 items-center
          justify-center rounded-full
          bg-[#090909] text-white
        "
      >
        <FiArrowUpRight
          size={20}
          aria-hidden="true"
          className="
            transition-transform duration-300
            group-hover:translate-x-0.5
            group-hover:-translate-y-0.5
            motion-reduce:transition-none
            motion-reduce:translate-0
          "
        />
      </span>
    </a>
  );
}

/* ========================================
   Custom Software Hero
======================================== */

function SoftwareHero({ reducedMotion }) {
  return (
    <section
      aria-labelledby="software-heading"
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
        Solutions / Custom Software
      </motion.p>

      <div
        className="
          grid items-center gap-8
          lg:grid-cols-[1.2fr_1fr]
          lg:gap-16 xl:gap-24
        "
      >
        {/* Left heading */}

        <h1
          id="software-heading"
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
          >
            Software engineered for your vision.
          </RevealText>

          <RevealText
            reducedMotion={reducedMotion}
            delay={0.12}
            className="mt-2 text-[#858585]"
          >
            Intelligence built into every solution.
          </RevealText>
        </h1>

        {/* Right description */}

        <motion.div
          {...getReveal(reducedMotion, 0.25)}
          className="max-w-[650px]"
        >
          <div
            className="
              space-y-4 text-[15px]
              leading-[1.85] text-neutral-400
              sm:text-[17px] lg:text-[19px]
            "
          >
            <p>
              At AETOSMIC, we design, engineer and deploy
              custom software solutions tailored to
              the unique requirements of businesses.
            </p>

            <p>
              From conventional software applications
              to AI-powered systems, intelligent agents
              and automated business platforms, we
              transform ideas into functional digital
              solutions.
            </p>
          </div>

          <div className="mt-7">
            <ProjectButton />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ========================================
   Individual Software Solution
======================================== */

function SolutionItem({
  solution,
  index,
  reducedMotion,
}) {
  const Icon = solution.icon;

  return (
    <motion.article
      {...getReveal(
        reducedMotion,
        (index % 3) * 0.1
      )}
      className="group min-w-0"
    >
      <Icon
        size={44}
        strokeWidth={1.2}
        aria-hidden="true"
        className="
          mb-5 text-neutral-400

          transition-[color,transform]
          duration-300 ease-out

          group-hover:-translate-y-1
          group-hover:text-white

          motion-reduce:transition-none
          motion-reduce:translate-y-0
        "
      />

      <h3
        className="
          font-['Space_Grotesk',sans-serif]
          text-xl font-medium
          leading-tight tracking-[-0.035em]
          text-[#F5F5F5]
          sm:text-[25px]
        "
      >
        {solution.title}
      </h3>

      <p
        className="
          mt-3 max-w-[420px]
          text-[14px] leading-[1.8]
          text-neutral-400 sm:text-[16px]
        "
      >
        {solution.description}
      </p>
    </motion.article>
  );
}

/* ========================================
   What We Build
======================================== */

function SoftwareSolutions({ reducedMotion }) {
  return (
    <section
      aria-labelledby="solutions-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <h2
          id="solutions-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium leading-tight
            tracking-[-0.045em]
          "
        >
          What we build.
        </h2>

        <p
          className="
            mt-3 max-w-[850px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          Software and intelligent systems engineered
          to solve practical problems, automate
          operations and enable new possibilities.
        </p>
      </motion.div>

      {/* No cards or boxes */}

      <div
        className="
          mt-9 grid grid-cols-1
          gap-x-12 gap-y-10

          sm:grid-cols-2
          lg:grid-cols-3 lg:gap-y-14
        "
      >
        {SOLUTIONS.map((solution, index) => (
          <SolutionItem
            key={solution.id}
            solution={solution}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}

/* ========================================
   AI-Integrated Software
======================================== */

function IntelligentSoftware({ reducedMotion }) {
  return (
    <section
      aria-labelledby="intelligent-heading"
      className="
        grid items-center gap-8
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16

        lg:grid-cols-[1fr_1.2fr]
        lg:gap-20
      "
    >
      {/* Left content */}

      <motion.div {...getReveal(reducedMotion)}>
        <p
          className="
            mb-4 text-[11px] font-medium
            uppercase tracking-[0.2em]
            text-neutral-400
          "
        >
          Intelligent Engineering
        </p>

        <h2
          id="intelligent-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium leading-[1.12]
            tracking-[-0.045em]
          "
        >
          Beyond conventional software.

          <span className="mt-2 block text-neutral-500">
            Built with intelligence.
          </span>
        </h2>

        <p
          className="
            mt-5 max-w-[650px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          We integrate artificial intelligence into
          software where it creates meaningful value,
          enabling applications to understand information,
          assist decisions and automate complex tasks.
        </p>
      </motion.div>

      {/* Right content — AI capabilities */}

      <div className="divide-y divide-[#252525]">
        {[
          "AI-powered business applications",
          "Intelligent and autonomous agents",
          "Conversational AI and assistants",
          "Document processing and knowledge retrieval",
          "AI-powered workflow automation",
          "Integration with existing software systems",
        ].map((item, index) => (
          <motion.div
            key={item}
            {...getReveal(
              reducedMotion,
              index * 0.05
            )}
            className="
              flex items-center gap-4
              py-4
            "
          >
            <span
              className="
                font-mono text-[11px]
                text-neutral-500
              "
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <span
              className="
                text-[15px] text-neutral-200
                sm:text-[17px]
              "
            >
              {item}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Development Process
======================================== */

function DevelopmentProcess({ reducedMotion }) {
  return (
    <section
      aria-labelledby="process-heading"
      className="
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <h2
          id="process-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium leading-tight
            tracking-[-0.045em]
          "
        >
          From concept to production.
        </h2>

        <p
          className="
            mt-3 max-w-[800px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          A structured engineering approach covering
          the complete software development lifecycle.
        </p>
      </motion.div>

      <ol
        className="
          mt-10 grid grid-cols-2
          gap-x-6 gap-y-9

          md:grid-cols-3
          xl:grid-cols-6 xl:gap-x-8
        "
      >
        {DEVELOPMENT_PROCESS.map((step, index) => (
          <motion.li
            key={step.number}
            {...getReveal(
              reducedMotion,
              index * 0.08
            )}
            className="
              relative min-w-0
              border-t border-[#333333]
              pt-5
            "
          >
            <span
              className="
                font-['Space_Grotesk',sans-serif]
                text-[40px] font-medium
                leading-none tracking-tight
                text-[#555555]
              "
            >
              {step.number}
            </span>

            <h3
              className="
                mt-4 font-['Space_Grotesk',sans-serif]
                text-xl font-medium
                text-neutral-100
              "
            >
              {step.title}
            </h3>

            <p
              className="
                mt-3 text-[13px]
                leading-[1.8] text-neutral-400
                sm:text-[14px]
              "
            >
              {step.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

/* ========================================
   Engineering Approach
======================================== */

function EngineeringApproach({ reducedMotion }) {
  return (
    <section
      aria-labelledby="engineering-heading"
      className="
        grid gap-8
        border-t border-[#252525]
        py-10 sm:py-14 lg:py-16

        lg:grid-cols-[1fr_1.5fr]
        lg:gap-20
      "
    >
      <motion.div {...getReveal(reducedMotion)}>
        <h2
          id="engineering-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(30px,4vw,58px)]
            font-medium leading-[1.12]
            tracking-[-0.045em]
          "
        >
          Engineered with purpose.
        </h2>

        <p
          className="
            mt-4 max-w-[500px]
            text-[15px] leading-[1.8]
            text-neutral-400 sm:text-[17px]
          "
        >
          We focus on building software that is
          functional today and adaptable tomorrow.
        </p>
      </motion.div>

      <div className="grid gap-8 sm:grid-cols-2">
        {ENGINEERING_PRINCIPLES.map(
          (principle, index) => (
            <motion.article
              key={principle.title}
              {...getReveal(
                reducedMotion,
                index * 0.08
              )}
            >
              <h3
                className="
                  font-['Space_Grotesk',sans-serif]
                  text-xl font-medium
                  tracking-tight
                "
              >
                {principle.title}
              </h3>

              <p
                className="
                  mt-3 text-[14px]
                  leading-[1.8]
                  text-neutral-400
                "
              >
                {principle.description}
              </p>
            </motion.article>
          )
        )}
      </div>
    </section>
  );
}

/* ========================================
   Project CTA
======================================== */

function SoftwareContact({ reducedMotion }) {
  return (
    <motion.section
      {...getReveal(reducedMotion)}
      aria-labelledby="contact-heading"
      className="
        flex flex-col items-start
        justify-between gap-6
        border-t border-[#252525]

        py-10 sm:flex-row
        sm:items-center sm:py-14
      "
    >
      <div>
        <h2
          id="contact-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(28px,3.5vw,48px)]
            font-medium tracking-[-0.045em]
          "
        >
          Your vision. Our engineering.
        </h2>

        <p className="mt-3 text-neutral-400">
          Let's turn your idea into software.
        </p>
      </div>

      <ProjectButton />
    </motion.section>
  );
}

/* ========================================
   Custom Software Page
======================================== */

export default function CustomSoftware() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="w-full bg-[#090909] text-[#F5F5F5]">
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-8 lg:px-16 xl:px-20
        "
      >
        <SoftwareHero
          reducedMotion={reducedMotion}
        />

        <SoftwareSolutions
          reducedMotion={reducedMotion}
        />

        <IntelligentSoftware
          reducedMotion={reducedMotion}
        />

        <DevelopmentProcess
          reducedMotion={reducedMotion}
        />

        <EngineeringApproach
          reducedMotion={reducedMotion}
        />

        <SoftwareContact
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
import { useRef } from "react";
import { Link } from "react-router-dom";

import {
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

/* ========================================
   Custom Software Engineering Icon
======================================== */

function SoftwareIcon() {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Isometric software layers */}

        <path
          d="M70 12L126 43L70 75L14 43Z"
          fill="currentColor"
          fillOpacity="0.035"
        />

        <path
          d="M14 43V63L70 95L126 63V43M70 75V95"
          opacity="0.6"
        />

        <path
          d="M14 72L70 104L126 72"
          opacity="0.45"
        />

        <path
          d="M14 84L70 116L126 84"
          opacity="0.25"
        />

        {/* Programming symbol */}

        <path
          d="M52 33L35 43L52 53
             M88 33L105 43L88 53
             M77 29L63 57"
          strokeWidth="2"
        />

        {/* Engineering details */}

        <path
          d="M27 60L38 66M101 66L112 60"
          opacity="0.6"
        />
      </g>

      <circle
        cx="70"
        cy="116"
        r="2.5"
        fill="currentColor"
      />
    </svg>
  );
}

/* ========================================
   Custom Cybersecurity Icon
======================================== */

function SecurityIcon() {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Outer protection layer */}

        <path
          d="
            M70 12L116 32V67
            Q116 102 70 128
            Q24 102 24 67
            V32Z
          "
          fill="currentColor"
          fillOpacity="0.035"
        />

        {/* Inner protection layer */}

        <path
          d="
            M70 24L105 40V67
            Q105 96 70 115
            Q35 96 35 67
            V40Z
          "
          opacity="0.45"
        />

        {/* Encryption mechanism */}

        <circle cx="70" cy="66" r="20" />

        <circle
          cx="70"
          cy="61"
          r="6"
          fill="currentColor"
        />

        <path
          d="M70 67V81"
          strokeWidth="3"
        />

        {/* Connection points */}

        <path
          d="
            M70 12V2
            M116 32L129 25
            M24 32L11 25
            M70 128V137
          "
          opacity="0.45"
        />
      </g>

      <g fill="currentColor">
        <circle cx="70" cy="3" r="2" />
        <circle cx="129" cy="25" r="2" />
        <circle cx="11" cy="25" r="2" />
      </g>
    </svg>
  );
}

/* ========================================
   Custom Design Engineering Icon
======================================== */

function DesignIcon() {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      >
        {/* Construction geometry */}

        <ellipse
          cx="70"
          cy="70"
          rx="56"
          ry="45"
          transform="rotate(-35 70 70)"
          opacity="0.35"
        />

        <path
          d="M70 18L119 68L70 121L21 68Z"
          opacity="0.5"
        />

        {/* Bezier curve */}

        <path
          d="M30 99C30 21 110 119 110 41"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Curve construction lines */}

        <path
          d="
            M30 99V35H75
            M110 41V105H65
          "
          strokeDasharray="4 4"
          opacity="0.5"
        />

        {/* Anchor points */}

        <g fill="#090909">
          <rect
            x="24"
            y="93"
            width="12"
            height="12"
          />

          <rect
            x="104"
            y="35"
            width="12"
            height="12"
          />

          <circle cx="70" cy="70" r="7" />

          <circle cx="30" cy="35" r="3" />
          <circle cx="110" cy="105" r="3" />
        </g>
      </g>
    </svg>
  );
}

/* ========================================
   Custom Artificial Intelligence Icon
======================================== */

function ArtificialIntelligenceIcon() {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {/* Intelligence network */}

        <ellipse
          cx="70"
          cy="70"
          rx="59"
          ry="24"
          transform="rotate(30 70 70)"
        />

        <ellipse
          cx="70"
          cy="70"
          rx="59"
          ry="24"
          transform="rotate(90 70 70)"
        />

        <ellipse
          cx="70"
          cy="70"
          rx="59"
          ry="24"
          transform="rotate(150 70 70)"
        />

        <circle
          cx="70"
          cy="70"
          r="40"
          opacity="0.2"
        />
      </g>

      {/* Intelligence core */}

      <path
        d="
          M70 44
          Q70 70 96 70
          Q70 70 70 96
          Q70 70 44 70
          Q70 70 70 44Z
        "
        fill="currentColor"
      />

      {/* Network nodes */}

      <g fill="currentColor">
        <circle cx="121" cy="99" r="4" />
        <circle cx="70" cy="11" r="4" />
        <circle cx="19" cy="99" r="4" />
      </g>
    </svg>
  );
}

/* ========================================
   Capabilities Configuration
======================================== */

const CAPABILITIES = [
  {
    id: "software",
    title: "Software Engineering",
    icon: SoftwareIcon,
    path: "/solutions/custom-software",
    duration: 5,
    delay: 0,
  },
  {
    id: "security",
    title: "Cybersecurity",
    icon: SecurityIcon,
    path: "/solutions/cybersecurity",
    duration: 5.6,
    delay: 0.7,
  },
  {
    id: "design",
    title: "Design Engineering",
    icon: DesignIcon,
    path: "/solutions/design-engineering",
    duration: 6,
    delay: 1.4,
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    icon: ArtificialIntelligenceIcon,
    path: "/solutions/ai",
    duration: 5.4,
    delay: 2.1,
  },
];

/* ========================================
   Company Statement
======================================== */

function CompanyStatement({ reducedMotion }) {
  return (
    <motion.div
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.8,
        ease: EASE,
      }}
      className="mx-auto max-w-[1100px] text-center"
    >
      <h2
        id="capabilities-heading"
        className="
          font-['Space_Grotesk',sans-serif]
          text-[clamp(26px,3.8vw,58px)]
          font-medium
          leading-[1.18]
          tracking-[-0.045em]
          text-[#F5F5F5]
          text-balance
        "
      >
        At{" "}

        <span className="font-bold">
          AETOSMIC,
        </span>

        {" "}we plan, design, develop,
        test and deploy products.
      </h2>

      <p
        className="
          mx-auto mt-5 max-w-[850px]
          text-[14px] leading-[1.8]
          text-[#999999] text-pretty
          sm:mt-6 sm:text-[17px]
        "
      >
        We help businesses automate operations,
        build AI-powered solutions, develop custom
        software, engineer digital experiences and
        strengthen cybersecurity.
      </p>
    </motion.div>
  );
}

/* ========================================
   Floating Capability
======================================== */

function Capability({
  item,
  isVisible,
  reducedMotion,
  index,
}) {
  const Icon = item.icon;

  const shouldAnimate =
    isVisible && !reducedMotion;

  return (
    <motion.li
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: EASE,
      }}
      className="min-w-0"
    >
      <Link
        to={item.path}
        className="
          group flex flex-col
          items-center justify-center
          gap-3 py-3

          text-[#B5B5B5]
          transition-colors duration-300

          hover:text-white
          focus-visible:text-white
          focus-visible:outline-2
          focus-visible:outline-offset-4

          sm:gap-5
        "
      >
        {/* Floating custom illustration */}

        <motion.div
          initial={false}
          animate={
            shouldAnimate
              ? { y: [0, -10, 0] }
              : { y: 0 }
          }
          transition={
            shouldAnimate
              ? {
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : {
                  duration: reducedMotion ? 0 : 0.3,
                }
          }
        >
          <div
            className="
              h-[85px] w-[85px]
              sm:h-[110px] sm:w-[110px]
              lg:h-[145px] lg:w-[145px]

              transition-transform duration-500
              group-hover:scale-110
              motion-reduce:transform-none
            "
          >
            <Icon />
          </div>
        </motion.div>

        {/* Capability title */}

        <span
          className="
            text-center text-[12px]
            font-medium tracking-tight
            sm:text-[14px] lg:text-[16px]
          "
        >
          {item.title}
        </span>
      </Link>
    </motion.li>
  );
}

/* ========================================
   Main Capabilities Section
======================================== */

export default function Capabilities() {
  const iconsRef = useRef(null);

  const reducedMotion = useReducedMotion();

  const isVisible = useInView(iconsRef, {
    amount: 0.15,
  });

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="
        relative isolate w-full
        bg-[#090909] text-[#F5F5F5]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 pt-12 pb-14
          sm:px-10 sm:pt-16 sm:pb-20
          lg:px-16 lg:pt-20 lg:pb-24
        "
      >
        <CompanyStatement
          reducedMotion={reducedMotion}
        />

        <ul
          ref={iconsRef}
          className="
            mx-auto mt-8
            grid max-w-[1100px]
            grid-cols-2
            gap-x-5 gap-y-5

            sm:mt-10
            lg:mt-12 lg:grid-cols-4
            lg:gap-8
          "
        >
          {CAPABILITIES.map((item, index) => (
            <Capability
              key={item.id}
              item={item}
              index={index}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
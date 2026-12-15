import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import "@fontsource-variable/manrope";

/* ========================================
   Software Engineering Icon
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
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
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

        <path
          d="M52 33L35 43L52 53
             M88 33L105 43L88 53
             M77 29L63 57"
          strokeWidth="2"
        />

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
   Cybersecurity Icon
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
        <path
          d="M70 12L116 32V67
             Q116 102 70 128
             Q24 102 24 67V32Z"
          fill="currentColor"
          fillOpacity="0.035"
        />

        <path
          d="M70 24L105 40V67
             Q105 96 70 115
             Q35 96 35 67V40Z"
          opacity="0.45"
        />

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

        <path
          d="M70 12V2
             M116 32L129 25
             M24 32L11 25
             M70 128V137"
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
   Design Engineering Icon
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
        strokeWidth="1.3"
        strokeLinejoin="round"
      >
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

        <path
          d="M30 99C30 21 110 119 110 41"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <path
          d="M30 99V35H75
             M110 41V105H65"
          strokeDasharray="4 4"
          opacity="0.5"
        />

        <g fill="#101619">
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
   Artificial Intelligence Icon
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
        strokeWidth="1.3"
      >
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

      <path
        d="M70 44
           Q70 70 96 70
           Q70 70 70 96
           Q70 70 44 70
           Q70 70 70 44Z"
        fill="currentColor"
      />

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
    description:
      "Custom software engineered around your business.",
    icon: SoftwareIcon,
    path: "/solutions/custom-software",
  },
  {
    id: "security",
    title: "Cybersecurity",
    description:
      "Building secure and resilient digital systems.",
    icon: SecurityIcon,
    path: "/solutions/cybersecurity",
  },
  {
    id: "design",
    title: "Design Engineering",
    description:
      "Transforming ideas into meaningful digital experiences.",
    icon: DesignIcon,
    path: "/solutions/design-engineering",
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    description:
      "Engineering intelligent products and automated systems.",
    icon: ArtificialIntelligenceIcon,
    path: "/solutions/ai",
  },
];

/* ========================================
   Company Statement
======================================== */

function CompanyStatement() {
  return (
    <div className="mx-auto max-w-[1050px] text-center">

      {/* Section Label */}

      <div
        className="
          mb-5 flex items-center
          justify-center gap-3
          sm:mb-6
        "
      >
        <span className="h-px w-6 bg-[#A9DCE6]/60" />

        <span
          className="
            text-[10px] font-medium
            uppercase tracking-[0.18em]
            text-[#A9DCE6]
            sm:text-[11px]
          "
        >
          Our capabilities
        </span>

        <span className="h-px w-6 bg-[#A9DCE6]/60" />
      </div>

      {/* Heading */}

      <h2
        id="capabilities-heading"
        className="
          mx-auto max-w-[1000px]

          text-[clamp(28px,3.5vw,54px)]
          font-normal
          leading-[1.2]
          tracking-[-0.045em]

          text-[#F2F5F6]
          text-balance
        "
      >
        At{" "}

        <span className="font-semibold text-[#B2E2EB]">
          AETOSMIC,
        </span>{" "}

        we plan, design, develop,
        test and deploy products.
      </h2>

      {/* Description */}

      <p
        className="
          mx-auto mt-5 max-w-[780px]

          text-[14px] font-normal
          leading-[1.8]
          tracking-[-0.01em]

          text-[#A1ADB3]
          text-pretty

          sm:mt-6 sm:text-[15px]
          lg:text-[16px]
        "
      >
        We help businesses automate operations,
        build AI-powered solutions, develop custom
        software, engineer digital experiences and
        strengthen cybersecurity.
      </p>
    </div>
  );
}

/* ========================================
   Individual Capability
======================================== */

function Capability({ item }) {
  const Icon = item.icon;

  return (
    <li className="min-w-0">
      <Link
        to={item.path}
        className="
          group relative flex h-full
          min-w-0 flex-col items-center

          rounded-lg
          px-2 py-5

          text-center

          transition-colors duration-200
          hover:bg-[#182126]

          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#B2E2EB]

          sm:px-4 sm:py-6
        "
      >
        {/* Custom SVG Icon */}

        <div
          className="
            flex items-center justify-center

            h-[80px] w-[80px]
            sm:h-[108px] sm:w-[108px]
            lg:h-[126px] lg:w-[126px]

            text-[#82969F]

            transition-[color,translate,scale]
            duration-300 ease-out

            group-hover:text-[#B2E2EB]

            motion-safe:group-hover:-translate-y-1
            motion-safe:group-hover:scale-105

            motion-reduce:transition-none
          "
        >
          <Icon />
        </div>

        {/* Capability Title */}

        <h3
          className="
            mt-4

            text-[14px] font-semibold
            leading-snug
            tracking-[-0.025em]

            text-[#E3E8EB]

            transition-colors duration-200
            group-hover:text-[#B2E2EB]

            sm:mt-5 sm:text-[16px]
            lg:text-[17px]
          "
        >
          {item.title}
        </h3>

        {/* Capability Description */}

        <p
          className="
            mx-auto mt-2 max-w-[230px]

            text-[12px] font-normal
            leading-[1.7]

            text-[#A1ADB3]

            sm:text-[13px]
          "
        >
          {item.description}
        </p>

        {/* Explore Link Indicator */}

        <span
          className="
            mt-auto inline-flex
            items-center gap-2 pt-4

            text-[12px] font-medium
            text-[#A9DCE6]
          "
        >
          Explore

          <FiArrowUpRight
            size={14}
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

        {/* Animated Bottom Line */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-x-6 bottom-0 h-px

            origin-center scale-x-0
            bg-[#A9DCE6]/50

            transition-[scale] duration-300

            group-hover:scale-x-100
            group-focus-visible:scale-x-100

            motion-reduce:transition-none
          "
        />
      </Link>
    </li>
  );
}

/* ========================================
   Main Capabilities Section
======================================== */

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="
        relative isolate w-full

        bg-[#101619]
        text-[#F2F5F6]

        font-['Manrope_Variable',sans-serif]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[1800px]

          px-5 py-12

          sm:px-8 sm:py-16

          lg:px-12 lg:py-20

          xl:px-16
        "
      >
        {/* Company Introduction */}

        <CompanyStatement />

        {/* Responsive Capabilities Grid */}

        <ul
          className="
            mx-auto mt-8

            grid max-w-[1320px]
            grid-cols-1
            min-[360px]:grid-cols-2

            gap-x-3 gap-y-5

            sm:mt-10 sm:gap-5

            lg:mt-12 lg:grid-cols-4
            lg:gap-6
          "
        >
          {CAPABILITIES.map((item) => (
            <Capability
              key={item.id}
              item={item}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
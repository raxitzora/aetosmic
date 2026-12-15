import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  FiArrowUpRight,
  FiMonitor,
  FiCpu,
  FiMessageSquare,
  FiDatabase,
  FiShield,
  FiCoffee,
  FiVideo,
  FiCode,
  FiLayers,
  FiCamera,
  FiActivity,
} from "react-icons/fi";

const EASE = [0.22, 1, 0.36, 1];

/* ========================================
   Product Categories
======================================== */

const CATEGORIES = [
  "All",
  "SaaS",
  "AI",
  "Full Stack",
  "Design Engineering",
  "Backend Engineering",
];

/* ========================================
   Product Catalogue
======================================== */

const PRODUCTS = [
  {
    id: "fyndyrix",
    name: "Fyndyrix SaaS",
    type: "Software as a Service",
    categories: ["SaaS", "Full Stack"],
    icon: FiLayers,
    visual: "dashboard",
    description:
      "A lead generation and business intelligence SaaS platform for discovering businesses, managing prospects, enriching leads and analyzing digital presence.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Clerk",
      "Tailwind CSS",
    ],
    status: "Product",
    url: null,
  },


  
  {
    id: "zoro-cyber-sec",
    name: "Zoro Cyber Chatbot",
    type: "Cybersecurity Intelligence",
    categories: ["AI", "Full Stack"],
    icon: FiShield,
    visual: "security",
    description:
      "A multi-model cybersecurity AI assistant designed for security-related conversations, technical research and cybersecurity knowledge exploration.",
    technologies: [
      "Next.js",
      "FastAPI",
      "Python",
      "LLM APIs",
      "Clerk",
      "Tailwind CSS",
    ],
    status: "Product",
    url: null,
  },
  {
    id: "ai-chatbots",
    name: "AI Chatbots",
    type: "Conversational Intelligence",
    categories: ["AI"],
    icon: FiMessageSquare,
    visual: "chat",
    description:
      "A collection of conversational AI applications and intelligent assistants exploring language models, contextual conversations, voice interaction and AI-powered experiences.",
    technologies: [
      "React",
      "Node.js",
      "Python",
      "LLM APIs",
      "Groq",
    ],
    status: "AI Projects",
    url: null,
  },
  {
    id: "gujarat-police",
    name: "Gujarat Police CCTV Registry",
    type: "Geospatial Infrastructure",
    categories: ["AI", "Backend Engineering"],
    icon: FiCamera,
    visual: "network",
    description:
      "A geospatial CCTV registry backend developed for a Gujarat Police hackathon, supporting camera registration, location-based data management and spatial queries. A foundation for potential intelligent surveillance integrations.",
    technologies: [
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL",
      "PostGIS",
      "Zod",
    ],
    status: "Hackathon Project",
    url: null,
  },
  {
    id: "Vehicle Custom Art",
    name: "Vehicle Art Business Website",
    type: "Business Digital Platform",
    categories: ["Full Stack", "Design Engineering"],
    icon: FiMonitor,
    visual: "website",
    description:
      "A full-stack digital platform for a vehicle customization studio, featuring a responsive customer-facing website, service presentation, image gallery and dedicated administration panel.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Tailwind CSS",
    ],
    status: "Client Project",
    url: "https://madhavart.vercel.app/",
  },
  {
    id: "Brewery",
    name: "Coffee Brewery",
    type: "Brand Digital Experience",
    categories: ["Design Engineering"],
    icon: FiCoffee,
    visual: "website",
    description:
      "A design-engineered digital experience for a coffee brewery, focused on brand presentation, visual storytelling and responsive interface design.",
    technologies: [
      "Frontend Engineering",
      "Responsive Design",
      "UI / UX",
      "Interaction Design",
    ],
    status: "Client Project",
    url: "https://rangooncoffeebrewery.vercel.app/",
  },
  {
    id: "Developer Portfolio",
    name: "Developer Portfolio",
    type: "Professional Portfolio",
    categories: ["Design Engineering"],
    icon: FiCode,
    visual: "portfolio",
    description:
      "A professionally designed portfolio website for a software tester, showcasing technical expertise, professional experience and career identity through a responsive digital interface.",
    technologies: [
      "Frontend Engineering",
      "UI / UX",
      "Responsive Design",
      "Design Engineering",
    ],
    status: "Client Project",
    url: "https://brijeshjora-sepia.vercel.app/",
  },
  {
    id: "Graphic Designer Portfolio",
    name: "Designer Portfolio",
    type: "Creative Portfolio",
    categories: ["Design Engineering"],
    icon: FiVideo,
    visual: "portfolio",
    description:
      "A creative portfolio experience for a graphic designer and video editor, engineered to present visual work, creative identity and professional capabilities.",
    technologies: [
      "Creative Development",
      "UI / UX",
      "Responsive Design",
      "Design Engineering",
    ],
    status: "Client Project",
    url: "https://ankitaportfolio-tau.vercel.app/",
  },
];

/* ========================================
   Imagined Products
======================================== */

const IMAGINED_PRODUCTS = [
  {
    id: "desktop-ai",
    name: "AI Desktop Assistant",
    type: "Agentic Intelligence",
    categories: ["AI", "Desktop Automation"],
    icon: FiCpu,
    visual: "assistant",
    description:
      "An intelligent desktop assistant designed to interact with computer applications, understand user instructions and execute authorized tasks beyond conventional chatbot interfaces.",
    capabilities: [
      "Natural language interaction",
      "Computer and application control",
      "Voice-enabled assistance",
      "Context-aware task execution",
      "Multi-step workflow automation",
      "Permission-based computer access",
    ],
    technologies: [
      "Agentic AI",
      "LLMs",
      "Computer Use",
      "Voice AI",
      "Desktop Automation",
    ],
    status: "Ongoing",
  },
  {
    id: "quantitative-trading",
    name: "Quantitative Trading Platform",
    type: "Financial Intelligence",
    categories: ["FinTech", "Quantitative Research"],
    icon: FiActivity,
    visual: "trading",
    description:
      "A quantitative market research platform exploring price behavior, correction mathematics and multi-timeframe stock analysis to identify and evaluate potential market opportunities.",
    capabilities: [
      "Daily, weekly and monthly analysis",
      "4, 20, 50, 100 and 200 EMA analysis",
      "Price and time correction analysis",
      "EMA convergence detection",
      "Market behavior and reversal research",
      "Strategy backtesting and validation",
      "Stock selection and screening",
      "Entry, exit and re-entry research",
    ],
    technologies: [
      "Quantitative Analysis",
      "Market Data",
      "Technical Indicators",
      "Python",
      "Backtesting",
    ],
    status: "Ongoing",
  },
];

/* ========================================
   Animation Helper
======================================== */

function getReveal(reducedMotion, delay = 0) {
  return {
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 18 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reducedMotion ? 0 : 0.6,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  };
}

/* ========================================
   Dashboard Illustration
======================================== */

function DashboardVisual() {
  return (
    <svg
      viewBox="0 0 600 340"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      {/* Application window */}

      <rect
        x="45"
        y="35"
        width="510"
        height="305"
        rx="6"
        fill="#151515"
        stroke="#353535"
      />

      <path
        d="M165 35V340 M45 75H555"
        stroke="#303030"
      />

      <text
        x="60"
        y="60"
        fill="#E5E5E5"
        fontSize="15"
        fontWeight="600"
      >
        Fyndyrix
      </text>

      {/* Sidebar */}

      {[
        "Overview",
        "Discover Leads",
        "Saved Leads",
        "Search History",
        "Analytics",
      ].map((label, index) => (
        <g key={label}>
          <rect
            x="58"
            y={94 + index * 29}
            width="8"
            height="8"
            rx="2"
            fill="#555555"
          />

          <text
            x="74"
            y={102 + index * 29}
            fontSize="9"
            fill="#999999"
          >
            {label}
          </text>
        </g>
      ))}

      {/* Main dashboard */}

      <text
        x="185"
        y="103"
        fill="#DDDDDD"
        fontSize="14"
      >
        Discover businesses
      </text>

      <rect
        x="185"
        y="119"
        width="350"
        height="32"
        rx="4"
        fill="#1B1B1B"
        stroke="#353535"
      />

      <text
        x="198"
        y="139"
        fill="#777777"
        fontSize="10"
      >
        Search businesses and industries
      </text>

      {Array.from({ length: 5 }).map((_, index) => (
        <g key={index}>
          <circle
            cx="200"
            cy={177 + index * 30}
            r="8"
            fill="#303030"
          />

          <rect
            x="218"
            y={171 + index * 30}
            width={105 + (index % 3) * 15}
            height="5"
            rx="2"
            fill="#666666"
          />

          <rect
            x="218"
            y={181 + index * 30}
            width="70"
            height="4"
            rx="2"
            fill="#353535"
          />

          <rect
            x="460"
            y={171 + index * 30}
            width="65"
            height="12"
            rx="3"
            fill="#292929"
          />

          <path
            d={`M185 ${193 + index * 30}H535`}
            stroke="#252525"
          />
        </g>
      ))}
    </svg>
  );
}

/* ========================================
   Cybersecurity Illustration
======================================== */

function SecurityVisual() {
  return (
    <svg
      viewBox="0 0 600 340"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      {[65, 100, 135, 165].map((radius) => (
        <circle
          key={radius}
          cx="300"
          cy="170"
          r={radius}
          fill="none"
          stroke="#252525"
        />
      ))}

      <path
        d="M70 170H530 M300 15V325"
        fill="none"
        stroke="#303030"
        strokeDasharray="4 6"
      />

      <path
        d="
          M300 65
          L386 103
          V177
          Q386 239 300 281
          Q214 239 214 177
          V103Z
        "
        fill="#151515"
        stroke="#777777"
        strokeWidth="1.4"
      />

      <path
        d="
          M300 83
          L370 114
          V176
          Q370 225 300 263
          Q230 225 230 176
          V114Z
        "
        fill="none"
        stroke="#353535"
      />

      <path
        d="
          M275 147L252 170L275 193
          M325 147L348 170L325 193
          M310 138L290 202
        "
        fill="none"
        stroke="#BBBBBB"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <text
        x="300"
        y="315"
        textAnchor="middle"
        fill="#777777"
        fontSize="10"
        letterSpacing="3"
      >
        SECURITY INTELLIGENCE
      </text>
    </svg>
  );
}

/* ========================================
   Conversational AI Illustration
======================================== */

function ChatVisual() {
  return (
    <svg
      viewBox="0 0 600 340"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      <rect
        x="100"
        y="30"
        width="400"
        height="285"
        rx="8"
        fill="#151515"
        stroke="#353535"
      />

      <path d="M100 66H500" stroke="#303030" />

      <circle cx="120" cy="48" r="4" fill="#777777" />

      <text x="134" y="52" fontSize="11" fill="#BBBBBB">
        Intelligence Workspace
      </text>

      <rect
        x="265"
        y="87"
        width="210"
        height="35"
        rx="8"
        fill="#292929"
      />

      <text x="280" y="108" fontSize="10" fill="#AAAAAA">
        Analyze and explain this information.
      </text>

      <circle cx="125" cy="150" r="11" fill="#303030" />

      {[0, 1, 2, 3].map((index) => (
        <rect
          key={index}
          x="146"
          y={143 + index * 15}
          width={index === 3 ? 140 : 280}
          height="5"
          rx="2"
          fill="#555555"
        />
      ))}

      <rect
        x="122"
        y="255"
        width="356"
        height="38"
        rx="6"
        fill="#1C1C1C"
        stroke="#444444"
      />

      <text x="135" y="278" fontSize="10" fill="#777777">
        Ask anything...
      </text>

      <circle cx="457" cy="274" r="12" fill="#DDDDDD" />

      <path
        d="M457 280V268M451 274L457 268L463 274"
        fill="none"
        stroke="#111111"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/* ========================================
   CCTV Geospatial Illustration
======================================== */

const MAP_NODES = [
  [110, 85],
  [225, 130],
  [340, 70],
  [465, 155],
  [175, 245],
  [365, 255],
];

function NetworkVisual() {
  return (
    <svg
      viewBox="0 0 600 340"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      {/* Abstract geographic grid */}

      {Array.from({ length: 12 }).map((_, index) => (
        <path
          key={`v-${index}`}
          d={`M${index * 55} 0V340`}
          stroke="#222222"
        />
      ))}

      {Array.from({ length: 8 }).map((_, index) => (
        <path
          key={`h-${index}`}
          d={`M0 ${index * 50}H600`}
          stroke="#222222"
        />
      ))}

      <path
        d="
          M0 100L110 85L225 130L340 70L600 95
          M0 270L175 245L365 255L600 220
          M110 0V85L175 245V340
          M340 0V70L365 255V340
          M465 0V155L600 220
        "
        fill="none"
        stroke="#383838"
        strokeWidth="8"
      />

      {MAP_NODES.map(([x, y], index) => (
        <g key={index}>
          <circle
            cx={x}
            cy={y}
            r="24"
            fill="#222222"
            fillOpacity=".5"
            stroke="#555555"
            strokeDasharray="3 4"
          />

          <circle
            cx={x}
            cy={y}
            r="7"
            fill="#CCCCCC"
          />

          <text
            x={x + 12}
            y={y - 12}
            fill="#999999"
            fontSize="9"
          >
            CCTV-0{index + 1}
          </text>
        </g>
      ))}

      <rect
        x="20"
        y="292"
        width="220"
        height="28"
        fill="#151515"
        stroke="#303030"
      />

      <text
        x="33"
        y="310"
        fontSize="10"
        fill="#999999"
        letterSpacing="1"
      >
        GEOSPATIAL REGISTRY
      </text>
    </svg>
  );
}

/* ========================================
   Website / Portfolio Illustration
======================================== */

function WebsiteVisual({ product }) {
  const isPortfolio = product.visual === "portfolio";

  return (
    <svg
      viewBox="0 0 600 340"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      {/* Desktop interface */}

      <rect
        x="45"
        y="35"
        width="445"
        height="275"
        rx="5"
        fill="#171717"
        stroke="#444444"
      />

      <path
        d="M45 60H490 M45 95H490"
        stroke="#303030"
      />

      {[58, 69, 80].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="48"
          r="3"
          fill="#555555"
        />
      ))}

      <text
        x="63"
        y="82"
        fontSize="10"
        fontWeight="600"
        fill="#DDDDDD"
      >
        {product.name.toUpperCase()}
      </text>

      {[385, 420, 455].map((x) => (
        <rect
          key={x}
          x={x}
          y="78"
          width="20"
          height="3"
          fill="#666666"
        />
      ))}

      {isPortfolio ? (
        <>
          <text
            x="66"
            y="153"
            fontSize="27"
            fontWeight="500"
            fill="#DDDDDD"
          >
            Selected work.
          </text>

          <text
            x="67"
            y="176"
            fontSize="11"
            fill="#777777"
          >
            Professional digital portfolio
          </text>

          <rect
            x="345"
            y="111"
            width="120"
            height="77"
            fill="#252525"
            stroke="#353535"
          />
        </>
      ) : (
        <>
          <rect
            x="65"
            y="110"
            width="405"
            height="82"
            fill="#222222"
          />

          <text
            x="267"
            y="151"
            textAnchor="middle"
            fontSize="23"
            fill="#DDDDDD"
            fontWeight="500"
          >
            {product.name}
          </text>

          <text
            x="267"
            y="171"
            textAnchor="middle"
            fontSize="9"
            fill="#888888"
            letterSpacing="1.5"
          >
            DIGITAL EXPERIENCE
          </text>
        </>
      )}

      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            x={65 + index * 138}
            y="213"
            width="124"
            height="58"
            fill="#252525"
            stroke="#353535"
          />

          <rect
            x={65 + index * 138}
            y="280"
            width="75"
            height="4"
            fill="#666666"
          />

          <rect
            x={65 + index * 138}
            y="290"
            width="100"
            height="3"
            fill="#333333"
          />
        </g>
      ))}

      {/* Mobile interface */}

      <rect
        x="440"
        y="120"
        width="115"
        height="205"
        rx="10"
        fill="#111111"
        stroke="#555555"
        strokeWidth="2"
      />

      <rect
        x="475"
        y="129"
        width="45"
        height="4"
        rx="2"
        fill="#444444"
      />

      <rect
        x="452"
        y="146"
        width="91"
        height="60"
        fill="#262626"
      />

      <rect
        x="453"
        y="218"
        width="75"
        height="5"
        fill="#777777"
      />

      <rect
        x="453"
        y="231"
        width="55"
        height="4"
        fill="#444444"
      />

      <rect
        x="452"
        y="251"
        width="91"
        height="55"
        fill="#222222"
      />
    </svg>
  );
}

/* ========================================
   Desktop Assistant Concept
======================================== */

function AssistantVisual() {
  return (
    <svg
      viewBox="0 0 600 340"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      <rect
        x="50"
        y="40"
        width="500"
        height="260"
        rx="8"
        fill="#151515"
        stroke="#444444"
      />

      <path
        d="M50 69H550"
        stroke="#303030"
      />

      <text
        x="67"
        y="58"
        fontSize="9"
        letterSpacing="1"
        fill="#888888"
      >
        INTELLIGENT DESKTOP ENVIRONMENT
      </text>

      {/* Core intelligence */}

      {[38, 55, 73].map((radius) => (
        <circle
          key={radius}
          cx="178"
          cy="170"
          r={radius}
          fill="none"
          stroke="#333333"
        />
      ))}

      <path
        d="
          M178 137
          Q178 170 211 170
          Q178 170 178 203
          Q178 170 145 170
          Q178 170 178 137Z
        "
        fill="#DDDDDD"
      />

      {/* Capability connections */}

      {["APPLICATIONS", "VOICE", "WORKFLOWS"].map(
        (label, index) => (
          <g key={label}>
            <path
              d={`M245 170H270V${110 + index * 60}H300`}
              fill="none"
              stroke="#555555"
              strokeDasharray="4 4"
            />

            <rect
              x="300"
              y={90 + index * 60}
              width="220"
              height="40"
              rx="4"
              fill="#202020"
              stroke="#383838"
            />

            <circle
              cx="317"
              cy={110 + index * 60}
              r="4"
              fill="#AAAAAA"
            />

            <text
              x="330"
              y={114 + index * 60}
              fontSize="10"
              letterSpacing="1.5"
              fill="#BBBBBB"
            >
              {label}
            </text>
          </g>
        )
      )}

      <text
        x="300"
        y="325"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="2"
        fill="#666666"
      >
        CONCEPT / DESKTOP INTELLIGENCE
      </text>
    </svg>
  );
}

/* ========================================
   Trading Platform Concept
======================================== */

const CANDLE_DATA = [
  [20, 245, 257, 231, 270],
  [46, 257, 238, 224, 264],
  [72, 238, 225, 213, 248],
  [98, 225, 240, 216, 252],
  [124, 240, 210, 197, 249],
  [150, 210, 194, 185, 222],
  [176, 194, 208, 180, 218],
  [202, 208, 180, 169, 219],
  [228, 180, 160, 150, 195],
  [254, 160, 184, 148, 197],
  [280, 184, 170, 157, 194],
  [306, 170, 141, 130, 183],
  [332, 141, 152, 128, 165],
  [358, 152, 124, 110, 163],
  [384, 124, 107, 95, 135],
  [410, 107, 126, 96, 137],
  [436, 126, 89, 75, 138],
  [462, 89, 75, 62, 100],
  [488, 75, 91, 60, 103],
  [514, 91, 66, 51, 103],
  [540, 66, 50, 38, 81],
];

function TradingVisual() {
  return (
    <svg
      viewBox="0 0 600 340"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect width="600" height="340" fill="#101010" />

      {/* Trading chart grid */}

      {Array.from({ length: 7 }).map((_, index) => (
        <path
          key={`h-${index}`}
          d={`M20 ${40 + index * 40}H580`}
          stroke="#252525"
        />
      ))}

      {Array.from({ length: 11 }).map((_, index) => (
        <path
          key={`v-${index}`}
          d={`M${20 + index * 55} 40V280`}
          stroke="#252525"
        />
      ))}

      {/* Illustrative EMA curves */}

      {[
        {
          d: "M20 250C130 240 185 205 270 185S440 105 565 65",
          color: "#BBBBBB",
        },
        {
          d: "M20 258C130 250 185 225 270 205S440 140 565 92",
          color: "#888888",
        },
        {
          d: "M20 266C130 260 185 240 270 225S440 175 565 127",
          color: "#666666",
        },
        {
          d: "M20 275C130 272 185 257 270 246S440 205 565 168",
          color: "#555555",
        },
        {
          d: "M20 283C130 280 185 272 270 264S440 240 565 207",
          color: "#444444",
        },
      ].map((line, index) => (
        <path
          key={index}
          d={line.d}
          fill="none"
          stroke={line.color}
          strokeWidth="1.5"
        />
      ))}

      {/* Illustrative candlesticks */}

      {CANDLE_DATA.map(([x, open, close, high, low], index) => {
        const bullish = close < open;

        return (
          <g key={index}>
            <path
              d={`M${x} ${high}V${low}`}
              stroke={bullish ? "#AAAAAA" : "#666666"}
            />

            <rect
              x={x - 5}
              y={Math.min(open, close)}
              width="10"
              height={Math.max(2, Math.abs(open - close))}
              fill={bullish ? "#BBBBBB" : "#555555"}
            />
          </g>
        );
      })}

      <text
        x="20"
        y="24"
        fill="#999999"
        fontSize="10"
        letterSpacing="1.5"
      >
        MARKET BEHAVIOR / RESEARCH CONCEPT
      </text>

      {[4, 20, 50, 100, 200].map((ema, index) => (
        <g key={ema}>
          <rect
            x={20 + index * 108}
            y="301"
            width="12"
            height="2"
            fill={["#DDD", "#AAA", "#888", "#666", "#444"][index]}
          />

          <text
            x={38 + index * 108}
            y="305"
            fontSize="9"
            fill="#999999"
          >
            EMA {ema}
          </text>
        </g>
      ))}

      <text
        x="580"
        y="328"
        fontSize="8"
        textAnchor="end"
        fill="#666666"
      >
        ILLUSTRATIVE DATA
      </text>
    </svg>
  );
}

/* ========================================
   Product Visual Renderer
======================================== */

function ProductVisual({ product }) {
  switch (product.visual) {
    case "dashboard":
      return <DashboardVisual />;

    case "security":
      return <SecurityVisual />;

    case "chat":
      return <ChatVisual />;

    case "network":
      return <NetworkVisual />;

    case "assistant":
      return <AssistantVisual />;

    case "trading":
      return <TradingVisual />;

    case "website":
    case "portfolio":
      return <WebsiteVisual product={product} />;

    default: {
      const Icon = product.icon || FiMonitor;

      return (
        <div className="flex h-full items-center justify-center">
          <Icon size={65} className="text-neutral-500" />
        </div>
      );
    }
  }
}

/* ========================================
   Product Categories
======================================== */

function ProductCategories({ categories }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {categories.map((category, index) => (
        <span
          key={category}
          className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-neutral-400"
        >
          {index > 0 && (
            <span className="text-neutral-600">/</span>
          )}

          {category}
        </span>
      ))}
    </div>
  );
}

/* ========================================
   Technology Labels
======================================== */

function TechnologyLabels({ technologies }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <span
          key={technology}
          className="
            border border-[#303030]
            px-2.5 py-1.5
            text-[11px] text-neutral-400
          "
        >
          {technology}
        </span>
      ))}
    </div>
  );
}

/* ========================================
   Product Item
======================================== */

function ProductItem({ product, reducedMotion }) {
  return (
    <motion.article
      layout={reducedMotion ? false : "position"}
      initial={
        reducedMotion ? false : { opacity: 0, y: 15 }
      }
      animate={{ opacity: 1, y: 0 }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: -10 }
      }
      transition={{
        duration: reducedMotion ? 0 : 0.35,
        ease: EASE,
      }}
      className="group min-w-0"
    >
      {/* Product artwork */}

      <div
        className="
          relative aspect-[16/10]
          overflow-hidden
          border border-[#292929]
          bg-[#101010]
          sm:aspect-[16/9]
        "
      >
        <div
          className="
            h-full w-full
            transition-transform duration-700
            ease-out group-hover:scale-[1.025]
            motion-reduce:transition-none
            motion-reduce:group-hover:scale-100
          "
        >
          <ProductVisual product={product} />
        </div>

        <span
          className="
            absolute bottom-3 left-3
            bg-[#090909]/90 px-2 py-1
            font-mono text-[8px]
            tracking-wider text-neutral-400
          "
        >
          ILLUSTRATIVE PREVIEW
        </span>
      </div>

      {/* Product information */}

      <div className="pt-5">
        <ProductCategories
          categories={product.categories}
        />

        <div className="mt-3 flex items-start justify-between gap-4">
          <h2
            className="
              font-['Space_Grotesk',sans-serif]
              text-[clamp(24px,3vw,38px)]
              font-medium leading-tight
              tracking-[-0.045em]
              text-[#F5F5F5]
            "
          >
            {product.name}
          </h2>

          {/* Show external link only if available */}

          {product.url && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${product.name} website`}
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-full border border-[#353535]
                text-neutral-400

                transition-colors duration-300
                hover:bg-[#F5F5F5]
                hover:text-[#090909]

                focus-visible:outline-2
                focus-visible:outline-offset-4
              "
            >
              <FiArrowUpRight size={19} />
            </a>
          )}
        </div>

        <p className="mt-2 text-xs text-neutral-500 sm:text-sm">
          {product.type}
        </p>

        <p
          className="
            mt-4 max-w-[650px]
            text-[14px] leading-[1.8]
            text-neutral-400
            sm:text-[15px]
          "
        >
          {product.description}
        </p>

        <TechnologyLabels
          technologies={product.technologies}
        />

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            {product.status}
          </span>

          {product.url && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center gap-2
                text-xs text-neutral-300
                transition-colors hover:text-white
                focus-visible:outline-2
              "
            >
              View project
              <FiArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ========================================
   Products Header
======================================== */

function ProductsHeader({ reducedMotion }) {
  return (
    <header className="pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pt-20">
      <motion.p
        {...getReveal(reducedMotion)}
        className="
          mb-5 font-mono text-[11px]
          uppercase tracking-[0.2em]
          text-neutral-400
        "
      >
        AETOSMIC / PRODUCTS
      </motion.p>

      <h1
        id="products-heading"
        className="
          overflow-hidden
          font-['Space_Grotesk',sans-serif]
          text-[clamp(40px,6vw,90px)]
          font-medium leading-[1.08]
          tracking-[-0.055em]
        "
      >
        <motion.span
          initial={
            reducedMotion ? false : { y: "105%" }
          }
          animate={{ y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.85,
            ease: EASE,
          }}
          className="block pb-2"
        >
          Built by AETOSMIC.
        </motion.span>
      </h1>
    </header>
  );
}

/* ========================================
   Product Filters
======================================== */

function ProductFilters({
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div
      role="group"
      aria-label="Filter products"
      className="
        flex flex-wrap items-center
        gap-x-7 gap-y-4
        border-b border-[#292929]
        pb-3
      "
    >
      {CATEGORIES.map((category) => {
        const active = activeCategory === category;

        const count =
          category === "All"
            ? PRODUCTS.length
            : PRODUCTS.filter((product) =>
                product.categories.includes(category)
              ).length;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={active}
            onClick={() => setActiveCategory(category)}
            className={`
              relative cursor-pointer
              pb-3 text-[13px]
              font-medium transition-colors
              duration-200 sm:text-[14px]

              focus-visible:outline-2
              focus-visible:outline-offset-4

              ${
                active
                  ? "text-[#F5F5F5]"
                  : "text-neutral-400 hover:text-white"
              }
            `}
          >
            {category === "All"
              ? "All products"
              : category === "AI"
                ? "Artificial Intelligence"
                : category}

            <sup className="ml-1.5 font-mono text-[9px] text-neutral-500">
              {String(count).padStart(2, "0")}
            </sup>

            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-[#F5F5F5]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ========================================
   Product Collection
======================================== */

function ProductCollection({ reducedMotion }) {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((product) =>
          product.categories.includes(activeCategory)
        );

  return (
    <section
      aria-label="Product catalogue"
      className="pb-14 sm:pb-20"
    >
      <ProductFilters
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <p
        aria-live="polite"
        className="mt-5 font-mono text-[10px] uppercase tracking-widest text-neutral-500"
      >
        {String(filteredProducts.length).padStart(2, "0")}{" "}
        Products / Projects
      </p>

      <motion.div
        className="
          mt-8 grid grid-cols-1
          gap-x-8 gap-y-12
          md:grid-cols-2
          lg:gap-x-12 lg:gap-y-16
        "
      >
        <AnimatePresence
          mode="popLayout"
          initial={false}
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout={reducedMotion ? false : "position"}
              className="min-w-0"
              exit={{ opacity: 0 }}
            >
              <ProductItem
                product={product}
                reducedMotion={reducedMotion}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ========================================
   Imagined Product Item
======================================== */

function ImaginedProductItem({
  product,
  reducedMotion,
  index,
}) {
  return (
    <motion.article
      {...getReveal(reducedMotion, index * 0.12)}
      className="group min-w-0"
    >
      <div className="relative aspect-[16/9] overflow-hidden border border-[#292929] bg-[#101010]">
        <div
          className="
            h-full w-full
            transition-transform duration-700
            group-hover:scale-[1.025]
            motion-reduce:transition-none
            motion-reduce:group-hover:scale-100
          "
        >
          <ProductVisual product={product} />
        </div>

        {/* Development status */}

        <div
          className="
            absolute left-4 top-4
            flex items-center gap-2
            border border-[#353535]
            bg-[#090909]/90
            px-3 py-2
          "
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />

          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-300">
            Ongoing
          </span>
        </div>
      </div>

      <div className="pt-6">
        <ProductCategories
          categories={product.categories}
        />

        <h3
          className="
            mt-3
            font-['Space_Grotesk',sans-serif]
            text-[clamp(26px,3.5vw,44px)]
            font-medium leading-tight
            tracking-[-0.045em]
          "
        >
          {product.name}
        </h3>

        <p className="mt-2 text-sm text-neutral-500">
          {product.type}
        </p>

        <p className="mt-4 text-[14px] leading-[1.8] text-neutral-400 sm:text-[16px]">
          {product.description}
        </p>

        {/* Intended product capabilities */}

        <div className="mt-6 border-t border-[#252525] pt-5">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            Intended Capabilities
          </p>

          <ul className="space-y-3">
            {product.capabilities.map((capability) => (
              <li
                key={capability}
                className="
                  flex items-start gap-3
                  text-[13px] leading-relaxed
                  text-neutral-400 sm:text-[14px]
                "
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-1 w-1 shrink-0 bg-neutral-500"
                />

                {capability}
              </li>
            ))}
          </ul>
        </div>

        <TechnologyLabels
          technologies={product.technologies}
        />

        <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
          Concept / In Development
        </p>
      </div>
    </motion.article>
  );
}

/* ========================================
   Imagined Products Collection
======================================== */

function ImaginedProducts({ reducedMotion }) {
  return (
    <section
      aria-labelledby="imagined-heading"
      className="border-t border-[#292929] py-12 sm:py-16 lg:py-20"
    >
      <motion.div {...getReveal(reducedMotion)}>
        <div className="mb-4 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />

          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
            Ongoing Development
          </span>
        </div>

        <h2
          id="imagined-heading"
          className="
            font-['Space_Grotesk',sans-serif]
            text-[clamp(34px,5vw,72px)]
            font-medium leading-[1.1]
            tracking-[-0.05em]
          "
        >
          Imagined products.
        </h2>

        <p className="mt-3 text-sm text-neutral-400">
          Concepts currently being explored and developed.
        </p>
      </motion.div>

      <div
        className="
          mt-9 grid grid-cols-1
          gap-x-8 gap-y-12
          md:grid-cols-2
          lg:gap-x-12
        "
      >
        {IMAGINED_PRODUCTS.map((product, index) => (
          <ImaginedProductItem
            key={product.id}
            product={product}
            index={index}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}

/* ========================================
   Main Products Page
======================================== */

export default function Products() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-labelledby="products-heading"
      className="w-full bg-[#090909] text-[#F5F5F5]"
    >
      <div
        className="
          mx-auto w-full max-w-[1600px]
          px-5 sm:px-8
          lg:px-16 xl:px-20
        "
      >
        <ProductsHeader
          reducedMotion={reducedMotion}
        />

        <ProductCollection
          reducedMotion={reducedMotion}
        />

        <ImaginedProducts
          reducedMotion={reducedMotion}
        />
      </div>
    </div>
  );
}
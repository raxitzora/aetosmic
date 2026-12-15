import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Link, useLocation } from "react-router-dom";

import {
  FiArrowUpRight,
  FiChevronDown,
  FiPlus,
  FiMinus,
  FiMenu,
  FiX,
  FiCode,
  FiShield,
  FiCpu,
  FiPenTool,
  FiLayers,
  FiTerminal,
  FiUsers,
  FiGlobe,
  FiTrendingUp,
  FiCompass,
  FiGrid,
} from "react-icons/fi";

import "@fontsource-variable/manrope";

import { navigation } from "./navbarData";

/* ========================================
   Configuration
======================================== */

const SCROLL_THRESHOLD = 60;

const MENU_WIDTHS = {
  company: "w-[420px]",
  solutions: "w-[540px]",
  products: "w-[420px]",
  research: "w-[520px]",
};

const LINK_ICONS = {
  "/company/about": FiGrid,
  "/company/leadership": FiUsers,

  "/solutions/custom-software": FiCode,
  "/solutions/cybersecurity": FiShield,
  "/solutions/ai": FiCpu,
  "/solutions/design-engineering": FiPenTool,

  "/products": FiLayers,
  "/products/developer-tools": FiTerminal,

  "/research": FiCompass,
  "/research/engineering": FiCode,
  "/research/ai": FiCpu,
  "/research/social-impact": FiGlobe,
  "/research/stock-market": FiTrendingUp,
};

const METALLIC_GRADIENT =
  "linear-gradient(180deg, #F2F5F6 0%, #D5DFE3 40%, #A0ADB5 100%)";

/* ========================================
   Animated Brand
======================================== */

const Brand = memo(function Brand({
  onClick,
  isScrolled,
}) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="AETOSMIC — Home"
      className="
        inline-flex w-fit shrink-0 items-center
        rounded-sm outline-none

        focus-visible:ring-2
        focus-visible:ring-[#B2E2EB]
      "
    >
      <span
        aria-hidden="true"
        className="
          relative inline-flex items-center
          whitespace-nowrap select-none

          text-[23px] font-extrabold
          leading-none tracking-[-0.045em]

          text-[#E3E8EB]

          sm:text-[26px]
          lg:text-[27px]
          xl:text-[29px]
        "
      >
        {/* Animated first letter A */}

        <span
          className={`
            relative inline-flex h-[1em]
            shrink-0 items-center justify-center

            transition-[width] duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]

            motion-reduce:transition-none

            ${
              isScrolled
                ? "w-[42px] sm:w-[46px] lg:w-[50px]"
                : "w-[0.72em]"
            }
          `}
        >
          <span
            className={`
              block

              transition-[opacity,scale,translate]
              duration-300

              motion-reduce:transition-none

              ${
                isScrolled
                  ? "-translate-y-1 scale-50 opacity-0"
                  : "translate-y-0 scale-100 opacity-100"
              }
            `}
          >
            A
          </span>

          {/* AETOSMIC emblem */}

          <img
            src={`${import.meta.env.BASE_URL}logo.jpeg`}
            alt=""
            width={54}
            height={54}
            decoding="async"
            draggable={false}
            className={`
              pointer-events-none absolute
              left-1/2 top-1/2

              h-[42px] w-[42px]
              sm:h-[48px] sm:w-[48px]
              lg:h-[52px] lg:w-[52px]

              max-w-none object-contain
              select-none mix-blend-screen

              -translate-x-1/2
              -translate-y-1/2

              transition-[opacity,scale,rotate]
              duration-500
              ease-[cubic-bezier(0.22,1,0.36,1)]

              motion-reduce:transition-none

              ${
                isScrolled
                  ? "scale-100 rotate-0 opacity-100"
                  : "scale-50 -rotate-30 opacity-0"
              }
            `}
          />
        </span>

        {/* Remaining wordmark */}

        <span className="relative inline-flex shrink-0 items-center">

          <span
            className={`
              block text-[#E3E8EB]

              transition-opacity duration-300
              motion-reduce:transition-none

              ${
                isScrolled
                  ? "opacity-0"
                  : "opacity-100"
              }
            `}
          >
            ETOSMIC
          </span>

          {/* Silver typography */}

          <span
            style={{
              backgroundImage: METALLIC_GRADIENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
            className={`
              pointer-events-none absolute
              inset-0 block text-transparent

              transition-opacity duration-500
              motion-reduce:transition-none

              ${
                isScrolled
                  ? "opacity-100"
                  : "opacity-0"
              }
            `}
          >
            ETOSMIC
          </span>

          {/* Upper accent line */}

          <span
            className={`
              pointer-events-none absolute
              -left-0.5 -right-0.5 -top-1

              h-px origin-left
              bg-[#A9DCE6]/70

              transition-[scale,opacity]
              duration-500

              motion-reduce:transition-none
              motion-reduce:delay-0

              ${
                isScrolled
                  ? "scale-x-100 opacity-100 delay-100"
                  : "scale-x-0 opacity-0"
              }
            `}
          />

          {/* Lower accent line */}

          <span
            className={`
              pointer-events-none absolute
              -left-0.5 -right-0.5 -bottom-1

              h-px origin-right
              bg-[#A9DCE6]/70

              transition-[scale,opacity]
              duration-500

              motion-reduce:transition-none
              motion-reduce:delay-0

              ${
                isScrolled
                  ? "scale-x-100 opacity-100 delay-150"
                  : "scale-x-0 opacity-0"
              }
            `}
          />
        </span>
      </span>
    </Link>
  );
});

/* ========================================
   Contact Button
======================================== */

const ContactButton = memo(function ContactButton({
  onClick,
  className = "",
}) {
  return (
    <Link
      to="/contact"
      onClick={onClick}
      className={`
        group inline-flex shrink-0
        items-center justify-center gap-3

        min-h-10 rounded-full
        border border-[#A9DCE6]/60

        px-5 py-2.5

        text-[13px] font-medium
        text-[#F2F5F6]

        transition-colors duration-200

        hover:border-[#B2E2EB]
        hover:bg-[#B2E2EB]
        hover:text-[#101619]

        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#B2E2EB]

        ${className}
      `}
    >
      Contact us

      <FiArrowUpRight
        size={16}
        aria-hidden="true"
        className="
          transition-transform duration-200

          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5

          motion-reduce:transition-none
          motion-reduce:translate-0
        "
      />
    </Link>
  );
});

/* ========================================
   Navigation Card
======================================== */

function NavigationCard({
  link,
  pathname,
  onClick,
}) {
  const Icon =
    LINK_ICONS[link.path] || FiArrowUpRight;

  const isCurrentPage =
    pathname === link.path;

  return (
    <Link
      to={link.path}
      onClick={onClick}
      aria-current={
        isCurrentPage ? "page" : undefined
      }
      className={`
        group flex min-w-0 items-start
        gap-3 rounded-lg border p-3

        transition-colors duration-200

        hover:border-[#35474E]
        hover:bg-[#20292E]

        focus-visible:outline-2
        focus-visible:outline-[#B2E2EB]

        ${
          isCurrentPage
            ? "border-[#35474E] bg-[#20292E]"
            : "border-transparent"
        }
      `}
    >
      {/* Navigation icon */}

      <span
        className="
          flex h-9 w-9 shrink-0
          items-center justify-center

          rounded-md
          bg-[#20292E]
          text-[#A9DCE6]

          transition-colors duration-200

          group-hover:bg-[#B2E2EB]
          group-hover:text-[#101619]
        "
      >
        <Icon
          size={18}
          aria-hidden="true"
        />
      </span>

      {/* Navigation content */}

      <span className="min-w-0 flex-1">
        <span
          className="
            block text-[13px] font-semibold
            text-[#E3E8EB]

            transition-colors duration-200
            group-hover:text-[#B2E2EB]
          "
        >
          {link.title}
        </span>

        {link.description && (
          <span
            className="
              mt-1 block
              text-[11px] leading-relaxed
              text-[#A1ADB3]
            "
          >
            {link.description}
          </span>
        )}
      </span>

      <FiArrowUpRight
        size={14}
        aria-hidden="true"
        className="
          mt-1 shrink-0

          text-[#A9DCE6]
          opacity-0 translate-y-1

          transition-[opacity,translate]
          duration-200

          group-hover:opacity-100
          group-hover:translate-y-0

          group-focus-visible:opacity-100

          motion-reduce:transition-none
          motion-reduce:translate-0
        "
      />
    </Link>
  );
}

/* ========================================
   Desktop Dropdown
======================================== */

function DropdownPanel({
  item,
  pathname,
  onClose,
}) {
  return (
    <div
      id={`desktop-${item.id}`}
      className={`
        absolute left-1/2 top-full z-50

        -translate-x-1/2 pt-2

        max-w-[calc(100vw-32px)]

        ${MENU_WIDTHS[item.id] || "w-[420px]"}
      `}
    >
      <div
        className="
          max-h-[calc(100dvh-92px)]
          overflow-y-auto overscroll-contain

          rounded-xl
          border border-[#29363C]

          bg-[#141B1F] p-2

          shadow-xl shadow-black/25

          transition-opacity duration-200
          motion-safe:starting:opacity-0
          motion-reduce:transition-none
        "
      >
        {/* Section heading */}

        <div
          className="
            border-b border-[#29363C]
            px-3 pb-3 pt-2
          "
        >
          <div className="flex items-center gap-2">
            <span
              className="
                h-1.5 w-1.5 rounded-full
                bg-[#A9DCE6]
              "
            />

            <p
              className="
                text-[13px] font-semibold
                text-[#E3E8EB]
              "
            >
              {item.title}
            </p>
          </div>

          {item.description && (
            <p
              className="
                mt-1 text-[11px]
                leading-relaxed
                text-[#A1ADB3]
              "
            >
              {item.description}
            </p>
          )}
        </div>

        {/* Dropdown links */}

        <div className="grid grid-cols-2 gap-1 pt-2">
          {item.links.map((link) => (
            <NavigationCard
              key={link.path}
              link={link}
              pathname={pathname}
              onClick={onClose}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ========================================
   Desktop Navigation
======================================== */

const DesktopNavigation = memo(
  function DesktopNavigation({
    activeMenu,
    setActiveMenu,
    pathname,
    onClose,
  }) {
    const navRef = useRef(null);

    function handleEscape(event) {
      if (
        event.key !== "Escape" ||
        !activeMenu
      ) {
        return;
      }

      event.stopPropagation();

      const trigger =
        navRef.current?.querySelector(
          `[data-menu="${activeMenu}"]`
        );

      onClose();
      trigger?.focus();
    }

    return (
      <nav
        ref={navRef}
        aria-label="Primary navigation"

        onPointerLeave={(event) => {
          if (
            event.pointerType === "mouse" &&
            !navRef.current?.contains(
              document.activeElement
            )
          ) {
            onClose();
          }
        }}

        onBlur={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            onClose();
          }
        }}

        onKeyDown={handleEscape}

        className="
          relative hidden h-full
          lg:flex lg:items-center
        "
      >
        <ul className="flex h-full items-center gap-2 xl:gap-4">
          {navigation.map((item) => {
            const isOpen =
              activeMenu === item.id;

            const isCurrentSection =
              item.links.some(
                (link) => link.path === pathname
              );

            return (
              <li
                key={item.id}
                className="flex h-full items-center"

                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse"
                  ) {
                    setActiveMenu(item.id);
                  }
                }}
              >
                <button
                  type="button"
                  data-menu={item.id}

                  aria-expanded={isOpen}

                  aria-controls={
                    isOpen
                      ? `desktop-${item.id}`
                      : undefined
                  }

                  onClick={(event) => {
                    const usesMouse =
                      event.detail !== 0 &&
                      window.matchMedia(
                        "(hover: hover) and (pointer: fine)"
                      ).matches;

                    setActiveMenu((previous) =>
                      usesMouse
                        ? item.id
                        : previous === item.id
                          ? null
                          : item.id
                    );
                  }}

                  className={`
                    group relative inline-flex
                    cursor-pointer items-center
                    gap-1.5 whitespace-nowrap

                    rounded-md px-3 py-2.5

                    text-[13px] font-medium
                    xl:text-[14px]

                    outline-none

                    transition-colors duration-200

                    focus-visible:ring-1
                    focus-visible:ring-[#B2E2EB]

                    ${
                      isOpen
                        ? "text-[#B2E2EB]"
                        : isCurrentSection
                          ? "text-[#F2F5F6]"
                          : "text-[#C1CBD0] hover:text-[#B2E2EB]"
                    }
                  `}
                >
                  {item.title}

                  <FiChevronDown
                    size={13}
                    aria-hidden="true"
                    className={`
                      transition-[rotate,color]
                      duration-200

                      motion-reduce:transition-none

                      ${
                        isOpen
                          ? "rotate-180 text-[#B2E2EB]"
                          : "text-[#87959C]"
                      }
                    `}
                  />
                </button>

                {/* Render only open dropdown */}

                {isOpen && (
                  <DropdownPanel
                    item={item}
                    pathname={pathname}
                    onClose={onClose}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }
);

/* ========================================
   Mobile Navigation
======================================== */

function MobileNavigation({
  isOpen,
  activeMenu,
  onToggle,
  onClose,
  pathname,
}) {
  if (!isOpen) return null;

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className="
        absolute left-0 top-full z-50
        w-full

        border-b border-[#29363C]
        bg-[#101619]

        transition-opacity duration-200
        motion-safe:starting:opacity-0
        motion-reduce:transition-none

        lg:hidden
      "
    >
      <div
        className="
          max-h-[calc(100dvh-69px)]
          overflow-y-auto overscroll-contain

          px-5 pb-6 pt-2
          sm:px-8
        "
      >
        <ul>
          {navigation.map((item) => {
            const isActive =
              activeMenu === item.id;

            return (
              <li
                key={item.id}
                className="border-b border-[#29363C]"
              >
                {/* Mobile section trigger */}

                <button
                  type="button"

                  aria-expanded={isActive}

                  aria-controls={
                    isActive
                      ? `mobile-${item.id}`
                      : undefined
                  }

                  onClick={() => onToggle(item.id)}

                  className={`
                    flex min-h-14 w-full
                    cursor-pointer items-center
                    justify-between gap-3

                    py-4 text-left

                    text-[16px] font-medium

                    transition-colors duration-200

                    focus-visible:outline-2
                    focus-visible:outline-[#B2E2EB]

                    ${
                      isActive
                        ? "text-[#B2E2EB]"
                        : "text-[#E3E8EB]"
                    }
                  `}
                >
                  <span>{item.title}</span>

                  {isActive ? (
                    <FiMinus
                      size={18}
                      aria-hidden="true"
                    />
                  ) : (
                    <FiPlus
                      size={18}
                      aria-hidden="true"
                    />
                  )}
                </button>

                {/* Mobile navigation links */}

                {isActive && (
                  <div
                    id={`mobile-${item.id}`}
                    className="space-y-1 pb-3"
                  >
                    {item.links.map((link) => (
                      <NavigationCard
                        key={link.path}
                        link={link}
                        pathname={pathname}
                        onClick={onClose}
                      />
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <ContactButton
          onClick={onClose}
          className="mt-6 min-h-11 w-full"
        />
      </div>
    </nav>
  );
}

/* ========================================
   Scroll Detection
======================================== */

function useNavbarScroll() {
  const [isScrolled, setIsScrolled] =
    useState(false);

  useEffect(() => {
    let previousState;
    let frameId = null;

    function updateScrollState() {
      const nextState =
        window.scrollY > SCROLL_THRESHOLD;

      if (nextState !== previousState) {
        previousState = nextState;
        setIsScrolled(nextState);
      }
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(
        () => {
          frameId = null;
          updateScrollState();
        }
      );
    }

    updateScrollState();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return isScrolled;
}

/* ========================================
   Main Navbar
======================================== */

export default function Navbar() {
  const isScrolled = useNavbarScroll();

  const [activeMenu, setActiveMenu] =
    useState(null);

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [
    mobileActiveMenu,
    setMobileActiveMenu,
  ] = useState(null);

  const navbarRef = useRef(null);
  const mobileTriggerRef = useRef(null);

  const { pathname } = useLocation();

  /* Close all menus */

  const closeMenus = useCallback(() => {
    setActiveMenu(null);
    setMobileMenu(false);
    setMobileActiveMenu(null);
  }, []);

  /* Toggle mobile accordion */

  const toggleMobileSection = useCallback(
    (id) => {
      setMobileActiveMenu((previous) =>
        previous === id ? null : id
      );
    },
    []
  );

  /* Close menus on route change */

  useEffect(() => {
    closeMenus();
  }, [pathname, closeMenus]);

  /* Outside click and Escape */

  useEffect(() => {
    if (!activeMenu && !mobileMenu) return;

    function handleOutsideClick(event) {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        closeMenus();
      }
    }

    function handleEscape(event) {
      if (event.key !== "Escape") return;

      if (mobileMenu) {
        mobileTriggerRef.current?.focus();
      } else if (activeMenu) {
        navbarRef.current
          ?.querySelector(
            `[data-menu="${activeMenu}"]`
          )
          ?.focus();
      }

      closeMenus();
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [activeMenu, mobileMenu, closeMenus]);

  /* Responsive breakpoint */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    media.addEventListener(
      "change",
      closeMenus
    );

    return () => {
      media.removeEventListener(
        "change",
        closeMenus
      );
    };
  }, [closeMenus]);

  return (
    <header
      ref={navbarRef}
      data-aetosmic-navbar

      className={`
        sticky top-0 z-50 w-full
        border-b

        font-['Manrope_Variable',sans-serif]
        text-[#F2F5F6]

        transition-colors duration-300

        ${
          isScrolled ||
          activeMenu ||
          mobileMenu
            ? "border-[#29363C] bg-[#101619]"
            : "border-transparent bg-[#101619]"
        }
      `}
    >
      <div
        className="
          mx-auto grid

          h-[68px] lg:h-[76px]

          w-full max-w-[1800px]

          grid-cols-[minmax(0,1fr)_auto]

          items-center gap-3

          px-5 sm:px-8

          lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]

          lg:px-12 lg:gap-4

          xl:px-16
        "
      >
        {/* Left — AETOSMIC brand */}

        <div className="flex min-w-0 items-center">
          <Brand
            onClick={closeMenus}
            isScrolled={isScrolled}
          />
        </div>

        {/* Center — Desktop navigation */}

        <DesktopNavigation
          activeMenu={activeMenu}
          setActiveMenu={setActiveMenu}
          pathname={pathname}
          onClose={closeMenus}
        />

        {/* Right — Contact */}

        <div className="hidden justify-end lg:flex">
          <ContactButton
            onClick={closeMenus}
          />
        </div>

        {/* Mobile toggle */}

        <button
          ref={mobileTriggerRef}
          type="button"

          aria-label={
            mobileMenu
              ? "Close navigation"
              : "Open navigation"
          }

          aria-expanded={mobileMenu}

          aria-controls={
            mobileMenu
              ? "mobile-navigation"
              : undefined
          }

          onClick={() => {
            setActiveMenu(null);
            setMobileActiveMenu(null);

            setMobileMenu(
              (previous) => !previous
            );
          }}

          className={`
            flex h-11 w-11 shrink-0
            cursor-pointer items-center
            justify-center rounded-md

            transition-colors duration-200

            focus-visible:outline-2
            focus-visible:outline-[#B2E2EB]

            lg:hidden

            ${
              mobileMenu
                ? "bg-[#20292E] text-[#B2E2EB]"
                : "text-[#E3E8EB] hover:bg-[#20292E]"
            }
          `}
        >
          {mobileMenu ? (
            <FiX
              size={23}
              aria-hidden="true"
            />
          ) : (
            <FiMenu
              size={23}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {/* Mobile navigation */}

      <MobileNavigation
        isOpen={mobileMenu}
        activeMenu={mobileActiveMenu}
        onToggle={toggleMobileSection}
        onClose={closeMenus}
        pathname={pathname}
      />
    </header>
  );
}
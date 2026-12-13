import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ArrowUpRight, Menu, X } from "lucide-react";

import "@fontsource/space-grotesk/700.css";

import { navigation } from "./navbarData";

const SCROLL_THRESHOLD = 60;



/* --------------------------------
   Animated Brand
-------------------------------- */

function Brand({ onClick, isScrolled }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="AETOSMIC — Home"
      className="
        inline-flex shrink-0 items-center
        rounded-sm outline-none
        focus-visible:ring-2
        focus-visible:ring-white/70
      "
    >
      <span
        aria-hidden="true"
        className="
          inline-flex items-center
          font-['Space_Grotesk',sans-serif]
          text-[27px] font-bold
          leading-none tracking-[-1.5px]
          text-white
          sm:text-[32px]
        "
      >
        <span>AET</span>

        {/* Animated O and Logo */}
        <span className="relative inline-flex items-center justify-center">

          {/* Original letter O */}
          <span
            className={`
              block
              transition-[opacity,transform]
              duration-500
              ease-[cubic-bezier(0.22,1,0.36,1)]
              motion-reduce:transition-none
              ${
                isScrolled
                  ? "scale-50 opacity-0"
                  : "scale-100 opacity-100"
              }
            `}
          >
            O
          </span>

          {/* Logo appears on scroll */}
          <img
            src={`${import.meta.env.BASE_URL}favicon.jpg`}
            alt=""
            draggable={false}
            width={42}
            height={42}
            className={`
              pointer-events-none absolute
              left-1/2 top-1/2
              h-[27px] w-[27px]
              -translate-x-1/2 -translate-y-1/2
              select-none rounded-full
              object-contain mix-blend-screen
              sm:h-[32px] sm:w-[32px]

              transition-[opacity,scale,rotate]
              duration-500
              ease-[cubic-bezier(0.22,1,0.36,1)]
              motion-reduce:transition-none

              ${
                isScrolled
                  ? "scale-100 rotate-0 opacity-100"
                  : "scale-50 -rotate-45 opacity-0"
              }
            `}
          />
        </span>

        <span>SMIC</span>
      </span>
    </Link>
  );
}
/* --------------------------------
   Contact Button
-------------------------------- */

function ContactButton({
  onClick,
  className = "",
}) {
  return (
    <Link
      to="/contact"
      onClick={onClick}
      className={`
        group inline-flex items-center
        justify-center gap-3
        rounded-md bg-[#F5F5F5]
        px-4 py-2.5
        text-[13px] font-semibold
        text-[#090909]
        transition-colors duration-200
        hover:bg-[#D4D4D4]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
        ${className}
      `}
    >
      Contact us

      <ArrowUpRight
        size={15}
        strokeWidth={1.6}
        aria-hidden="true"
        className="
          transition-transform duration-200
          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5
          motion-reduce:transform-none
        "
      />
    </Link>
  );
}

/* --------------------------------
   Desktop Dropdown
-------------------------------- */

function DesktopDropdown({
  item,
  isOpen,
  onOpen,
  onClose,
  onToggle,
}) {
  const triggerRef = useRef(null);

  return (
    <li
      className="relative flex h-full items-center"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.stopPropagation();
          onClose();
          triggerRef.current?.focus();
        }
      }}
    >
      {/* Navigation trigger */}

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`desktop-${item.id}`}
        onClick={(event) => {
          // Keyboard and touch activation.
          // Mouse users already open through hover.
          if (
            event.detail === 0 ||
            !window.matchMedia("(hover: hover) and (pointer: fine)").matches
          ) {
            onToggle();
          } else {
            onOpen();
          }
        }}
        className={`
          flex h-full cursor-pointer
          items-center gap-1.5
          whitespace-nowrap
          rounded-sm text-[14px]
          font-medium outline-none
          transition-colors duration-200
          focus-visible:ring-1
          focus-visible:ring-white/60
          ${
            isOpen
              ? "text-white"
              : "text-[#A1A1A1] hover:text-white"
          }
        `}
      >
        {item.title}

        <ChevronDown
          size={13}
          strokeWidth={1.5}
          aria-hidden="true"
          className={`
            transition-transform duration-200
            motion-reduce:transition-none
            ${isOpen ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* Compact dropdown */}
      {/* Padding creates a hover bridge */}

      <div
        id={`desktop-${item.id}`}
        inert={!isOpen}
        className={`
          absolute left-1/2 top-full z-50
          w-[230px] -translate-x-1/2
          pt-2
          transition-[opacity,transform,visibility]
          duration-200
          motion-reduce:transition-none
          ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible pointer-events-none translate-y-2 opacity-0"
          }
        `}
      >
        <ul
          className="
            space-y-0.5 rounded-xl
            border border-[#262626]
            bg-[#111111] p-1.5
            shadow-[0_12px_40px_rgba(0,0,0,0.4)]
          "
        >
          {item.links.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                onClick={onClose}
                className="
                  group flex items-center
                  justify-between gap-3
                  rounded-lg px-3 py-3
                  text-[13px] font-medium
                  text-[#B5B5B5]
                  outline-none
                  transition-colors duration-200
                  hover:bg-[#1C1C1C]
                  hover:text-white
                  focus-visible:bg-[#1C1C1C]
                  focus-visible:text-white
                "
              >
                <span>{link.title}</span>

                <ArrowUpRight
                  size={14}
                  strokeWidth={1.4}
                  aria-hidden="true"
                  className="
                    shrink-0 text-[#666666]
                    transition-all duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    group-hover:text-white
                    motion-reduce:transform-none
                  "
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/* --------------------------------
   Mobile Navigation
-------------------------------- */

function MobileNavigation({
  isOpen,
  activeMenu,
  onToggle,
  onClose,
}) {
  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      inert={!isOpen}
      className={`
        absolute left-0 top-full
        w-full overflow-hidden
        border-b border-[#242424]
        bg-[#090909]
        transition-[opacity,transform,visibility]
        duration-300
        motion-reduce:transition-none
        lg:hidden
        ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-3 opacity-0"
        }
      `}
    >
      <div
        className="
          max-h-[calc(100dvh-76px)]
          overflow-y-auto overscroll-contain
          px-5 pb-6 pt-2 sm:px-8
        "
      >
        <ul>
          {navigation.map((item) => {
            const isActive = activeMenu === item.id;

            return (
              <li
                key={item.id}
                className="border-b border-[#202020]"
              >
                {/* Mobile accordion trigger */}

                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`mobile-${item.id}`}
                  onClick={() => onToggle(item.id)}
                  className={`
                    flex w-full cursor-pointer
                    items-center justify-between
                    py-5 text-left
                    text-[20px] font-medium
                    tracking-tight
                    transition-colors duration-200
                    ${
                      isActive
                        ? "text-white"
                        : "text-[#A1A1A1]"
                    }
                  `}
                >
                  {item.title}

                  <ChevronDown
                    size={19}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`
                      transition-transform duration-300
                      motion-reduce:transition-none
                      ${isActive ? "rotate-180" : ""}
                    `}
                  />
                </button>

                {/* Accordion content */}

                <div
                  id={`mobile-${item.id}`}
                  inert={!isActive}
                  className={`
                    grid
                    transition-[grid-template-rows,opacity]
                    duration-300
                    motion-reduce:transition-none
                    ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-1 pb-4">
                      {item.links.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            onClick={onClose}
                            className="
                              flex items-center
                              justify-between
                              rounded-md px-3 py-3
                              text-[14px]
                              text-[#B5B5B5]
                              transition-colors
                              hover:bg-[#151515]
                              hover:text-white
                            "
                          >
                            {link.title}

                            <ArrowUpRight
                              size={15}
                              strokeWidth={1.4}
                              aria-hidden="true"
                              className="text-[#777777]"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <ContactButton
          onClick={onClose}
          className="mt-6 w-full py-3.5"
        />
      </div>
    </nav>
  );
}

/* --------------------------------
   Main Navbar
-------------------------------- */

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navbarRef = useRef(null);
  const mobileTriggerRef = useRef(null);

  const location = useLocation();

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileMenu(false);
  };

  const toggleMenu = (id) => {
    setActiveMenu((previous) =>
      previous === id ? null : id
    );
  };

  /* Scroll detection */

  useEffect(() => {
    const handleScroll = () => {
      const nextState =
        window.scrollY > SCROLL_THRESHOLD;

      setIsScrolled((previous) =>
        previous === nextState
          ? previous
          : nextState
      );
    };

    handleScroll();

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
    };
  }, []);

  /* Close menus on route change */

  useEffect(() => {
    setActiveMenu(null);
    setMobileMenu(false);
  }, [location.pathname]);

  /* Outside interaction */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setActiveMenu(null);
        setMobileMenu(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  /* Escape key */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;

      setActiveMenu(null);
      setMobileMenu(false);

      if (mobileMenu) {
        mobileTriggerRef.current?.focus();
      }
    };

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [mobileMenu]);

  /* Reset menus when switching viewport */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    const handleResize = () => {
      setMobileMenu(false);
      setActiveMenu(null);
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  return (
    <header
      ref={navbarRef}
      className={`
        sticky top-0 z-50 w-full
        border-b bg-[#090909]
        text-white
        transition-colors duration-300
        ${
          isScrolled || mobileMenu
            ? "border-[#242424]"
            : "border-transparent"
        }
      `}
    >
      <div
        className="
          mx-auto grid h-[76px]
          max-w-[1600px]
          grid-cols-[1fr_auto]
          items-center gap-4
          px-5 sm:px-8
          lg:grid-cols-[1fr_auto_1fr]
          lg:px-12 xl:px-16
        "
      >
        {/* Left — Brand */}

        <div className="flex items-center">
<Brand
  onClick={closeMenus}
  isScrolled={isScrolled}
/>        </div>

        {/* Center — Desktop Navigation */}

        <nav
          aria-label="Primary navigation"
          className="hidden h-full lg:block"
        >
          <ul className="flex h-full items-center gap-8 xl:gap-10">
            {navigation.map((item) => (
              <DesktopDropdown
                key={item.id}
                item={item}
                isOpen={activeMenu === item.id}
                onOpen={() => setActiveMenu(item.id)}
                onClose={() =>
                  setActiveMenu((previous) =>
                    previous === item.id
                      ? null
                      : previous
                  )
                }
                onToggle={() => toggleMenu(item.id)}
              />
            ))}
          </ul>
        </nav>

        {/* Right — Desktop Contact */}

        <div className="hidden justify-end lg:flex">
          <ContactButton onClick={closeMenus} />
        </div>

        {/* Right — Mobile Toggle */}

        <button
          ref={mobileTriggerRef}
          type="button"
          aria-label={
            mobileMenu
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={mobileMenu}
          aria-controls="mobile-navigation"
          onClick={() => {
            setActiveMenu(null);
            setMobileMenu((previous) => !previous);
          }}
          className="
            flex h-11 w-11 cursor-pointer
            items-center justify-center
            rounded-md text-white
            transition-colors duration-200
            hover:bg-[#171717]
            focus-visible:outline
            focus-visible:outline-white
            lg:hidden
          "
        >
          {mobileMenu ? (
            <X
              size={25}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ) : (
            <Menu
              size={25}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {/* Mobile navigation */}

      <MobileNavigation
        isOpen={mobileMenu}
        activeMenu={activeMenu}
        onToggle={toggleMenu}
        onClose={closeMenus}
      />
    </header>
  );
}
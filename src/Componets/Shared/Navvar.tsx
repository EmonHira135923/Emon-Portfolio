"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub, FaBars, FaTimes } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import NavLink from "./NavLink";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/#video-resume", label: "Video Resume" },
  { href: "/#coding-stats", label: "Coding Stats" },
  { href: "/contact", label: "Contact" },
];

const ABOUT_LINKS = [
  { href: "/about#skills", label: "Skills" },
  { href: "/about#education", label: "Education" },
  { href: "/about#experience", label: "Experience" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const pathname = usePathname();
  const desktopAboutToggleRef = useRef<HTMLButtonElement>(null);
  const mobileAboutToggleRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    setIsAboutOpen(false);
  };
  const isAboutActive =
    pathname === "/about" || pathname.startsWith("/about/");

  const handleDesktopAboutKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === "Escape") {
      setIsAboutOpen(false);
      desktopAboutToggleRef.current?.focus();
    }
  };

  const handleMobileAboutKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === "Escape") {
      setIsAboutOpen(false);
      mobileAboutToggleRef.current?.focus();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/5 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent pointer-events-none" />

      {/* Glass layer */}
      <div
        className={`absolute inset-0 transition-all duration-300 border-b border-white/[0.06] shadow-[0_8px_40px_rgba(0,0,0,0.5)] ${isOpen ? "bg-[#050508]" : "bg-[#050508]/80 backdrop-blur-2xl"}`}
      />

      {/* ── Desktop + Tablet nav bar ── */}
      <nav className="relative z-10 flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-3 sm:py-3.5 md:py-4 max-w-[1400px] mx-auto">
        {/* Logo */}
        <Link
          href="/"
          onClick={close}
          className="group flex items-baseline flex-shrink-0"
        >
          <span className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-black tracking-tighter text-white/90 group-hover:text-white transition-colors duration-200">
            Emon
          </span>
          <span className="text-lg sm:text-xl md:text-2xl lg:text-[26px] font-black tracking-tighter text-cyan-400 drop-shadow-[0_0_10px_rgba(0,200,255,0.6)] group-hover:drop-shadow-[0_0_18px_rgba(0,200,255,0.9)] transition-all duration-200">
            .io
          </span>
        </Link>

        {/* Full navigation on wide screens; compact menu on tablet and mobile */}
        <div className="hidden xl:flex flex-1 items-center justify-center gap-0">
          {NAV_LINKS.slice(0, 2).map(({ href, label }) => (
            <NavLink key={href} href={href} onClick={close}>
              {label}
            </NavLink>
          ))}
          <div
            className="relative flex items-center"
            onKeyDown={handleDesktopAboutKeyDown}
          >
            <NavLink href="/about" onClick={close}>
              About
            </NavLink>
            <button
              ref={desktopAboutToggleRef}
              type="button"
              aria-label="Toggle About section links"
              aria-expanded={isAboutOpen}
              aria-controls="desktop-about-menu"
              onClick={() => setIsAboutOpen((open) => !open)}
              className="rounded-md p-1 text-white/45 transition-colors hover:text-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
            >
              <FiChevronDown
                aria-hidden="true"
                className={`transition-transform ${isAboutOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div
              id="desktop-about-menu"
              role="group"
              aria-label="About section links"
              className={`absolute left-0 top-full z-30 mt-2 min-w-40 rounded-xl border border-white/10 bg-[#080b10] p-2 shadow-xl ${
                isAboutOpen ? "block" : "hidden"
              }`}
            >
              {ABOUT_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  className="block rounded-lg px-3 py-2 text-xs font-semibold text-white/55 transition-colors hover:bg-white/[0.05] hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          {NAV_LINKS.slice(2).map(({ href, label }) => (
            <NavLink key={href} href={href} onClick={close}>
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right: GitHub + Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* GitHub — hidden on xs, shown sm+ */}
          <Link
            href="https://github.com/EmonHira135923"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 md:gap-2
              px-3 py-1.5 sm:px-3.5 sm:py-2 md:px-4 md:py-2.5
              text-[11px] sm:text-xs md:text-sm lg:text-[15px]
              font-semibold rounded-lg
              text-white/70 border border-white/10 bg-white/[0.03]
              hover:text-white hover:border-cyan-400/30 hover:bg-cyan-500/[0.07]
              transition-all duration-200"
          >
            <FaGithub className="text-sm md:text-base" />
            <span>GitHub</span>
          </Link>

          {/* Hamburger — shown below xl */}
          <button
            onClick={() => {
              setIsOpen((open) => !open);
              setIsAboutOpen(false);
            }}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="xl:hidden flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-white/10 bg-white/[0.04] text-white/70 hover:text-cyan-400 hover:border-cyan-400/20 transition-all duration-200"
          >
            {isOpen ? <FaTimes size={15} /> : <FaBars size={15} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile dropdown menu ── */}
      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        className={`fixed inset-x-0 top-[52px] bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-white/[0.08] bg-[#050508] sm:top-14 md:top-16 xl:hidden ${
          isOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-4 py-4 sm:px-8">
          {NAV_LINKS.slice(0, 2).map(({ href, label }) => {
            const route = href.split("#")[0];
            const isActive =
              !href.includes("#") &&
              (route === "/"
                ? pathname === "/"
                : pathname === route || pathname.startsWith(`${route}/`));
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                className={`flex min-h-11 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "border-cyan-400/20 bg-cyan-500/[0.08] text-white"
                    : "border-transparent text-white/65 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <div onKeyDown={handleMobileAboutKeyDown}>
            <div className="flex items-stretch gap-1.5">
              <Link
                href="/about"
                onClick={close}
                className={`flex min-h-11 flex-1 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isAboutActive
                    ? "border-cyan-400/20 bg-cyan-500/[0.08] text-white"
                    : "border-transparent text-white/65 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                About
              </Link>
              <button
                ref={mobileAboutToggleRef}
                type="button"
                aria-label="Toggle About section links"
                aria-expanded={isAboutOpen}
                aria-controls="mobile-about-menu"
                onClick={() => setIsAboutOpen((open) => !open)}
                className="h-11 w-11 rounded-xl border border-white/10 bg-white/[0.03] p-0 text-white/65 transition-colors hover:border-cyan-400/30 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <FiChevronDown
                  aria-hidden="true"
                  className={`transition-transform ${isAboutOpen ? "rotate-180" : ""}`}
                />
              </button>
            </div>
            <div
              id="mobile-about-menu"
              role="group"
              aria-label="About section links"
              className={`ml-3 mt-2 space-y-1 border-l border-white/10 pl-3 ${
                isAboutOpen ? "block" : "hidden"
              }`}
            >
              {ABOUT_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  className="flex min-h-10 items-center rounded-lg px-3 py-2 text-left text-sm font-semibold text-white/60 transition-colors duration-200 hover:bg-white/[0.04] hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
          {NAV_LINKS.slice(2).map(({ href, label }) => {
            const route = href.split("#")[0];
            const isActive =
              !href.includes("#") &&
              (route === "/"
                ? pathname === "/"
                : pathname === route || pathname.startsWith(`${route}/`));
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                className={`flex min-h-11 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "border-cyan-400/20 bg-cyan-500/[0.08] text-white"
                    : "border-transparent text-white/65 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {label}
              </Link>
            );
          })}

          {/* GitHub inside mobile menu */}
          <Link
            href="https://github.com/EmonHira135923"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl
              px-4 py-2
              border border-white/10 bg-white/[0.03]
              text-white/70 text-sm font-semibold
              hover:border-cyan-400/25 hover:text-white
              transition-all duration-200"
          >
            <FaGithub className="text-base sm:text-lg" />
            <span>GitHub</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

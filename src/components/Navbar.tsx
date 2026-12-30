"use client";

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";
import TapButton from "./TapButton";
import { playSound, soundEnabled, subscribeToSound, toggleSound } from "../lib/interfaceSounds";

function SoundToggle() {
  const enabled = useSyncExternalStore(subscribeToSound, soundEnabled, () => false);
  return (
    <button
      type="button"
      className="sound-toggle ml-auto grid size-11 shrink-0 place-items-center rounded-full bg-white/80 text-ink shadow-[0_0_0_1px_var(--line)] backdrop-blur-md hover:bg-white hover:text-accent pointer-events-auto"
      aria-label="Sound effects"
      aria-pressed={enabled}
      title={enabled ? "Mute sound effects" : "Enable sound effects"}
      onClick={toggleSound}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        <path className="sound-wave" d="M16 9a4.5 4.5 0 0 1 0 6" />
        <path className="sound-wave" d="M19 6a8.5 8.5 0 0 1 0 12" />
        <path className="sound-muted" d="m16 10 5 5m0-5-5 5" />
      </svg>
    </button>
  );
}

const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const desktopLinks = navLinks.filter(link => link.id !== "achievements");

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const pillRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuWasOpen = useRef(false);

  // Update sliding pill indicator position
  const updateIndicator = useCallback(() => {
    const ind = indRef.current;
    const pill = pillRef.current;
    if (!ind || !pill) return;

    const activeEl = pill.querySelector<HTMLAnchorElement>(`a[data-id="${activeSection}"]`);
    if (!activeEl) {
      ind.style.opacity = "0";
      return;
    }

    ind.style.opacity = "1";
    ind.style.width = `${activeEl.offsetWidth}px`;
    ind.style.transform = `translateX(${activeEl.offsetLeft}px)`;
  }, [activeSection]);

  useEffect(() => {
    updateIndicator();
    const observer = new ResizeObserver(updateIndicator);
    if (pillRef.current) observer.observe(pillRef.current);
    return () => observer.disconnect();
  }, [updateIndicator]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const fraction = totalScroll > 0 ? Math.min(1, Math.max(0, currentScroll / totalScroll)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
      setScrolled(currentScroll > 40);

      const active = navLinks.find(({ id }) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= 250 && rect.bottom > 250;
      });
      setActiveSection(fraction >= .999 ? "contact" : active?.id ?? "");
    };

    const resize = new ResizeObserver(handleScroll);
    resize.observe(document.body);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  /* Mobile menu: lock the page behind it and close on Escape. */
  useEffect(() => {
    if (!menuOpen) return;

    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const desktop = matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key !== "Tab") return;

      /* Keep Tab inside the dialog: the close toggle plus everything in the
         overlay, cycling in visual order. */
      const inside = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ).filter((el) => el.getClientRects().length > 0);
      const stops = [toggleRef.current, ...inside].filter(Boolean) as HTMLElement[];
      if (stops.length === 0) return;

      const first = stops[0];
      const last = stops[stops.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey && (active === first || !stops.includes(active as HTMLElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  /* Move focus into the menu on open, and back to the toggle on close.
     Deferred a frame so the overlay is laid out and painted (and therefore
     focusable) before we ask for focus. */
  useEffect(() => {
    let raf = 0;
    if (menuOpen) {
      raf = requestAnimationFrame(() => {
        menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
      });
    } else if (menuWasOpen.current) {
      toggleRef.current?.focus();
    }
    menuWasOpen.current = menuOpen;
    return () => cancelAnimationFrame(raf);
  }, [menuOpen]);

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <nav
        className="fixed inset-x-0 top-0 z-50 pointer-events-none transition-all duration-500"
        aria-label="Primary"
      >
        {/* Top Scroll Progress Bar */}
        <div
          className="absolute left-0 top-0 h-[2.5px] bg-[#0d0d0d] origin-left transition-transform duration-100 ease-out will-change-transform z-10"
          ref={progress}
          style={{ width: "100%", transform: "scaleX(0)" }}
          aria-hidden="true"
        />

        {/* Soft blur backdrop on scroll */}
        <div
          className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f4f2ee]/95 to-transparent max-md:h-16 [mask-image:linear-gradient(black_55%,transparent)] transition-opacity duration-500 pointer-events-none ${
            scrolled ? "opacity-100 backdrop-blur-md" : "opacity-0"
          }`}
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-2.5 px-[var(--gutter)] pt-4 pb-2">
          {/* Brand mark */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className="group flex items-center gap-3 rounded-full pointer-events-auto"
          >
            <span
              className={`grid place-items-center w-11 h-11 rounded-full text-[13px] font-bold tracking-tight shadow-[inset_0_0_0_1.5px_#0d0d0d] transition-all duration-500 group-hover:rotate-[360deg] ${
                scrolled ? "bg-[#0d0d0d] text-white" : "bg-[#f4f2ee]/70 text-[#0d0d0d]"
              }`}
            >
              SK
            </span>
            <span
              className={`max-[410px]:hidden md:max-lg:hidden font-semibold tracking-tight text-[15px] transition-all duration-500 whitespace-nowrap ${
                scrolled ? "opacity-0 -translate-x-2 pointer-events-none" : "opacity-100 translate-x-0"
              }`}
            >
              {PERSONAL_INFO.name}
            </span>
            <span className="sr-only">Back to top</span>
          </a>

          <SoundToggle />

          {/* Desktop Floating Pill Menu with Sliding Indicator */}
          <div
            ref={pillRef}
            className={`hidden md:flex relative items-center p-1 rounded-full pointer-events-auto transition-all duration-500 ${
              scrolled
                ? "bg-white/80 shadow-[0_0_0_1px_rgba(13,13,13,0.08),0_10px_30px_-18px_rgba(13,13,13,0.35)] backdrop-blur-md"
                : "bg-white/40 shadow-[0_0_0_1px_rgba(13,13,13,0.06)] hover:bg-white/70"
            }`}
          >
            {/* Sliding Background Indicator Pill */}
            <span
              ref={indRef}
              className="absolute top-1 left-0 h-[calc(100%-8px)] rounded-full bg-[#0d0d0d] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none z-0"
              aria-hidden="true"
            />

            {desktopLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  data-id={link.id}
                  className={`relative z-10 inline-flex items-center min-h-11 px-4 rounded-full text-sm font-medium transition-colors duration-300 select-none ${
                    isActive ? "text-white" : "text-[#3a3a3a] hover:text-[#0d0d0d]"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <TapButton
            ref={toggleRef}
            type="button"
            className="md:hidden pointer-events-auto flex items-center gap-2.5 h-11 px-5 rounded-full text-sm font-semibold bg-white/80 shadow-[0_0_0_1px_rgba(13,13,13,0.1)] backdrop-blur-md text-[#0d0d0d]"
            onPress={() => {
              playSound("panel");
              setMenuOpen(!menuOpen);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-overlay"
          >
            <span>{menuOpen ? "Close" : "Menu"}</span>
            <span className="flex flex-col gap-1 w-3.5" aria-hidden="true">
              <span
                className={`block h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[2.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </TapButton>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-overlay"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-lenis-prevent=""
        inert={!menuOpen}
        className={`fixed inset-0 z-40 bg-[#f4f2ee] flex flex-col justify-between px-[var(--gutter)] pt-28 pb-10 overflow-y-auto transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ol className="list-none m-0 p-0 grid gap-2 shrink-0">
          {navLinks.map((link, idx) => (
            <li key={link.id} className="overflow-hidden">
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === link.id ? "location" : undefined}
                className={`flex items-baseline min-h-11 gap-4 text-[clamp(32px,10vw,64px)] font-bold tracking-tight leading-tight transition-transform duration-300 hover:translate-x-2 aria-[current=location]:text-accent ${
                  menuOpen ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: menuOpen ? `${idx * 30}ms` : "0ms" }}
              >
                <small className="font-mono text-xs font-normal text-[#6f6b64]">
                  {String(idx + 1).padStart(2, "0")}
                </small>
                {link.label}
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-4 pt-3 border-t border-[rgba(13,13,13,0.1)] flex flex-wrap items-center gap-x-4 text-sm text-[#6f6b64] [&>a]:inline-flex [&>a]:items-center [&>a]:min-h-11">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="basis-full hover:text-[#0d0d0d] font-mono text-xs"
          >
            {PERSONAL_INFO.email}
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#0d0d0d]"
          >
            GitHub ↗
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#0d0d0d]"
          >
            LinkedIn ↗
          </a>
          <a
            href="/Satyam_Kumar_Resume.pdf"
            download="Satyam_Kumar_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0d0d0d]"
          >
            Resume (PDF) ↗
          </a>
        </div>
      </div>
    </>
  );
}

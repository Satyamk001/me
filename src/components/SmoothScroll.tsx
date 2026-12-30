"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    // Respect user's reduced motion preference
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = prefersReducedMotion ? null : new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    // Smooth scroll for internal hash links
    const handleAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor || anchor.hasAttribute("data-native-scroll")) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const targetEl = href === "#" || href === "#top" ? document.body : document.getElementById(href.slice(1));
      if (!targetEl) return;

      e.preventDefault();
      history.replaceState(null, "", href);
      // Let the mobile menu release its scroll lock and restore focus first.
      requestAnimationFrame(() => {
        if (lenis) lenis.scrollTo(targetEl);
        else targetEl.scrollIntoView({ behavior: "instant" });

        const focusTarget = href === "#hero" && e.detail === 0
          ? document.querySelector<HTMLElement>('nav a[href="#hero"]') ?? targetEl
          : targetEl;
        if (focusTarget.tabIndex < 0) focusTarget.tabIndex = -1;
        focusTarget.focus({ preventScroll: true });
      });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis?.destroy();
    };
  }, []);

  return null;
}

"use client";

import { useSyncExternalStore } from "react";
import { careerStart, careerStartLabel } from "../data/portfolioData";

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60 * 60 * 1000);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}

function elapsedYears() {
  const yearMs = 365.2425 * 24 * 60 * 60 * 1000;
  return Math.max(0, Math.round((Date.now() - careerStart) / yearMs * 10) / 10);
}

export default function ExperienceDuration({ inline = false }: { inline?: boolean }) {
  // Static HTML stays accurate between deployments. The browser supplies today's duration.
  const years = useSyncExternalStore(subscribe, elapsedYears, () => null);
  if (years === null) return inline ? ` working full-time since ${careerStartLabel}` : `Since ${careerStartLabel}`;
  const duration = `${years} ${years === 1 ? "year" : "years"}`;
  return inline ? ` with ${duration} of experience` : duration;
}

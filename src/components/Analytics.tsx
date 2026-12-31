"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  analyticsEnabled, chooseAnalytics, measurementId, preview, readChoice,
  subscribeChoice, trackLink, visitPage, type Choice,
} from "../lib/analytics";
import styles from "./Analytics.module.css";

const serverChoice = () => undefined;

function Choices({ choice }: { choice?: Choice | null }) {
  return (
    <div className={styles.actions}>
      <button type="button" aria-pressed={choice === "declined"} onClick={() => chooseAnalytics("declined")}>
        Decline
      </button>
      <button type="button" aria-pressed={choice === "accepted"} onClick={() => chooseAnalytics("accepted")}>
        Accept analytics
      </button>
    </div>
  );
}

export function AnalyticsSettings() {
  const choice = useSyncExternalStore(subscribeChoice, readChoice, serverChoice);
  if (!analyticsEnabled) return null;
  return (
    <section id="analytics" className={styles.settings} aria-label="Analytics settings">
      <p role="status">
        {preview && "Local preview · "}
        {choice === "accepted" ? "Analytics on" : "Analytics off"}
      </p>
      <Choices choice={choice} />
    </section>
  );
}

export default function Analytics() {
  const choice = useSyncExternalStore(subscribeChoice, readChoice, serverChoice);
  const pathname = usePathname();
  const banner = useRef<HTMLElement>(null);
  const [clearOfHero, setClearOfHero] = useState(false);

  useEffect(() => {
    visitPage(pathname);
    if (choice !== "accepted") return;
    document.addEventListener("click", trackLink, true);
    return () => document.removeEventListener("click", trackLink, true);
  }, [choice, pathname]);

  // On short screens wait until the hero buttons clear the prompt.
  useEffect(() => {
    const prompt = banner.current;
    const buttons = document.querySelector(".hr-cta");
    if (!prompt || choice !== null || pathname !== "/" || !buttons) return;
    let observer: IntersectionObserver;
    const resize = new ResizeObserver(() => {
      observer?.disconnect();
      const gap = prompt.offsetHeight + parseFloat(getComputedStyle(prompt).bottom) + 10;
      observer = new IntersectionObserver(([entry]) => {
        setClearOfHero(entry.boundingClientRect.bottom <= window.innerHeight - gap);
      }, { rootMargin: `0px 0px -${gap}px 0px`, threshold: [0, 1] });
      observer.observe(buttons);
    });
    resize.observe(prompt);
    return () => {
      resize.disconnect();
      observer?.disconnect();
    };
  }, [choice, pathname]);

  if (!analyticsEnabled) return null;
  const visible = choice === null && (pathname === "/" ? clearOfHero : pathname !== "/privacy");
  return (
    <>
      {choice === "accepted" && measurementId && (
        <Script id="portfolio-ga4" src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
      )}
      <aside ref={banner} className={styles.banner} data-visible={visible} inert={!visible}
        aria-label="Optional analytics">
        <p>
          {preview && <strong>Local preview · No data sent. </strong>}
          May I use Google Analytics cookies to measure visits and clicks?{" "}
          <Link href="/privacy" prefetch={false}>Privacy</Link>
        </p>
        <Choices />
      </aside>
    </>
  );
}

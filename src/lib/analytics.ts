const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
export const measurementId = id && /^G-[A-Z0-9]+$/.test(id) ? id : undefined;
// Development without a stream previews the same event queue entirely offline.
export const preview = process.env.NODE_ENV === "development" && !measurementId;
export const analyticsEnabled = Boolean(measurementId || preview);

const preference = preview ? "portfolio.analytics.preview" : "portfolio.analytics.v1";
export type Choice = "accepted" | "declined";
let memoryChoice: Choice | undefined;
let active = false;
let initialized = false;
let lastPage = "";

declare global {
  interface Window {
    dataLayer?: IArguments[];
    [key: `ga-disable-${string}`]: boolean;
  }
}

export function readChoice(): Choice | null {
  if (memoryChoice) return memoryChoice;
  try {
    const saved = localStorage.getItem(preference);
    if (saved === "accepted" || saved === "declined") return saved;
  } catch { /* The visitor can still choose for this document. */ }
  return null;
}

export function subscribeChoice(update: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === preference || event.key === null) {
      memoryChoice = undefined;
      if (readChoice() !== "accepted") stop();
      update();
    }
  }
  window.addEventListener("storage", sync);
  window.addEventListener("pageshow", update);
  window.addEventListener("analyticschoice", update);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener("pageshow", update);
    window.removeEventListener("analyticschoice", update);
  };
}

export function chooseAnalytics(choice: Choice) {
  if (choice === "declined") stop();
  try {
    localStorage.setItem(preference, choice);
    memoryChoice = undefined;
  } catch {
    memoryChoice = choice;
  }
  window.dispatchEvent(new Event("analyticschoice"));
}

// Google tag commands use the function's arguments object, including while loading.
function gtag(...commands: unknown[]): void;
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

function stop() {
  if (measurementId) window[`ga-disable-${measurementId}`] = true;
  if (active) gtag("consent", "update", { analytics_storage: "denied" });
  active = false;
  lastPage = "";
  if (!measurementId) return;
  for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
    document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax";
  }
}

function referringOrigin() {
  try { return new URL(document.referrer).origin + "/"; }
  catch { return ""; }
}

export function visitPage(pathname: string) {
  if (!analyticsEnabled || readChoice() !== "accepted") {
    if (active) stop();
    return;
  }
  if (lastPage === pathname) return;
  const page = {
    page_location: location.origin + pathname,
    page_referrer: lastPage ? location.origin + lastPage : referringOrigin(),
  };
  if (!active) {
    if (measurementId) window[`ga-disable-${measurementId}`] = false;
    if (!initialized) {
      gtag("consent", "default", {
        analytics_storage: "denied", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      });
    }
    gtag("consent", "update", { analytics_storage: "granted" });
    if (!initialized) {
      gtag("js", new Date());
      gtag("config", measurementId ?? "local-preview", {
        send_page_view: false, allow_google_signals: false,
        allow_ad_personalization_signals: false, cookie_domain: "none",
      });
      initialized = true;
    }
    active = true;
  }
  lastPage = pathname;
  gtag("set", page);
  gtag("event", "page_view", page);
}

type EventName = "project_open" | "project_demo" | "case_study" | "skill_select" |
  "skill_filter" | "id_card_flip" | "resume_download" | "email_copy" |
  "contact_click" | "social_click" | "section_click";

export function track(name: EventName, params: Record<string, string> = {}) {
  if (active && readChoice() === "accepted") gtag("event", name, params);
}

// Classify known links without sending addresses, phone numbers or arbitrary link text.
export function trackLink(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!(link instanceof HTMLAnchorElement)) return;
  const placement = link.closest("section[id]")?.id ?? "navigation";
  if (link.protocol === "mailto:" || link.protocol === "tel:") {
    track("contact_click", { placement, method: link.protocol === "tel:" ? "phone" : "email" });
  } else if (["github.com", "linkedin.com", "www.linkedin.com"].includes(link.hostname)) {
    track("social_click", { placement, platform: link.hostname === "github.com" ? "GitHub" : "LinkedIn" });
  } else if (link.origin === location.origin) {
    if (link.pathname === "/Satyam_Kumar_Resume.pdf") track("resume_download", { placement });
    else if (link.pathname === "/projects/byline") track("case_study", { project: "Byline", placement });
    else if (link.hash === "#project-byline/demo") track("project_demo", { project: "Byline" });
    else if (/^#(hero|about|experience|work|skills|achievements|contact|architecture|results)$/.test(link.hash)) {
      track("section_click", { section_name: link.hash.slice(1), placement });
    }
  }
}

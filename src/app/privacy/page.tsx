import { pageMetadata } from "../../lib/site";
import Link from "next/link";
import { PERSONAL_INFO } from "../../data/portfolioData";
import { AnalyticsSettings } from "../../components/Analytics";
import { analyticsEnabled, preview } from "../../lib/analytics";

export const metadata = pageMetadata(
  "/privacy", "Privacy — Satyam Kumar",
  "Manage optional analytics and learn how this portfolio handles browser storage and hosting logs.",
);

export default function PrivacyPage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <section className="sec pb-24">
        <div className="wrap max-w-[760px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#6f6b64] hover:text-[#0d0d0d] transition-colors"
          >
            <span className="grid place-items-center w-8 h-8 rounded-full text-[11px] font-bold tracking-tight shadow-[inset_0_0_0_1.5px_#0d0d0d] text-[#0d0d0d]">
              SK
            </span>
            Back to portfolio
          </Link>

          <h1 className="h2 mt-12">Privacy</h1>

          <p className="lede mt-6">
            {analyticsEnabled
              ? "Analytics is optional. You can use the whole site either way and change your choice here at any time."
              : "Analytics is off. You can browse this portfolio without creating an account."}
          </p>

          <AnalyticsSettings />

          <dl className="mt-10 grid text-[14.5px]">
            {[
              {
                term: "Cookies and storage",
                detail:
                  "Your browser saves your sound and analytics preferences locally when storage is available. Clearing site data resets these preferences.",
              },
              {
                term: "Analytics",
                detail: preview
                  ? "This local preview keeps test events in the browser. No Google tag loads and no analytics data leaves the page."
                  : analyticsEnabled
                    ? "If you accept, Google Analytics uses first-party cookies to measure visits, referral sources, device types, time on the site and actions such as opening demos or downloading my Resume. Declining stops future measurement and removes this site's analytics cookies. It does not erase earlier reports."
                    : "This site does not load any analytics scripts.",
              },
              {
                term: "Third parties",
                detail: analyticsEnabled && !preview
                  ? <>Google uses IP addresses to estimate city and country. Google Analytics says it does not log or store those addresses. Advertising features are disabled. <a className="underline" href="https://support.google.com/analytics/answer/6004245">Google Analytics data practices</a></>
                  : "Fonts are hosted on this site. No third-party analytics or advertising scripts load.",
              },
              {
                term: "Server logs",
                detail:
                  "The host records standard request logs (IP address, user agent, timestamp) for security and abuse prevention, as any web server does.",
              },
              {
                term: "Your messages",
                detail:
                  "If you email or call me, I use your details only to reply. Nothing is added to a mailing list or shared with anyone.",
              },
            ].map((row) => (
              <div
                key={row.term}
                className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-2 sm:gap-6 py-5 border-t border-[rgba(13,13,13,0.1)]"
              >
                <dt className="font-mono text-xs uppercase tracking-wide text-[#6f6b64]">
                  {row.term}
                </dt>
                <dd className="text-[#3a3a3a] leading-relaxed">{row.detail}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 text-sm text-[#6f6b64] leading-relaxed">
            Questions about any of this? Email{" "}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-[#0d0d0d] underline underline-offset-2 hover:text-accent transition-colors"
            >
              {PERSONAL_INFO.email}
            </a>
            .
          </p>

          <p className="mt-8 text-xs font-mono text-[#6f6b64]">
            Last updated 31 December 2026
          </p>
        </div>
      </section>
    </main>
  );
}

// Run against a local Next.js instance. No third-party requests leave this browser.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = process.argv[2] ?? "http://127.0.0.1:3135";
assert(["127.0.0.1", "localhost"].includes(new URL(baseURL).hostname));
const tagged = process.argv.includes("--tagged");
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || undefined });
try {
  const context = await browser.newContext({
    baseURL, reducedMotion: "reduce", viewport: { width: 1280, height: 900 },
  });
  const remote = [];
  const streams = [];
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin === new URL(baseURL).origin) return route.continue();
    remote.push(url.host);
    if (url.hostname === "www.googletagmanager.com") {
      streams.push(url.searchParams.get("id"));
      return route.fulfill({ contentType: "application/javascript", body: "/* simulated tag */" });
    }
    return route.abort();
  });
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => {} } });
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const events = () => page.evaluate(() => (window.dataLayer ?? []).map(args => Array.from(args)));
  const click = selector => page.locator(selector).first().evaluate(el => el.click());
  const choice = name => page.getByRole("button", { name, exact: true }).click();
  await page.goto("/?private=ignore", { timeout: 60000 });
  await page.getByRole("button", { name: "Accept analytics" }).waitFor();
  await click(".sk-tile");
  await choice("Decline");
  await page.reload();
  await page.locator(".sk-tile").first().waitFor({ state: "attached" });
  await click(".sk-tile");
  await page.goto("/privacy");
  await page.getByRole("button", { name: "Decline", pressed: true }).waitFor();
  assert.deepEqual(await events(), []);
  assert.deepEqual(remote, []);
  await choice("Accept analytics");
  await page.waitForFunction(() => window.dataLayer?.some(x => x[1] === "page_view"));
  const first = await events();
  assert.equal(first[0][1], "default");
  assert.equal(first[0][2].analytics_storage, "denied");
  assert.equal(first[1][2].analytics_storage, "granted");
  const config = first.find(x => x[0] === "config");
  assert.equal(config[2].send_page_view, false);
  assert.equal(config[2].allow_google_signals, false);
  if (process.env.NEXT_PUBLIC_GA_ID) assert.equal(config[1], process.env.NEXT_PUBLIC_GA_ID);
  assert.equal(first.filter(x => x[1] === "page_view").length, 1);
  if (tagged) await page.waitForFunction(() => document.querySelector("#portfolio-ga4"));
  await page.getByRole("link", { name: /Back to portfolio/ }).click();
  await page.waitForFunction(() => window.dataLayer?.filter(x => x[1] === "page_view").length === 2);
  const navigation = (await events()).filter(x => x[1] === "page_view");
  assert.equal(navigation[1][2].page_referrer, baseURL + "/privacy");
  assert.equal(navigation[1][2].page_location, baseURL + "/");
  await page.goto("/?private=ignore");
  await page.waitForFunction(() => window.dataLayer?.some(x => x[1] === "page_view"));
  await page.evaluate(() => document.addEventListener("click", e => {
    if (e.target.closest("a")) e.preventDefault();
  }));
  await click("#hero a[download]");
  await click("#contact a[href^='mailto']");
  await click("#contact a[href^='tel']");
  await click("#contact a[href*='linkedin.com']");
  await click("[aria-label='Copy email address']");
  await click("#hero a[href='#work']");
  await click(".wk-panel.is-open a[href='/projects/byline']");
  await click(".sk-chip[aria-pressed='false']");
  await click(".sk-tile");
  await click(".id-stage button");
  await click(".wk-panel.is-open .wk-actions button");
  await page.locator(".pd-close").waitFor();
  await click(".pd-close");
  await page.locator(".pd-close").waitFor({ state: "hidden" });
  await click("[aria-label='Next project']");
  const log = await events();
  const names = log.filter(x => x[0] === "event").map(x => x[1]);
  for (const event of ["page_view", "resume_download", "social_click", "email_copy",
    "skill_select", "skill_filter", "section_click", "case_study",
    "id_card_flip", "project_demo", "project_open"]) {
    assert.equal(names.filter(n => n === event).length, 1, event);
  }
  assert.equal(names.filter(n => n === "contact_click").length, 2);
  assert.doesNotMatch(JSON.stringify(log), /private=ignore|@gmail|mailto:|tel:/);
  assert.deepEqual(remote, tagged ? ["www.googletagmanager.com", "www.googletagmanager.com"] : []);
  assert.deepEqual(streams, tagged ? [config[1], config[1]] : []);

  const other = await context.newPage();
  await other.goto("/privacy");
  await other.getByRole("button", { name: "Accept analytics", pressed: true }).waitFor();
  if (tagged) await context.addCookies([{ name: "_ga", value: "test", url: baseURL }]);
  await other.getByRole("button", { name: "Decline" }).click();
  await page.waitForFunction(() => window.dataLayer?.at(-1)?.[2]?.analytics_storage === "denied");
  assert.equal((await context.cookies()).some(c => c.name === "_ga"), false);
  const count = (await events()).length;
  await click(".sk-tile");
  assert.equal((await events()).length, count);
  const requests = remote.length;
  await page.reload();
  await page.locator(".sk-tile").first().waitFor({ state: "attached" });
  assert.equal(remote.length, requests);
  assert.deepEqual(await events(), []);
  console.log("Passed consent, reload, interaction, URL filtering and cross-tab withdrawal checks", names);
} finally {
  await browser.close();
}

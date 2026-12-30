// With the portfolio running, use node scripts/render-brand.mjs http://localhost:3000
// to regenerate static social cards and browser icons with the site's own fonts.
import { chromium } from "playwright";
import { readFile, writeFile } from "node:fs/promises";

const site = new URL(process.argv[2] || "http://localhost:3000");
const logo = await readFile("src/app/icon.svg", "utf8");
const browser = await chromium.launch({ channel: process.platform === "win32" ? "msedge" : undefined });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.route("**/*.js*", route => route.abort());
  await page.goto(site.href);
  await page.addStyleTag({ content: `
    body { overflow: hidden; }
    #card { height:630px; position:relative; overflow:hidden; background:var(--paper); padding:60px 76px; }
    #card header { display:flex; gap:20px; align-items:center; font:550 25px var(--nf-mono); }
    #card svg { width:62px; height:62px; }
    #card h1 { margin:48px 0 40px -7px; font-size:156px; font-weight:700; letter-spacing:-.045em; line-height:.87; }
    #card em { font:italic 1.13em/.89 var(--nf-serif); color:var(--accent); letter-spacing:-.035em; }
    #card h2 { font-size:38px; line-height:1.18; letter-spacing:-.03em; font-weight:500; }
    #card img { position:absolute; top:58px; right:90px; width:354px; filter:drop-shadow(13px 12px 0 var(--accent-soft)); }
    #card aside { position:absolute; right:66px; top:134px; transform:rotate(6deg); width:425px; padding:44px 36px;
      background:#fffefa; border:1px solid #ccc4b8; box-shadow:4px 5px #fffefa,5px 6px #ccc4b8,9px 10px #fffefa,10px 11px #ccc4b8,0 30px 45px -18px #40250b40; }
    #card aside::before { content:""; position:absolute; top:-8px; right:36px; width:42px; height:72px;
      background:var(--accent); clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%); }
    #card aside div { padding-bottom:20px; border-bottom:4px double; font:500 18px var(--nf-mono); letter-spacing:.08em; }
    #card blockquote { margin:24px 0; font:43px/1.1 var(--nf-serif); }
    #card mark { background:#f7dfbb; }
    #card aside p { font:500 21px var(--nf-mono); color:var(--accent); }
    #card .project h1 { margin-block:86px 52px; font-size:174px; }
    #card .project em { color:var(--ink); }
    #card .project b { color:var(--accent); }
    #card .project h2 { font-size:45px; }
  ` });
  async function render(file, html) {
    await page.evaluate(async body => {
      document.body.innerHTML = '<div id="card">' + body + '</div>';
      if (!getComputedStyle(document.documentElement).getPropertyValue("--nf-serif")) {
        throw Error("Start the portfolio server first.");
      }
      await Promise.all([...document.images].map(image => image.decode()));
      await document.fonts.ready;
    }, html);
    await page.screenshot({ path: "public/" + file });
  }
  await render("og.png", `
    <header>${logo} satyamkumar.site</header>
    <h1>Satyam<br><em>Kumar.</em></h1>
    <h2>Backend systems &amp; AI agents</h2>
    <img src="/hero/satyam-pixel.webp" alt="">
  `);
  await render("og-byline.png", `
    <header>${logo} Satyam Kumar</header>
    <div class="project">
      <h1>By<em>line</em><b>.</b></h1>
      <h2>Newsletter research<br>with verifiable citations</h2>
    </div>
    <aside>
      <div>RESEARCH QUESTION</div>
      <blockquote>Do AI engineers agree on whether production RAG pipelines <mark>always need a reranker?</mark></blockquote>
      <p>[1] &nbsp;[2] &nbsp;Two sources</p>
    </aside>
  `);

  const icon = async size => {
    await page.setViewportSize({ width:size, height:size });
    await page.setContent('<style>body{margin:0}svg{display:block;width:100%}</style>' + logo);
    return page.screenshot({ omitBackground:true });
  };
  await writeFile("src/app/apple-icon.png", await icon(180));
  // ICO directory entries point to a PNG for each browser tab size.
  const sizes = [16, 32, 48, 64];
  const header = Buffer.alloc(6 + 16 * sizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  const chunks = [header];
  let offset = header.length;
  for (const [index, size] of sizes.entries()) {
    const png = await icon(size);
    const entry = 6 + index * 16;
    header[entry] = header[entry + 1] = size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    chunks.push(png);
    offset += png.length;
  }
  await writeFile("src/app/favicon.ico", Buffer.concat(chunks));
} finally {
  await browser.close();
}

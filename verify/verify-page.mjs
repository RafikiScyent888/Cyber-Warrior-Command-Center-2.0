/* =====================================================================
   VERIFY PAGE — verify.html, checked the way an employer uses it
   (the hands-on proof pilot, step 5, 7 December 2026)

   1. FINGERPRINT  the page makes the same SHA-256 fingerprint as the labs'
                   own certificates (The E4 Mafia Network, js/proof/cert.js):
                   both are held to the same vectors (its tests/proof.test.js)
   2. GENUINE      a code and name on the list: genuine, the lab, the level's
                   name, the tier from the list (never from the code), the day
                   signed, the code as printed; typed in lower case with spaces,
                   or the name with capitals and extra spaces, still found
   3. NOT FOUND    a name misspelt, the code's level changed, a list line whose
                   level doesn't match the code: never genuine
   4. REFUSED      something that isn't a code, a code with letters a code
                   never uses, no code, no name: each says why, nothing looked up
   5. LIST         the list unreachable: says nothing was checked, and the next
                   try reads it again; the repo's list holds no names
   6. PRIVACY      the only request is the list itself: nothing typed is sent
   7. READING      Easier reading persists, and a choice made on a test bank
                   (cwp-easier-reading) holds here; a certificate's link fills
                   the code in (verify.html#code=...)
   8. CONTRAST     WCAG AAA on painted pixels (7:1 body, 4.5:1 large), on a desk
                   and a phone, easier reading off and on, each answer shown
   9. PHONE        nothing scrolls sideways at 360px

   Run:        node verify/verify-page.mjs
   Calibrate:  node verify/verify-page.mjs --plant   (every plant must be caught; --only=a,b runs those)
   Needs Playwright and Chromium (PW / CHROME env vars).
   ===================================================================== */
import { readFileSync, writeFileSync, mkdtempSync, cpSync } from "fs";
import { join, dirname, extname } from "path";
import { fileURLToPath } from "url";
import { tmpdir } from "os";
import { createServer } from "http";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PW = process.env.PW || "/opt/node22/lib/node_modules/playwright/index.mjs";
const CHROME = process.env.CHROME || "/opt/pw-browsers/chromium";

/* the same vectors as The E4 Mafia Network's tests/proof.test.js ("the verify fingerprint matches the vectors ...") */
const VECTORS = [
  ["CWP-E4-L1-7QK3-M9TD", "Sample Student", "140f0433c562fecc9bcb99137fa2198f022b5dd2d3c3d903e7a505854f663e38"],
  ["cwp e4 l1 7qk3 m9td", "  sample   STUDENT ", "140f0433c562fecc9bcb99137fa2198f022b5dd2d3c3d903e7a505854f663e38"],
  ["CWP-E4-L4-ABCD-2345", "José Núñez", "824d3c4885f8cd2b081f1cf443f55d9298a8e14707465be2b2322a8d439c42ea"],
  ["CWP-E4-L4-ABCD-2345", "José Núñez", "824d3c4885f8cd2b081f1cf443f55d9298a8e14707465be2b2322a8d439c42ea"],
  ["CWP-E4-L5-ZZZZ-9999", "Ｓａｍ Lee", "d1b88530f97889b173f9a892ff7b02822e3737eccd073f5ff2175a6c33dd72f1"],
  ["CWP-E4-L2-HJKM-NPQR", "O'Brien-Smith", "e2475d418de06a161ec2d3f1734201fea8ca11ccbb2e9632740e8a72ab453e00"]
];
const V = (i) => VECTORS[i][2];
const LIST = [
  { f: V(0), lab: "E4", level: 1, tier: "V", date: "2026-12-07" },
  { f: V(2), lab: "E4", level: 4, tier: "C", date: "2026-11-30" },
  { f: V(4), lab: "E4", level: 3, tier: "V", date: "2026-12-01" }   /* a line whose level doesn't match its code's (L5): never genuine */
];

const lum = ([r, g, b]) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const TYPES = { ".html": "text/html", ".json": "application/json" };

function serve(dir, port, state) {
  return createServer((q, s) => {
    const p = q.url.split("?")[0].split("#")[0];
    state.requests.push(q.url);
    if (p === "/verify-list.json" && state.list !== undefined) {
      if (state.list === null) { s.writeHead(503); s.end(); return; }
      s.writeHead(200, { "content-type": "application/json" }); s.end(JSON.stringify(state.list)); return;
    }
    const f = p === "/" ? "index.html" : p.slice(1);
    if (!["verify.html", "verify-list.json", "index.html"].includes(f)) { s.writeHead(404); s.end(); return; }
    s.writeHead(200, { "content-type": TYPES[extname(f)] }); s.end(readFileSync(join(dir, f)));
  }).listen(port);
}

/* Paint-sample every run of text, as verify/page.mjs does: hide the glyphs, screenshot, compare each run's colour with every pixel under it */
async function contrast(page) {
  const runs = await page.evaluate(() => {
    const out = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) {
      if (!n.textContent.trim()) continue;
      const el = n.parentElement, cs = getComputedStyle(el);
      if (el.closest("script,style") || !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      let op = 1; for (let a = el; a; a = a.parentElement) op *= parseFloat(getComputedStyle(a).opacity);
      const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) if (r.width > 2 && r.height > 2)
        out.push({ t: n.textContent.trim().slice(0, 40), c: cs.color, op, s: parseFloat(cs.fontSize), b: parseInt(cs.fontWeight) >= 700, x: r.x + scrollX, y: r.y + scrollY, w: r.width, h: r.height });
    }
    return out;
  });
  const hide = await page.addStyleTag({ content: "*{color:transparent!important;text-shadow:none!important;caret-color:transparent!important}" });
  const png = (await page.screenshot({ fullPage: true })).toString("base64");
  await hide.evaluate(n => n.remove());
  const grounds = await page.evaluate(async ({ png, runs }) => {
    const im = new Image(); im.src = "data:image/png;base64," + png; await im.decode();
    const c = document.createElement("canvas"); c.width = im.width; c.height = im.height;
    const g = c.getContext("2d"); g.drawImage(im, 0, 0);
    return runs.map(r => {
      const x0 = Math.max(0, Math.floor(r.x)), y0 = Math.max(0, Math.floor(r.y));
      const d = g.getImageData(x0, y0, Math.max(1, Math.min(Math.floor(r.w), im.width - x0)), Math.max(1, Math.min(Math.floor(r.h), im.height - y0))).data;
      const px = []; for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);
      return px;
    });
  }, { png, runs });
  const bad = [];
  runs.forEach((r, i) => {
    const m = r.c.match(/\d+(\.\d+)?/g).map(Number); const a = (m.length > 3 ? m[3] : 1) * r.op;
    const need = (r.s >= 24 || (r.b && r.s >= 18.66)) ? 4.5 : 7;
    let worst = 99;
    for (const bg of grounds[i]) { const fg = [0, 1, 2].map(k => m[k] * a + bg[k] * (1 - a)); worst = Math.min(worst, ratio(fg, bg)); }
    if (worst < need) bad.push(`${worst.toFixed(2)}:1 < ${need} "${r.t}"`);
  });
  return { n: runs.length, bad };
}

async function run(dir, port) {
  const { chromium } = await import(PW);
  const state = { list: LIST, requests: [] };
  const srv = serve(dir, port, state), base = `http://127.0.0.1:${port}/`;
  const browser = await chromium.launch({ executablePath: CHROME, args: ["--headless=new", "--no-sandbox"] });
  const fails = [], fail = (k, m) => fails.push(`${k} — ${m}`);
  let runs = 0;
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage(); const errs = []; page.on("pageerror", e => errs.push(e.message));
    await page.goto(base + "verify.html"); await page.waitForFunction(() => window.__verify);
    /* 1. the fingerprint */
    for (const [c, n, f] of VECTORS) { const got = await page.evaluate(([c, n]) => window.__verify.fingerprint(c, n), [c, n]); if (got !== f) fail("fingerprint", `${c} with ${JSON.stringify(n)}: ${got.slice(0, 12)}…, the labs make ${f.slice(0, 12)}…`); }
    const ask = async (code, name) => {
      await page.fill("#code", code); await page.fill("#name", name); await page.click("button.go");
      await page.waitForFunction(() => { const a = document.querySelector("#answer .ans"); return a && !a.classList.contains("wait"); }, null, { timeout: 8000 }).catch(() => {});
      return page.evaluate(() => { const a = document.querySelector("#answer .ans"); return a ? { ok: a.classList.contains("ok"), bad: a.classList.contains("bad"), text: a.innerText, mark: (a.querySelector(".mark") || {}).textContent || "" } : { text: "" }; });
    };
    /* 2. genuine */
    let a = await ask("CWP-E4-L1-7QK3-M9TD", "Sample Student");
    if (!(a.ok && a.mark === "✓" && /Genuine: on the verify list/.test(a.text))) fail("genuine", "a code and name on the list aren't shown genuine (marked three ways): " + a.text.slice(0, 120));
    if (!(/The E4 Mafia Network/.test(a.text) && /Level 1: Home/.test(a.text) && /Instructor verified \(no-hints capstone\)/.test(a.text) && /7 December 2026, by Instructor 1/.test(a.text) && /CWP-E4-L1-7QK3-M9TD/.test(a.text))) fail("genuine", "the lab, level, tier, day signed or code missing: " + a.text.replace(/\s+/g, " ").slice(0, 220));
    a = await ask("cwp e4 l1 7qk3 m9td", "  sample   STUDENT ");
    if (!a.ok || !/CWP-E4-L1-7QK3-M9TD/.test(a.text)) fail("genuine", "typed in lower case with spaces, the name with capitals and extra spaces: not found, or the code not printed as issued");
    a = await ask("CWP-E4-L4-ABCD-2345", "José Núñez");
    if (!(a.ok && /Level 4: Campus/.test(a.text) && /Completed \(guided practice\)/.test(a.text) && !/Instructor verified/.test(a.text) && /30 November 2026/.test(a.text))) fail("genuine", "a Completed line: not shown as Completed, never more: " + a.text.replace(/\s+/g, " ").slice(0, 200));
    /* 3. not found */
    a = await ask("CWP-E4-L1-7QK3-M9TD", "Sample Studnet");
    if (!(a.bad && a.mark === "✗" && /Not on the verify list/.test(a.text))) fail("not found", "a misspelt name isn't refused: " + a.text.slice(0, 100));
    a = await ask("CWP-E4-L2-7QK3-M9TD", "Sample Student");
    if (!(a.bad && /Not on the verify list/.test(a.text))) fail("not found", "the code's level changed isn't refused");
    a = await ask("CWP-E4-L5-ZZZZ-9999", "Ｓａｍ Lee");
    if (!(a.bad && /Not on the verify list/.test(a.text))) fail("not found", "a list line whose level doesn't match the code's is shown genuine");
    /* 4. refused before looking anything up */
    a = await ask("HELLO-123", "Sample Student");
    if (!(a.bad && /isn't a certificate code/.test(a.text))) fail("refused", "something that isn't a code isn't refused with the reason");
    a = await ask("CWP-E4-L1-7QK3-M9T0", "Sample Student");
    if (!(a.bad && /isn't a certificate code/.test(a.text))) fail("refused", "a code with a figure codes never use (0) isn't refused");
    a = await ask("", "Sample Student");
    if (!(a.bad && /No code typed/.test(a.text))) fail("refused", "no code typed isn't said");
    a = await ask("CWP-E4-L1-7QK3-M9TD", "   ");
    if (!(a.bad && /No name typed/.test(a.text))) fail("refused", "no name typed isn't said (the code alone must find nothing)");
    /* 5. the list */
    state.list = null; await page.evaluate(() => window.__verify.resetList());
    a = await ask("CWP-E4-L1-7QK3-M9TD", "Sample Student");
    if (!(a.bad && /couldn't be read/.test(a.text) && /Nothing was checked/.test(a.text))) fail("list", "an unreachable list isn't said: " + a.text.slice(0, 100));
    state.list = LIST;
    a = await ask("CWP-E4-L1-7QK3-M9TD", "Sample Student");
    if (!a.ok) fail("list", "after the list was unreachable, the next try doesn't read it again");
    const repoList = JSON.parse(readFileSync(join(dir, "verify-list.json"), "utf8"));
    if (!Array.isArray(repoList)) fail("list", "verify-list.json isn't a list");
    else repoList.forEach((e, i) => { const k = Object.keys(e).sort().join(","); if (k !== "date,f,lab,level,tier" || !/^[0-9a-f]{64}$/.test(e.f) || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || !["C", "V"].includes(e.tier)) fail("list", `line ${i + 1} of verify-list.json isn't {f, lab, level, tier, date} alone (a name, or something else, in it?): ${JSON.stringify(e).slice(0, 80)}`); });
    /* 6. privacy: only the page and the list were asked for, and nothing typed went in a request */
    const other = state.requests.filter(u => !/^\/(verify\.html|verify-list\.json)$/.test(u));
    if (other.length) fail("privacy", "requests other than the page and the list: " + other.slice(0, 3).join(" "));
    if (state.requests.some(u => /sample|student|7QK3|studnet/i.test(decodeURIComponent(u)))) fail("privacy", "something typed was sent in a request");
    /* 7. reading */
    await page.click("#dys");
    if (!(await page.evaluate(() => document.body.classList.contains("dys") && localStorage.getItem("cwp-easier-reading") === "1" && document.getElementById("dys").getAttribute("aria-pressed") === "true"))) fail("reading", "Easier reading doesn't turn on and save the program's shared choice");
    await page.reload(); await page.waitForFunction(() => window.__verify);
    if (!(await page.evaluate(() => document.body.classList.contains("dys") && /on$/.test(document.getElementById("dys").textContent)))) fail("reading", "Easier reading doesn't stay on after a reload");
    await page.click("#dys"); await page.reload(); await page.waitForFunction(() => window.__verify);
    if (await page.evaluate(() => document.body.classList.contains("dys"))) fail("reading", "Easier reading doesn't stay off once turned off");
    await page.evaluate(() => localStorage.setItem("cwp-easier-reading", "1")); await page.reload(); await page.waitForFunction(() => window.__verify);
    if (!(await page.evaluate(() => document.body.classList.contains("dys")))) fail("reading", "a choice made on a test bank (cwp-easier-reading) doesn't hold here");
    await page.evaluate(() => localStorage.removeItem("cwp-easier-reading"));
    await page.goto("about:blank"); await page.goto(base + "verify.html#code=CWP-E4-L1-7QK3-M9TD"); await page.waitForFunction(() => window.__verify);
    if ((await page.inputValue("#code")) !== "CWP-E4-L1-7QK3-M9TD") fail("reading", "a certificate's link (#code=) doesn't fill the code in");
    if (errs.length) fail("run", "page errors: " + errs.join(" | "));
    await ctx.close();
    /* 8 and 9. contrast and the phone, each answer shown */
    const SHOW = [["nothing asked", null], ["genuine", ["CWP-E4-L1-7QK3-M9TD", "Sample Student"]], ["not found", ["CWP-E4-L1-7QK3-M9TD", "Sample Studnet"]], ["refused", ["HELLO", "Sample Student"]], ["Completed", ["CWP-E4-L4-ABCD-2345", "José Núñez"]]];
    for (const vp of [{ name: "desk", width: 1280, height: 900 }, { name: "phone", width: 360, height: 760 }]) for (const dys of [false, true]) {
      const c2 = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: "reduce" });
      const p = await c2.newPage(); await p.addInitScript((d) => { try { localStorage.setItem("cwp-easier-reading", d ? "1" : "0"); } catch (e) {} }, dys);
      await p.goto(base + "verify.html"); await p.waitForFunction(() => window.__verify);
      for (const [label, q] of SHOW) {
        if (q) { await p.fill("#code", q[0]); await p.fill("#name", q[1]); await p.click("button.go"); await p.waitForFunction(() => { const a = document.querySelector("#answer .ans"); return a && !a.classList.contains("wait"); }); }
        await p.evaluate(() => { document.activeElement && document.activeElement.blur(); scrollTo(0, 0); });
        const r = await contrast(p); runs += r.n;
        r.bad.forEach(b => fail("contrast", `${vp.name}${dys ? ", easier reading" : ""}, ${label}: ${b}`));
        if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) fail("phone", `${vp.name}${dys ? ", easier reading" : ""}, ${label}: the page scrolls sideways`);
      }
      const go = await p.$("button.go"); await go.hover(); await p.waitForTimeout(120);
      (await contrast(p)).bad.forEach(b => fail("contrast", `${vp.name}${dys ? ", easier reading" : ""}, the button hovered: ${b}`));
      await c2.close();
    }
  } catch (e) { fail("run", "stopped early: " + String(e.message).split("\n")[0]); }
  finally { await browser.close(); srv.close(); }
  return { fails, runs };
}

const PLANTS = {
  fpnoname: { catches: "fingerprint", fn: s => s.replace('return "cwp-verify-v1|" + normCode(code) + "|" + normName(name);', 'return "cwp-verify-v1|" + normCode(code) + "|" + String(name);') },
  tierfromcode: { catches: "genuine", fn: s => s.replace('["Tier", TIERS[e.tier === "V" ? "V" : "C"]],', '["Tier", TIERS.V],') },
  levelunchecked: { catches: "not found", fn: s => s.replace("if (!e || e.lab !== p.lab || +e.level !== p.level) return say(", "if (!e) return say(") },
  noalpha: { catches: "refused", fn: s => s.replace("for (var i = 0; i < 8; i++) if (ALPHA.indexOf(m[2][i]) < 0) return null;", "") },
  codealone: { catches: "refused", fn: s => s.replace('if (!normName(name)) return say("bad", "✗", "No name typed"', 'if (false) return say("bad", "✗", "No name typed"') },
  listcached: { catches: "list", fn: s => s.replace(".catch(function (e) { listP = null; throw e; });", ";") },
  sendsname: { catches: "privacy", fn: s => s.replace('if (!listP) listP = fetch(LIST, { cache: "no-store" })', 'if (!listP) listP = fetch(LIST + "?n=" + encodeURIComponent(document.getElementById("name").value), { cache: "no-store" })') },
  ownkey: { catches: "reading", fn: s => s.replace('var KEY = "cwp-easier-reading"', 'var KEY = "hub-easier-reading"') },
  nohash: { catches: "reading", fn: s => s.replace('function fromLink() { var h = /[#&]code=([^&]+)/.exec(location.hash || "");', 'function fromLink() { var h = null;') },
  oknotmarked: { catches: "genuine", fn: s => s.replace('say("ok", "✓", "Genuine: on the verify list"', 'say("ok", null, "Genuine: on the verify list"') },
  faintgreen: { catches: "contrast", fn: s => s.replace("--ok: #0b5a2a;", "--ok: #2f9e55;") },
  fainthint: { catches: "contrast", fn: s => s.replace("--muted: #34405e;", "--muted: #7d879c;") },
  sideways: { catches: "phone", fn: s => s.replace("  .ans dd { margin: 0; overflow-wrap: anywhere; }", "  .ans dd { margin: 0; white-space: nowrap; }") },
};

if (process.argv.includes("--plant")) {
  let all = true, port = 8981;
  const only = (process.argv.find(a => a.startsWith("--only=")) || "").slice(7).split(",").filter(Boolean);   /* --only=a,b: just those plants */
  for (const [name, p] of Object.entries(PLANTS).filter(([n]) => !only.length || only.includes(n))) {
    const dir = mkdtempSync(join(tmpdir(), "cwcc-v-")); for (const f of ["verify.html", "verify-list.json", "index.html"]) cpSync(join(ROOT, f), join(dir, f));
    const src = readFileSync(join(dir, "verify.html"), "utf8"); const out = p.fn(src);
    if (out === src) { console.log(`  MISSED  ${name.padEnd(15)} (the plant did not apply — it tests nothing)`); all = false; continue; }
    writeFileSync(join(dir, "verify.html"), out);
    const { fails } = await run(dir, port++);
    const caught = fails.some(f => f.startsWith(p.catches + " —"));
    console.log(`  ${caught ? "caught " : "MISSED "} ${name.padEnd(15)} (expected a "${p.catches}" failure)`);
    if (!caught) { all = false; console.log("      got: " + (fails.slice(0, 2).join(" | ") || "nothing")); }
  }
  console.log(all ? `\nall ${only.length || Object.keys(PLANTS).length} plants caught.` : "\nA PLANT WAS MISSED.");
  process.exit(all ? 0 : 1);
} else {
  const { fails, runs } = await run(ROOT, 8980);
  if (fails.length) { console.log("FAILURES:\n  " + fails.join("\n  ")); process.exit(1); }
  console.log(`Verify page: the labs' fingerprints; genuine, Completed and verified lines told apart; misspelt names, changed levels and mismatched lines refused; bad codes and missing names refused with the reason; an unreachable list said and read again; the repo's list holds no names; nothing typed sent; easier reading shared and kept; a certificate's link fills the code; AAA on painted pixels (${runs} text runs, desk and phone, easier reading off and on, every answer, the button hovered); nothing scrolls sideways.`);
}

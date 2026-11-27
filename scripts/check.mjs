// Verificare cap-coadă în browser, la 4 lățimi. Folosire: node scripts/check.mjs <url-de-bază-cu-/-la-final>
import { chromium, devices } from "playwright";
const U = process.argv[2] ?? "http://localhost:4455/";
const b = await chromium.launch();
let fails = 0;
const check = (c, msg) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${msg}`); };
const CAR = "masini/audi-a4-avant-40-tdi-2020/";

const sizes = [
  ["mobil 375", { ...devices["iPhone 13"], viewport: { width: 375, height: 812 } }],
  ["tabletă 768", { viewport: { width: 768, height: 1024 } }],
  ["desktop 1280", { viewport: { width: 1280, height: 800 } }],
  ["desktop 1920", { viewport: { width: 1920, height: 1080 } }],
];
for (const [name, opts] of sizes) {
  const ctx = await b.newContext(opts);
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  const bad = []; p.on("response", (r) => r.status() >= 400 && !r.url().includes("nu-exista") && bad.push(r.status() + " " + r.url()));
  const mobile = opts.viewport.width < 1024;
  console.log(`\n== ${name}`);

  await p.goto(U, { waitUntil: "networkidle" });
  const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(sw <= 0, `fără scroll orizontal (${sw}px)`);
  check(await p.isVisible("text=Site demonstrativ realizat de Manotek — firmă fictivă"), "banda demo vizibilă");
  check((await p.locator("h1").count()) === 1, "un singur h1");
  const hrefs = await p.$$eval('a[href*="#"]', (as) => [...new Set(as.filter((a) => new URL(a.href).pathname === location.pathname).map((a) => new URL(a.href).hash))].filter((h) => h.length > 1));
  const missing = await p.evaluate((hs) => hs.filter((h) => !document.getElementById(h.slice(1))), hrefs);
  check(missing.length === 0, `toate ancorele au țintă ${missing}`);

  // meniu
  if (mobile) {
    await p.click('button[aria-controls="meniu-mobil"]'); await p.click('#meniu-mobil a[href$="#servicii"]'); await p.waitForTimeout(1500);
    check(!(await p.locator("#meniu-mobil").isVisible()), "meniul mobil se închide după click");
    check(await p.locator('div.fixed a:has-text("Sună")').isVisible() && await p.locator('div.fixed a:has-text("WhatsApp")').isVisible(), "bara fixă jos: Sună + WhatsApp");
    check(!(await p.locator('aside[aria-label="Filtre stoc"]').isVisible()), "filtrele laterale ascunse pe mobil");
  } else {
    await p.click('nav[aria-label="Principal"] a[href$="#servicii"]'); await p.waitForTimeout(1500);
    check(!(await p.locator('button[aria-controls="filtre-mobil"]').isVisible()), "butonul Filtre ascuns pe desktop");
  }
  const top = await p.evaluate(() => Math.round(document.getElementById("servicii").getBoundingClientRect().top));
  check(top >= 0 && top < 160, `#servicii sub header (${top}px)`);

  // imagini
  await p.goto(U, { waitUntil: "networkidle" });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
  await p.waitForTimeout(1200);
  const imgs = await p.$$eval("img", (xs) => xs.filter((x) => x.offsetParent !== null).map((x) => ({ s: x.currentSrc, ok: x.complete && x.naturalWidth > 0, alt: x.alt })));
  const broken = imgs.filter((i) => !i.ok || !i.alt);
  if (broken.length) console.log(JSON.stringify(broken).slice(0, 600));
  check(broken.length === 0, `toate cele ${imgs.length} poze vizibile se încarcă și au alt ${broken.map((x) => x.s).join(" ")}`);
  check((await p.locator("img").first().getAttribute("loading")) !== "lazy", "poza hero nu e lazy");

  // căutare rapidă din hero → stoc filtrat
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
  const hero = p.locator('form[role="search"]');
  await hero.locator('select[name="marca"]').selectOption("Audi"); await hero.locator('button[type=submit]').click(); await p.waitForTimeout(900);
  const count = async () => Number((await p.locator('#stoc [aria-live="polite"] strong').innerText()).trim());
  check((await count()) === 3 && p.url().includes("marca=Audi"), `căutare rapidă: Audi → ${await count()} mașini, URL ${new URL(p.url()).search}`);
  await hero.locator('select[name="marca"]').selectOption(""); await hero.locator('select[name="buget"]').selectOption("15000"); await hero.locator('select[name="caroserie"]').selectOption("Break"); await hero.locator('button[type=submit]').click(); await p.waitForTimeout(900);
  check((await count()) === 3, `căutare rapidă: Break până la 15.000 € → ${await count()}`);
  // URL cu filtre la încărcare
  await p.goto(U + "?caroserie=SUV#stoc", { waitUntil: "networkidle" }); await p.waitForTimeout(500);
  check((await count()) === 4, `URL ?caroserie=SUV → ${await count()} mașini`);

  // filtre
  await p.goto(U, { waitUntil: "networkidle" });
  if (mobile) { await p.click('button[aria-controls="filtre-mobil"]'); await p.waitForTimeout(500); }
  const scope = mobile ? p.locator("#filtre-mobil") : p.locator('aside[aria-label="Filtre stoc"]');
  await scope.locator('button:has-text("Hibrid")').click(); await p.waitForTimeout(500);
  check((await count()) === 3, `filtru Hibrid → ${await count()}`);
  await scope.locator('button:has-text("Hibrid")').click();
  await scope.locator('button:has-text("Automată")').click(); await p.waitForTimeout(300);
  const nAuto = await count();
  await scope.locator("#f-pret").fill("15000"); await p.waitForTimeout(500);
  check(nAuto === 8 && (await count()) === 1, `Automată → ${nAuto}, + preț ≤ 15.000 € → ${await count()}`);
  await scope.locator('button:has-text("Resetează")').press("Enter"); await p.waitForTimeout(500);
  await scope.locator("select").nth(2).selectOption("100000"); await p.waitForTimeout(400);
  check((await count()) === 6, `km sub 100.000 → ${await count()}`);
  await scope.locator("select").nth(1).selectOption("2020"); await p.waitForTimeout(400);
  check((await count()) === 4, `+ an din 2020 → ${await count()}`);
  await scope.locator('button:has-text("Resetează")').press("Enter"); await p.waitForTimeout(400);
  if (mobile) { await p.keyboard.press("Escape"); await p.waitForTimeout(500); check(!(await p.locator("#filtre-mobil").isVisible()), "panou filtre mobil: Esc închide"); }
  await p.selectOption("#sort", "pret-asc"); await p.waitForTimeout(700);
  const prices = await p.$$eval("#stoc ul li article .font-display.text-\\[1\\.9rem\\]", (xs) => xs.map((x) => Number(x.textContent.replace(/\D/g, ""))));
  check(prices.length === 14 && prices.every((v, i) => !i || prices[i - 1] <= v), `sortare preț crescător (${prices.slice(0, 3)}…)`);
  await p.selectOption("#sort", "km-asc"); await p.waitForTimeout(700);
  check((await p.locator("#stoc article h3").first().innerText()).includes("Golf 8"), "sortare km: primul e Golf 8 (62.000 km)");

  // formular Vinde-ne mașina
  const vf = p.locator("#vinde form");
  await vf.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check((await vf.locator(".field-err").count()) === 7, `vinde: formular gol → ${await vf.locator(".field-err").count()} erori`);
  await vf.locator("[name=marca]").fill("Dacia"); await vf.locator("[name=model]").fill("Logan"); await vf.locator("[name=an]").fill("2015"); await vf.locator("[name=km]").fill("160000");
  await vf.locator("[name=stare]").selectOption("Bună"); await vf.locator("[name=telefon]").fill("0722 123 456"); await vf.locator("[name=acord]").check();
  await vf.locator("button[type=submit]").click(); await p.waitForTimeout(300);
  check(await vf.locator(".note-demo").isVisible(), "vinde: endpoint placeholder → mesaj demo");
  const vwa = decodeURIComponent(await vf.locator('a:has-text("WhatsApp")').getAttribute("href"));
  check(vwa.includes("Dacia") && vwa.includes("160000"), "vinde: link WhatsApp precompletat");

  // FAQ
  await p.click("#intrebari summary >> nth=0");
  check(await p.locator("#intrebari details >> nth=0").evaluate((d) => d.open), "FAQ: acordeonul se deschide");

  // pagina mașinii
  await p.goto(U + CAR, { waitUntil: "networkidle" });
  const t = await p.title();
  check(t.includes("Audi A4 Avant 2020") && t.includes("27.900 €"), `titlu pagină mașină: „${t}”`);
  check((await p.getAttribute('meta[property="og:image"]', "content")).includes("og/a4.jpg"), "OG cu poza mașinii");
  const ld = await p.$$eval('script[type="application/ld+json"]', (xs) => xs.map((x) => JSON.parse(x.textContent)));
  check(ld.some((x) => x["@type"] === "AutoDealer") && ld.some((x) => Array.isArray(x["@type"]) && x["@type"].includes("Car") && x.offers.price === 27900), "schema.org AutoDealer + Car cu preț");
  const sw2 = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(sw2 <= 0, `pagina mașinii fără scroll orizontal (${sw2}px)`);
  const wam = decodeURIComponent(await p.locator('a:has-text("WhatsApp despre această mașină")').getAttribute("href"));
  check(wam.includes("Audi A4 Avant 40 TDI S tronic") && wam.includes("27.900"), "WhatsApp precompletat cu modelul");
  const btnOk = await p.locator('a:has-text("WhatsApp despre această mașină")').evaluate((a) => a.scrollWidth <= a.clientWidth + 1);
  check(btnOk, "textul butonului WhatsApp încape");
  // galerie
  await p.click('button[aria-label="Poza următoare"] >> nth=0'); await p.waitForTimeout(600);
  check(/2\/5/.test(await p.locator('button:has-text("Mărește")').innerText()), "galerie: butonul următor");
  const box = await p.locator(".aspect-\\[3\\/2\\].overflow-hidden.rounded-2xl").first().boundingBox();
  await p.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2); await p.mouse.down();
  await p.mouse.move(box.x + box.width * 0.3, box.y + box.height / 2, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(700);
  check(/3\/5/.test(await p.locator('button:has-text("Mărește")').innerText()), "galerie: swipe stânga → poza 3");
  await p.click('button:has-text("Mărește")'); await p.waitForTimeout(400);
  const open = await p.evaluate(() => document.querySelector("dialog")?.open);
  await p.keyboard.press("ArrowRight"); await p.waitForTimeout(500);
  const cap = await p.textContent("dialog figcaption");
  await p.keyboard.press("Escape"); await p.waitForTimeout(400);
  const back = await p.evaluate(() => document.activeElement?.textContent ?? "");
  check(open && /^4 \/ 5/.test(cap) && back.includes("Mărește"), `lightbox: deschide, săgeată (${cap?.slice(0, 5)}), Esc, focus înapoi`);
  // calculator
  const calc = p.locator('aside[aria-label="Calculator rată"]');
  const r1 = await calc.locator("[aria-live]").innerText();
  await calc.locator('button:has-text("60 luni")').click(); await calc.locator('input[type=number]').fill("0"); await p.waitForTimeout(200);
  const r2 = await calc.locator("[aria-live]").innerText();
  check(/560 €/.test(r1) && /372 €/.test(r2) && (await calc.innerText()).includes("Calcul orientativ, oferta reală vine de la firma de leasing"), `calculator: 48 luni 9,5% → 560 €; 60 luni 0% → ${r2.split("\n")[1]}`);
  // test drive
  const tf = p.locator("#test-drive form");
  await tf.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check((await tf.locator(".field-err").count()) === 5 && (await p.evaluate(() => document.activeElement?.getAttribute("name"))) === "nume", "test drive: formular gol → 5 erori, focus pe Nume");
  check((await tf.locator("[name=masina]").inputValue()).includes("Audi A4 Avant"), "test drive: mașina precompletată");

  for (const [path, txt] of [["confidentialitate/", "confidențialitate"], ["cookies/", "cookies"]]) {
    const r = await p.goto(U + path, { waitUntil: "networkidle" });
    check(r.status() === 200 && (await p.title()).includes(txt) && (await p.isVisible("text=Text exemplu — de verificat")), `/${path}: 200, marcat text exemplu`);
  }
  const r404 = await p.goto(U + "nu-exista/");
  check(r404.status() === 404 && (await p.title()).includes("Pagina nu există"), "404 personalizat");
  const realErrs = errs.filter((e) => !/404|Failed to load resource/.test(e));
  check(realErrs.length === 0, `fără erori în consolă ${realErrs.join(" | ")}`);
  check(bad.length === 0, `fără resurse lipsă ${bad.join(" | ")}`);
  await ctx.close();
}

// reduced motion: conținutul e vizibil fără animații
{
  const ctx = await b.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage(); await p.goto(U, { waitUntil: "networkidle" });
  const tf = await p.locator("main img").first().evaluate((x) => getComputedStyle(x.parentElement).transform);
  check(tf === "none" || tf === "matrix(1, 0, 0, 1, 0, 0)", `prefers-reduced-motion: hero fără animație (${tf})`);
  await ctx.close();
}
const sm = await (await fetch(U + "sitemap.xml")).text();
check((sm.match(/\/masini\//g) ?? []).length === 14, `sitemap: ${(sm.match(/\/masini\//g) ?? []).length} mașini`);
for (const f of ["robots.txt", "og.jpg", "icon.svg", "apple-icon.png"]) { const r = await fetch(U + f); check(r.ok, `/${f} ${r.status}`); }
console.log(`\n${fails ? fails + " PROBLEME" : "TOTUL OK"}`);
await b.close();
process.exit(fails ? 1 : 0);

const S = window.SITE, P = window.PRODUCTS;
const $ = (q, r = document) => r.querySelector(q);
const wa = t => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const ext = a => { a.target = "_blank"; a.rel = "noopener"; };
document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa("Hello M Zaman Virk (VIRK TECH), I would like to know more."); ext(a); });
document.querySelectorAll("[data-ig]").forEach(a => { a.href = "https://instagram.com/" + S.instagram; ext(a); });
document.querySelectorAll("[data-yt]").forEach(a => { a.href = "https://youtube.com/@" + S.youtube; ext(a); });
[["logo", S.logo], ["portrait", S.portrait]].forEach(([id, src]) => {
  const e = document.getElementById(id); e.onerror = () => e.remove(); e.src = src;
});
$("#year").textContent = new Date().getFullYear();

const SERVICES = [
  ["AI content creation", "Scripts, visuals and workflows made with AI tools."],
  ["Professional video editing", "Cinematic edits for YouTube and brands."],
  ["YouTube automation", "Systems that speed up channel production."],
  ["Web development", "Fast, responsive, search-friendly websites."],
  ["Website development", "Professional, fast websites like this one, built for your business."],
  ["Website traffic", "Buy traffic for your website. Ask which option fits."],
  ["Portfolio website design", "Get a personal portfolio website designed for you, like our live example."],
  ["Online work training", "Learn how online work is done and get guidance to start."],
  ["Website monetization guidance", "Prepare your site to earn from ad networks."],
  ["Digital business solutions", "Tell us the problem, we suggest the setup."]
];
$("#svc").innerHTML = SERVICES.map(([t, d]) =>
  `<a class="card" href="${wa("Hello M Zaman Virk (VIRK TECH), I am interested in: " + t)}" target="_blank" rel="noopener"><h3>${t}</h3><p>${d}</p><span class="more">Ask on WhatsApp</span></a>`).join("");

let shown = [];
let cat = "All", q = "";
const cats = ["All", ...new Set(P.map(p => p.category))];
$("#chips").innerHTML = cats.map(c => `<button class="chip${c === "All" ? " on" : ""}">${c}</button>`).join("");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function draw() {
  const list = shown = P.filter(p => (cat === "All" || p.category === cat) && (p.title + p.desc + p.category).toLowerCase().includes(q));
  $("#grid").innerHTML = list.length ? list.map((p, i) => `
    <article class="card prod">
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : ""}
      <small>${esc(p.category)}</small><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
      ${p.demo ? `<small class="note">${esc(p.note || "View-only demo. Code is delivered after purchase.")}</small>` : ""}
      <b class="price">${p.price ? esc(p.price) : "Price on WhatsApp"}</b>
      <div class="row">${p.demo ? `<button class="btn" data-demo="${i}">View demo</button>` : ""}
      <a class="btn red" href="${wa("Hello M Zaman Virk (VIRK TECH), I am interested in: " + p.title)}" target="_blank" rel="noopener">${esc(p.cta || "Buy on WhatsApp")}</a></div>
    </article>`).join("") : `<p class="lead">No products match. Try another word or category.</p>`;
}
$("#chips").onclick = e => {
  if (!e.target.classList.contains("chip")) return;
  cat = e.target.textContent;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === e.target));
  draw();
};
$("#search").oninput = e => { q = e.target.value.trim().toLowerCase(); draw(); };
draw();

const M = $("#modal"), F = $("#mf");
function closeDemo() { M.hidden = true; F.src = "about:blank"; document.body.style.overflow = ""; }
$("#grid").onclick = e => {
  const b = e.target.closest("[data-demo]"); if (!b) return;
  const p = shown[+b.dataset.demo];
  $("#mt").textContent = p.title;
  $("#mbuy").href = wa(p.cta ? "Hello M Zaman Virk (VIRK TECH), I am interested in: " + p.title : "Hello M Zaman Virk (VIRK TECH), I want to buy the code for: " + p.title);
  $("#mbuy").textContent = p.cta || "Buy this code";
  $("#mn").textContent = p.note || "View-only demo. Code is delivered after purchase.";
  const ex = /^https?:/.test(p.demo); $("#mopen").hidden = !ex; if (ex) { $("#mopen").href = p.demo; }
  F.src = p.demo; M.hidden = false; document.body.style.overflow = "hidden"; $("#mx").focus();
};
$("#mx").onclick = closeDemo;
M.onclick = e => { if (e.target === M) closeDemo(); };
addEventListener("keydown", e => { if (e.key === "Escape" && !M.hidden) closeDemo(); });

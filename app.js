/* Builds the page from data.js. No framework, no build step. */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (sel, root) => (root || document).querySelector(sel);

function el(tag, attrs, kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    if (k === "text") e.textContent = attrs[k];
    else if (k === "class") e.className = attrs[k];
    else e.setAttribute(k, attrs[k]);
  }
  if (kids) for (const c of [].concat(kids)) if (c) e.append(c);
  return e;
}
function link(label, url) { return el("a", { class: "src", href: url, text: label }); }
function stanceVar(node, s) { node.style.setProperty("--stance", "var(--" + s + ")"); return node; }
function face(p, cls) { return stanceVar(el("span", { class: cls || "face", "aria-hidden": "true", text: p.i }), p.s); }
const lastName = p => p.n.split(" ").slice(-1)[0];
const byCamp = s => PEOPLE.filter(p => p.s === s).sort((a, b) => a.rank - b.rank);
const CAMP_ORDER = ["warn", "other", "skeptic"];
const TABLE_ORDER = CAMP_ORDER.flatMap(byCamp);
/* Least to most alarmed: the table order, reversed. */
const SPECTRUM = TABLE_ORDER.slice().reverse();
const lower = s => s.charAt(0).toLowerCase() + s.slice(1);

/* ---------- Hero: the live spectrum ---------- */
(function stage() {
  const spec = $("#spec"), focus = $("#focus"), toggle = $("#tourToggle");
  /* Three lanes, left to right from least to most alarmed. Chip order matches SPECTRUM. */
  const pts = [];
  ["skeptic", "other", "warn"].forEach(s => {
    const list = byCamp(s).slice().reverse();
    const names = el("div", { class: "names" });
    list.forEach(p => {
      const b = stanceVar(el("button", { class: "pt", type: "button", "aria-pressed": "false", "aria-label": p.n + ". " + p.one }, [el("span", { class: "dot " + p.s }), lastName(p)]), p.s);
      names.append(b); pts.push(b);
    });
    const num = el("b", { text: reduceMotion ? String(list.length) : "0", "data-n": String(list.length) });
    const lane = stanceVar(el("div", { class: "lane" }, [el("div", { class: "lane-h" }, [num, el("span", { text: lower(STANCE[s]) })]), names]), s);
    lane.style.setProperty("--n", list.length);
    spec.append(lane);
  });
  if (!reduceMotion) {
    const t0 = performance.now();
    (function tick(t) {
      const k = Math.min(1, (t - t0 - 500) / 900);
      spec.querySelectorAll("b[data-n]").forEach(b => b.textContent = String(Math.round(+b.dataset.n * Math.max(0, 1 - Math.pow(1 - k, 3)))));
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }

  let current = -1, timer = null, touring = !reduceMotion, visible = true;
  const DUR = 4200;
  function show(i, fromTour) {
    current = i;
    const p = SPECTRUM[i];
    pts.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    const [glyph, tlabel] = TREND[p.tr];
    stanceVar(focus, p.s);
    focus.replaceChildren(
      el("div", null, [
        el("div", { class: "focus-who" }, [face(p, "avatar"), el("div", null, [el("div", { class: "focus-name", text: p.n }), el("div", { class: "focus-role", text: p.sr })])]),
        el("p", { class: "focus-one", text: p.one })
      ]),
      el("div", { class: "focus-side" }, [
        el("dl", { class: "kv", style: "margin:0" }, [el("dt", { text: "Stated odds" }), el("dd", { text: p.ob || "No number" })]),
        el("dl", { class: "kv", style: "margin:0" }, [el("dt", { text: "Over time" }), el("dd", { text: glyph + " " + tlabel })]),
        el("dl", { class: "kv", style: "margin:0" }, [el("dt", { text: "Slow AI down?" }), el("dd", { text: p.sd === "none" ? "Unclear" : SLOW[p.sd] })]),
        el("a", { href: "#p-" + p.id, text: "Open " + lastName(p) + "’s full record" })
      ]),
      el("span", { class: "focus-bar" + (fromTour && touring ? " run" : "") })
    );
    focus.style.setProperty("--dur", DUR + "ms");
    if (!reduceMotion) { focus.classList.remove("swap"); void focus.offsetWidth; focus.classList.add("swap"); }
  }
  function setTour(on) {
    touring = on;
    clearInterval(timer);
    toggle.textContent = on ? "Pause the tour" : "Play the tour";
    toggle.setAttribute("aria-pressed", String(on));
    if (on) {
      show(current < 0 ? 0 : current, true);
      timer = setInterval(() => { if (visible && !document.hidden) show((current + 1) % SPECTRUM.length, true); }, DUR);
    } else {
      const bar = $(".focus-bar", focus); if (bar) bar.classList.remove("run");
    }
  }
  pts.forEach((b, i) => {
    b.addEventListener("click", () => { setTour(false); show(i); });
    b.addEventListener("focus", () => { if (b.matches(":focus-visible")) { setTour(false); show(i); } });
    b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { setTour(false); show(i); } });
  });
  toggle.addEventListener("click", () => setTour(!touring));
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.2 }).observe(spec);
  /* Start on a mid-spectrum person so both ends are visible around the selection. */
  current = 0;
  if (touring) setTour(true); else { show(SPECTRUM.length - 4); setTour(false); }
})();

/* ---------- Statement that lights up as you scroll ---------- */
(function statement() {
  const p = $("#statementText");
  const parts = [["Most of them say", ""], ["the danger is real.", "k-warn"], ["They split on", ""], ["how likely it is,", "k-accent"], ["how soon it comes,", "k-other"], ["and", ""], ["whether to slow down.", "k-skeptic"]];
  const words = [];
  p.textContent = "";
  parts.forEach(([text, cls]) => text.split(" ").forEach(w => { const s = el("span", { class: "w " + cls, text: w }); words.push(s); p.append(s, " "); }));
  if (reduceMotion) { words.forEach(w => w.classList.add("on")); return; }
  let ticking = false;
  function update() {
    ticking = false;
    const r = p.getBoundingClientRect(), vh = innerHeight;
    const k = Math.max(0, Math.min(1, (vh * 0.86 - r.top) / (vh * 0.52 + r.height * 0.4)));
    const lit = Math.round(k * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

/* ---------- Odds chart ---------- */
(function odds() {
  const tip = $("#tip"), list = $("#oddsList");
  ODDS.forEach((o, i) => {
    const single = o.lo === o.hi;
    const bar = el("span", { class: "bar" + (single ? " point" : "") });
    bar.style.left = o.lo + "%";
    bar.style.setProperty("--i", i);
    if (!single) bar.style.width = "calc(" + (o.hi - o.lo) + "% + 14px)";
    const row = el("li", { class: "odds-row", tabindex: "0", "aria-label": o.n + ": " + o.v + ". " + o.m + "." }, [
      el("div", { class: "odds-who" }, [el("strong", { text: o.n }), el("span", null, [o.m + ". ", link(o.src, o.url)])]),
      el("div", { class: "track" }, bar), el("div", { class: "odds-val", text: o.v })
    ]);
    const track = $(".track", row);
    const show = ev => {
      tip.replaceChildren(el("b", { text: o.n + ": " + o.v }), o.m + ". Source: " + o.src + ".");
      const r = track.getBoundingClientRect();
      const x = ev && ev.clientX ? ev.clientX : r.left + r.width * (o.lo + o.hi) / 200;
      tip.style.left = Math.max(12, Math.min(innerWidth - 292, x + 14)) + "px";
      tip.style.top = Math.max(12, r.top - 62) + "px";
      tip.classList.add("on");
    };
    const hide = () => tip.classList.remove("on");
    track.addEventListener("mousemove", show);
    track.addEventListener("mouseleave", hide);
    row.addEventListener("focus", () => show());
    row.addEventListener("blur", hide);
    list.append(row);
  });
  $("#noNum").append(...NONUM.map(([n, w]) => el("div", null, [el("strong", { text: n }), el("span", { text: w })])));
})();

/* ---------- Tallies ---------- */
function tally(targetId, key, order, labels) {
  const ul = document.getElementById(targetId);
  order.forEach(k => {
    const list = PEOPLE.filter(p => p[key] === k);
    if (!list.length) return;
    ul.append(el("li", null, [
      el("span", { class: "tally-n", text: String(list.length) }),
      el("span", { class: "tally-l" }, [labels[k], el("span", { class: "units", "aria-hidden": "true" }, list.map((_, i) => { const u = el("i"); u.style.setProperty("--i", i); return u; }))]),
      el("span", { class: "tally-names", text: list.map(lastName).join(", ") })
    ]));
  });
}
tally("slowTally", "sd", ["yes", "open", "no", "none"], SLOW);
tally("trendTally", "tr", ["steady", "up", "swing", "down", "unknown"], { steady: "Steady", up: "More worried", swing: "Back and forth", down: "More hopeful", unknown: "Too little to tell" });

/* ---------- The record, year by year ---------- */
(function record() {
  const FIRST = 2010, LAST = 2026;
  const yearOf = when => {
    if (/2000s/.test(when)) return FIRST;
    const m = when.match(/(\d{4})/); if (!m) return null;
    return Math.max(FIRST, +m[1] - (/^Pre-/.test(when) ? 1 : 0));
  };
  const items = [];
  TABLE_ORDER.forEach(p => p.t.forEach(([when, text, src, url]) => { const y = yearOf(when); if (url && y) items.push({ p, when, text, src, url, y }); }));
  const years = []; for (let y = FIRST; y <= LAST; y++) years.push(y);
  const perYear = y => items.filter(it => it.y === y);
  const max = Math.max(...years.map(y => perYear(y).length));
  const grid = $("#recGrid"), listEl = $("#recList"), yearEl = $("#recYear"), countEl = $("#recCount"), slider = $("#recSlider"), play = $("#recPlay");
  const label = y => y === FIRST ? "Earlier" : String(y);

  grid.append(el("span"));
  const heads = years.map(y => {
    const n = perYear(y).length;
    const bar = el("i"); bar.style.height = Math.round((n / max) * 40) + "px";
    const h = el("button", { class: "rec-h", type: "button", "aria-label": label(y) + ": " + n + " statements" }, [bar, y === FIRST ? "Pre" : "’" + String(y).slice(2)]);
    h.addEventListener("click", () => { stop(); select(y); });
    grid.append(h);
    return h;
  });
  const cells = {};
  TABLE_ORDER.forEach(p => {
    grid.append(el("a", { class: "rec-name", href: "#p-" + p.id }, [el("span", { class: "dot " + p.s }), lastName(p)]));
    years.forEach(y => {
      const c = el("span", { class: "rec-c" });
      items.filter(it => it.p === p && it.y === y).forEach(it => {
        const d = stanceVar(el("button", { class: "rec-d", type: "button", "aria-label": p.n + ", " + it.when + ": " + it.text }), p.s);
        d.addEventListener("click", () => { stop(); select(y, it); });
        it.dot = d;
        c.append(d);
      });
      (cells[y] = cells[y] || []).push(c);
      grid.append(c);
    });
  });

  let year = LAST, timer = null;
  function select(y, hit) {
    year = y;
    slider.value = String(y);
    yearEl.textContent = label(y);
    years.forEach((yy, i) => { heads[i].classList.toggle("sel", yy === y); cells[yy].forEach(c => c.classList.toggle("sel", yy === y)); });
    const here = perYear(y);
    const who = new Set(here.map(it => it.p.id)).size;
    countEl.textContent = here.length ? here.length + (here.length === 1 ? " statement from " : " statements from ") + who + (who === 1 ? " person" : " people") : "Nothing collected for this year";
    items.forEach(it => it.dot.classList.toggle("hit", it === hit));
    listEl.replaceChildren(...here.map((it, i) => {
      const li = el("li", it === hit ? { class: "hit" } : null, [
        el("b", null, [el("span", { class: "dot " + it.p.s }), it.p.n, el("span", { class: "when", text: it.when })]),
        it.text + " ", link(it.src, it.url)
      ]);
      li.style.setProperty("--i", i);
      return li;
    }));
    const h = heads[years.indexOf(y)];
    const sc = $("#recScroll");
    if (sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: Math.max(0, h.offsetLeft - sc.clientWidth / 2), behavior: reduceMotion ? "auto" : "smooth" });
  }
  function stop() { clearInterval(timer); timer = null; play.textContent = "Play the record"; play.setAttribute("aria-pressed", "false"); }
  play.addEventListener("click", () => {
    if (timer) return stop();
    play.textContent = "Pause"; play.setAttribute("aria-pressed", "true");
    select(year >= LAST ? FIRST : year + 1);
    timer = setInterval(() => { if (year >= LAST) return stop(); select(year + 1); }, 1500);
  });
  slider.min = String(FIRST); slider.max = String(LAST);
  slider.addEventListener("input", () => { stop(); select(+slider.value); });
  select(LAST);
})();

/* ---------- At a glance ---------- */
(function glanceTable() {
  const glance = $("#glanceTable");
  CAMP_ORDER.forEach(s => {
    const list = byCamp(s);
    glance.append(el("div", { class: "g-group" }, [el("span", { class: "dot " + s }), STANCE[s], el("span", { class: "count", text: String(list.length) })]));
    list.forEach(p => {
      const [glyph, tlabel] = TREND[p.tr];
      glance.append(el("a", { class: "g-row", href: "#p-" + p.id }, [
        el("span", { class: "g-who" }, [face(p), el("span", null, [el("span", { class: "g-name", text: p.n }), el("span", { class: "g-role", text: p.sr })])]),
        el("span", { class: "g-one", text: p.one }),
        el("span", { class: "g-odds" + (p.ob ? "" : " none") }, [el("span", { class: "g-lab", text: "Stated odds" }), p.ob || "No number"]),
        el("span", { class: "g-trend" }, [el("span", { class: "g-lab", text: "Over time" }), el("b", { "aria-hidden": "true", text: glyph }), tlabel]),
        el("span", { class: "g-slow" + (p.sd === "none" ? " none" : "") }, [el("span", { class: "g-lab", text: "Slow down?" }), p.sd === "none" ? "Unclear" : SLOW[p.sd].replace(" to it", "")])
      ]));
    });
  });
  glance.append(el("p", { class: "glance-note", text: "“Unclear” means no clear position on slowing down was found in the sources used here." }));
})();

/* ---------- Cards ---------- */
function tnBox(label, entry) {
  const [when, text, src, url] = entry;
  return el("div", null, [el("span", { class: "when" }, [el("span", { text: label }), when]), text + " ", url ? link(src, url) : null]);
}
function card(p) {
  const c = stanceVar(el("article", { class: "card", id: "p-" + p.id, "data-stance": p.s, "data-rv": "" }), p.s);
  const [glyph, tlabel] = TREND[p.tr];
  c.append(
    el("div", { class: "card-head" }, [face(p, "avatar"), el("div", null, [el("h4", { text: p.n }), el("div", { class: "role", text: p.r })])]),
    el("p", { class: "one", text: p.one }),
    el("div", { class: "tags" }, [
      el("span", { class: "pill" }, [el("span", { class: "dot " + p.s }), STANCE_ONE[p.s]]),
      el("span", { class: "pill quiet", text: glyph + " " + tlabel })
    ]),
    el("dl", { class: "facts" }, [
      el("div", null, [el("dt", { text: "Stated odds" }), el("dd", { text: p.o })]),
      el("div", null, [el("dt", { text: "Slow AI down?" }), el("dd", { text: p.sdn })])
    ]),
    el("div", { class: "tn" }, [tnBox("Then", p.t[0]), tnBox("Now", p.t[p.t.length - 1])]),
    el("p", { class: "shift" }, [el("span", { text: "How it moved: " }), p.shift]),
    el("details", { class: "record" }, [
      el("summary", { text: "Full record, " + p.t.length + " dated statements" }),
      el("ol", { class: "tl" }, p.t.map(([when, text, src, url]) => el("li", null, [el("time", { text: when }), el("span", null, [text + " ", url ? link(src, url) : null])])))
    ])
  );
  c.addEventListener("pointermove", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  return c;
}
const leaders = $("#leaders"), scientists = $("#scientists");
PEOPLE.forEach(p => (p.g === "leader" ? leaders : scientists).append(card(p)));

/* ---------- Filters ---------- */
const filters = $("#filters");
[["all", "Everyone", PEOPLE.length]].concat(CAMP_ORDER.map(s => [s, STANCE[s], byCamp(s).length])).forEach(([key, label, count]) => {
  const b = el("button", { class: "chip", type: "button", "aria-pressed": key === "all" ? "true" : "false", "data-key": key }, [
    key === "all" ? null : el("span", { class: "dot " + key }), label, el("span", { class: "count", text: String(count) })
  ]);
  b.addEventListener("click", () => applyFilter(key));
  filters.append(b);
});
const expand = el("button", { class: "chip", type: "button", "aria-pressed": "false", text: "Open every full record" });
expand.addEventListener("click", () => {
  const open = expand.getAttribute("aria-pressed") !== "true";
  document.querySelectorAll(".record").forEach(d => d.open = open);
  expand.setAttribute("aria-pressed", String(open));
  expand.textContent = open ? "Close every full record" : "Open every full record";
});
filters.append(expand);
function applyFilter(key) {
  filters.querySelectorAll(".chip[data-key]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.key === key)));
  [["leaders", "leadersTitle"], ["scientists", "scientistsTitle"]].forEach(([gridId, titleId]) => {
    let shown = 0;
    document.getElementById(gridId).querySelectorAll(".card").forEach(c => {
      const on = key === "all" || c.dataset.stance === key;
      c.hidden = !on; if (on) shown++;
    });
    document.getElementById(gridId).hidden = shown === 0;
    document.getElementById(titleId).hidden = shown === 0;
  });
}
/* A link to a hidden card clears the filter first. */
addEventListener("hashchange", () => {
  const t = location.hash && document.getElementById(location.hash.slice(1));
  if (t && t.classList.contains("card") && t.hidden) { applyFilter("all"); t.scrollIntoView(); }
});

/* ---------- Sources ---------- */
(function sources() {
  const seen = new Map();
  PEOPLE.forEach(p => p.t.forEach(([, , src, url]) => { if (url && !seen.has(url)) seen.set(url, src + " · " + p.n); }));
  ODDS.forEach(o => { if (!seen.has(o.url)) seen.set(o.url, o.src + " · " + o.n); });
  document.querySelectorAll(".months a.src, .take a.src").forEach(a => { if (!seen.has(a.href)) seen.set(a.href, a.textContent + " · context"); });
  $("#sources").append(...[...seen.entries()].sort((a, b) => a[1].localeCompare(b[1])).map(([url, label]) => el("a", { href: url, text: label })));
})();

/* ---------- Subscribe pitch: nothing is collected or started ---------- */
(function pitch() {
  const out = $("#pitchOut"), modal = $("#payModal");
  $("#payClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  document.querySelectorAll(".buy").forEach(btn => {
    const url = (typeof PAY_LINKS === "object" && PAY_LINKS[btn.dataset.plan]) || "";
    if (url) {
      /* A real link: swap the button for an anchor so it opens the checkout. */
      const a = el("a", { class: btn.className, href: url, rel: "noopener" });
      a.append(...btn.childNodes);
      btn.replaceWith(a);
      return;
    }
    btn.addEventListener("click", () => {
      if (typeof modal.showModal === "function") modal.showModal();
      else out.textContent = "Checkout isn’t connected yet. No payment was taken, and nothing will renew.";
    });
  });
})();

/* ---------- Motion: reveal on entry, nav state, progress ---------- */
(function motion() {
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll("[data-rv]").forEach(n => io.observe(n));
  }
  const links = [...document.querySelectorAll(".nav-links a")];
  const targets = links.map(a => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id)));
    }), { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach(t => spy.observe(t));
  }
  const bar = $("#progress");
  let ticking = false;
  const update = () => { ticking = false; const h = document.documentElement; bar.style.transform = "scaleX(" + (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)).toFixed(4) + ")"; };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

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

/* A small card that follows whatever mark is hovered or focused. */
function hoverTip(node, title, body) {
  const tip = $("#tip");
  const show = () => {
    tip.replaceChildren(el("b", { text: title }), body || "");
    tip.classList.add("on");
    const r = node.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    tip.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + "px";
    tip.style.top = (r.top - h - 10 < 12 ? r.bottom + 10 : r.top - h - 10) + "px";
  };
  const hide = () => tip.classList.remove("on");
  node.addEventListener("pointerenter", show); node.addEventListener("pointerleave", hide);
  node.addEventListener("focus", show); node.addEventListener("blur", hide);
  return node;
}
/* One person as a small circle: initials, camp colour, name on hover, link to their record. */
function who(p, note) {
  const a = stanceVar(el("a", { class: "who", href: "#p-" + p.id, "aria-label": p.n + ". " + (note || STANCE_ONE[p.s]) + "." }, el("span", { "aria-hidden": "true", text: p.i })), p.s);
  return hoverTip(a, p.n, note || p.sr);
}
const whos = (list, note) => el("div", { class: "whos" }, list.map(p => who(p, note && note(p))));
const Y0 = 2010, Y1 = 2026;
const yearOf = when => {
  if (/2000s/.test(when)) return Y0;
  const m = when.match(/(\d{4})/); if (!m) return null;
  return Math.max(Y0, +m[1] - (/^Pre-/.test(when) ? 1 : 0));
};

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

/* ---------- Hero light: slow ribbons in the three camp colours, teal on the left to orange on the right ---------- */
(function light() {
  const c = $("#light"), hero = $(".hero");
  if (!c || !hero) return;
  let gl;
  try { gl = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" }); } catch (e) {}
  if (!gl) return;
  const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  const FS = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float dk;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*n(p);p=p*2.03+vec2(7.3,1.7);a*=.5;}return s;}
vec3 pal(float x){vec3 a=vec3(.10,.80,.72),d=vec3(.24,.55,.98),b=vec3(.52,.38,.97),c=vec3(1.,.50,.24);
vec3 k=mix(a,d,smoothstep(.0,.3,x));k=mix(k,b,smoothstep(.26,.56,x));return mix(k,c,smoothstep(.56,.96,x));}
void main(){vec2 uv=gl_FragCoord.xy/r;float x=uv.x*r.x/r.y;float tt=t*.06;vec3 acc=vec3(0.);float al=0.;
for(int i=0;i<4;i++){float fi=float(i);float ph=fi*1.9;
float y=.56+(fi-1.5)*.075+(uv.x-.5)*.26+.15*sin(x*.55+tt*(1.+.25*fi)+ph)+.30*(fbm(vec2(x*.45+fi*4.1,tt*.8+fi*2.3))-.5)+m.y*.03;
float w=.045+.12*fbm(vec2(x*.7-tt*.6+fi*9.,fi*3.));
float d=(uv.y-y)/w;float I=exp(-d*d)*(.7+.3*sin(d*4.+x*1.5+tt*2.+ph));
vec3 k=pal(clamp(uv.x+.10*sin(ph+tt)+(fi-1.5)*.05+m.x*.04,0.,1.));acc+=k*I;al+=I;}
vec3 col=acc/max(al,.001);float a=1.-exp(-al*1.15);a*=smoothstep(.03,.42,uv.y)*mix(.6,.8,dk);
gl_FragColor=vec4(col*a,a);}`;
  function shader(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
  const vs = shader(gl.VERTEX_SHADER, VS), fs = shader(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(prog, "r"), uT = gl.getUniformLocation(prog, "t"), uM = gl.getUniformLocation(prog, "m"), uD = gl.getUniformLocation(prog, "dk");
  const root = document.documentElement, mql = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme === "dark" || (root.dataset.theme !== "light" && mql.matches);
  function resize() {
    const k = 0.5 * Math.min(2, devicePixelRatio || 1);
    const w = Math.max(2, Math.round(c.clientWidth * k)), h = Math.max(2, Math.round(c.clientHeight * k));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
  }
  let mx = 0, my = 0, tx = 0, ty = 0, visible = true, raf = 0;
  const t0 = performance.now();
  function draw(now) {
    raf = 0;
    resize();
    mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
    gl.uniform2f(uR, c.width, c.height);
    gl.uniform1f(uT, reduceMotion ? 20 : 20 + (now - t0) / 1000);
    gl.uniform2f(uM, mx, my);
    gl.uniform1f(uD, isDark() ? 1 : 0);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduceMotion && visible && !document.hidden) raf = requestAnimationFrame(draw);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  c.parentNode.classList.add("live");
  kick();
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }).observe(c);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  addEventListener("resize", kick);
  mql.addEventListener && mql.addEventListener("change", kick);
  if (!reduceMotion) hero.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; tx = e.clientX / innerWidth * 2 - 1; ty = 1 - e.clientY / innerHeight * 2; }, { passive: true });
})();

/* ---------- Hero quote: the words arrive one at a time, once ---------- */
(function quote() {
  const q = $(".hq blockquote");
  if (!q || reduceMotion || !q.firstChild || q.firstChild.nodeType !== 3) return;
  const words = q.firstChild.textContent.trim().split(/\s+/);
  const frag = document.createDocumentFragment();
  words.forEach((w, i) => { const s = el("span", { class: "qw", text: w }); s.style.animationDelay = (0.5 + i * 0.07).toFixed(2) + "s"; frag.append(s, i < words.length - 1 ? " " : ""); });
  q.firstChild.remove();
  q.prepend(frag);
})();

/* ---------- A light per person: pinned while the sentence and then each person's light come on ---------- */
(function statement() {
  const sec = $(".statement"), p = $("#statementText"), orbsEl = $("#orbs"), campsEl = $("#camps");
  const count = PEOPLE.filter(q => q.s === "warn").length;
  const NUM = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
  const word = k => NUM[k] || String(k);
  const parts = [[word(count) + " of the " + lower(word(PEOPLE.length)), ""], ["warn of serious risk.", "k-warn"], ["They split on", ""], ["how likely it is", "k-accent"], ["and", ""], ["whether to slow down.", "k-skeptic"]];
  const words = [];
  p.textContent = "";
  parts.forEach(([text, cls]) => text.split(" ").forEach(w => { const s = el("span", { class: "w " + cls, text: w }); words.push(s); p.append(s, " "); }));

  /* One name card, moved to whichever light is under the cursor or has keyboard focus. */
  const hz = $(".horizon"), tipName = el("b"), tipRole = el("span"), tipCamp = el("em");
  const tip = el("div", { class: "orb-tip", "aria-hidden": "true" }, [tipName, tipRole, tipCamp]);
  hz.append(tip);
  function tipShow(a, person) {
    tipName.textContent = person.n; tipRole.textContent = person.sr; tipCamp.textContent = STANCE_ONE[person.s];
    stanceVar(tip, person.s);
    tip.style.setProperty("--x", a.style.getPropertyValue("--x")); tip.style.setProperty("--dy", a.style.getPropertyValue("--dy"));
    tip.style.setProperty("--shift", "0px");
    const t = tip.getBoundingClientRect(), h = hz.getBoundingClientRect(), pad = 10;
    const shift = t.left < h.left + pad ? h.left + pad - t.left : t.right > h.right - pad ? h.right - pad - t.right : 0;
    tip.style.setProperty("--shift", shift.toFixed(1) + "px");
    tip.classList.add("show");
  }
  function tipHide() { tip.classList.remove("show"); }
  addEventListener("keydown", e => { if (e.key === "Escape") tipHide(); });

  /* Lights sit on a circle of radius R (in % of the horizon's width), evenly spaced across it. */
  const R = 110, SPAN = 45, n = SPECTRUM.length;
  const drop = x => R * (1 - Math.cos(Math.asin(x / R)));
  const xAt = i => n === 1 ? 0 : -SPAN + 2 * SPAN * i / (n - 1);
  const orbs = SPECTRUM.map((person, i) => {
    const a = el("a", { class: "orb", href: "#p-" + person.id, "aria-label": person.n + ", " + person.sr + ". " + STANCE_ONE[person.s] + "." }, el("span", { "aria-hidden": "true", text: person.i }));
    a.addEventListener("pointerenter", () => tipShow(a, person));
    a.addEventListener("focus", () => tipShow(a, person));
    a.addEventListener("pointerleave", tipHide);
    a.addEventListener("blur", tipHide);
    a.style.setProperty("--x", xAt(i).toFixed(2)); a.style.setProperty("--dy", drop(xAt(i)).toFixed(2));
    orbsEl.append(el("li", null, stanceVar(a, person.s)));
    return a;
  });
  const camps = ["skeptic", "other", "warn"].map(s => {
    const idx = SPECTRUM.map((q, i) => q.s === s ? i : -1).filter(i => i >= 0);
    if (!idx.length) return null;
    const mx = idx.reduce((sum, i) => sum + xAt(i), 0) / idx.length;
    const node = stanceVar(el("div", { class: "camp" }, [el("b", { text: String(idx.length) }), el("span", { text: lower(STANCE[s]) })]), s);
    node.style.setProperty("--x", mx.toFixed(2)); node.style.setProperty("--dy", drop(mx).toFixed(2));
    campsEl.append(node);
    return { node, last: Math.max(...idx) };
  }).filter(Boolean);

  const clamp01 = v => Math.max(0, Math.min(1, v));
  function paint(kw, ko) {
    const lit = Math.round(kw * words.length), on = Math.round(ko * n);
    words.forEach((w, i) => w.classList.toggle("on", i < lit));
    orbs.forEach((o, i) => o.classList.toggle("on", i < on));
    camps.forEach(c => c.node.classList.toggle("on", on > c.last));
    sec.style.setProperty("--dawn", ko.toFixed(3));
  }
  /* The nav goes dark while the night scene is under it. */
  const night = () => { const r = sec.getBoundingClientRect(); document.body.classList.toggle("night", r.top <= 58 && r.bottom > 58); };
  if (reduceMotion) { paint(1, 1); addEventListener("scroll", night, { passive: true }); night(); return; }
  let ticking = false;
  function update() {
    ticking = false;
    night();
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    const pinned = r.height > vh * 1.5;
    if (!pinned) { const k = clamp01((vh * 0.9 - r.top) / (vh * 0.7)); paint(clamp01(k / 0.6), clamp01((k - 0.3) / 0.7)); return; }
    const k = clamp01((vh * 0.6 - r.top) / Math.max(1, r.height - vh * 0.4));
    paint(clamp01(k / 0.4), clamp01((k - 0.3) / 0.5));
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
  $("#noNumFaces").append(...NONUM.map(([n, w]) => { const p = PEOPLE.find(q => q.n === n); return p ? who(p, w) : null; }).filter(Boolean));
})();

/* ---------- Slow down? A grid of people: answers across, camps down ---------- */
(function slowMatrix() {
  const box = $("#slowMatrix"), cols = ["yes", "open", "no", "none"], rows = ["skeptic", "other", "warn"];
  box.append(el("span", { class: "mx-corner" }));
  cols.forEach(k => box.append(el("div", { class: "mx-h" }, [el("b", { text: String(PEOPLE.filter(p => p.sd === k).length) }), el("span", { text: SLOW[k] })])));
  rows.forEach(s => {
    const camp = SPECTRUM.filter(p => p.s === s);
    box.append(el("div", { class: "mx-r" }, [el("span", { class: "dot " + s }), el("span", null, [STANCE[s] + " ", el("span", { class: "count", text: String(camp.length) })])]));
    cols.forEach(k => {
      const list = camp.filter(p => p.sd === k);
      box.append(el("div", { class: "mx-c" + (list.length ? "" : " empty") }, list.length ? whos(list, p => "Slow down? " + p.sdn) : el("span", { "aria-hidden": "true", text: "–" })));
    });
  });
})();

/* ---------- Rows of people: count, label, one circle each ---------- */
function peopleRow(count, label, list, caption) {
  return el("div", { class: "rowx" }, [el("b", { text: String(count) }), el("span", { class: "lab", text: label }), whos(list), caption || null]);
}
(function trendRows() {
  const labels = { steady: "Steady", up: "More worried", swing: "Back and forth", down: "More hopeful", unknown: "Too little to tell" };
  ["steady", "up", "swing", "down", "unknown"].forEach(k => {
    const list = SPECTRUM.filter(p => p.tr === k);
    if (list.length) $("#trendRows").append(peopleRow(list.length, labels[k], list));
  });
})();
(function groupRows() {
  [["leader", "Company leaders"], ["scientist", "Scientists"]].forEach(([g, label]) => {
    const list = SPECTRUM.filter(p => p.g === g);
    const cap = el("span", { class: "cap" }, ["skeptic", "other", "warn"].map(s => {
      const n = list.filter(p => p.s === s).length;
      return n ? el("span", null, [el("span", { class: "dot " + s }), n + " " + lower(n === 1 ? STANCE_ONE[s] : STANCE[s])]) : null;
    }));
    $("#groupRows").append(peopleRow(list.length, label, list, cap));
  });
})();
document.querySelectorAll("[data-who]").forEach(box => box.dataset.who.split(" ").forEach(id => { const p = PEOPLE.find(q => q.id === id); if (p) box.append(who(p)); }));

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

  let year = LAST, timer = null, moreLabel = "";
  const more = el("button", { class: "chip rec-more", type: "button", "aria-expanded": "false" });
  listEl.after(more);
  more.addEventListener("click", () => { const open = listEl.classList.toggle("all"); more.textContent = open ? "Show fewer" : moreLabel; more.setAttribute("aria-expanded", String(open)); });
  function select(y, hit) {
    year = y;
    slider.value = String(y);
    yearEl.textContent = label(y);
    years.forEach((yy, i) => { heads[i].classList.toggle("sel", yy === y); cells[yy].forEach(c => c.classList.toggle("sel", yy === y)); });
    const here = perYear(y);
    const who = new Set(here.map(it => it.p.id)).size;
    countEl.textContent = here.length ? here.length + (here.length === 1 ? " statement from " : " statements from ") + who + (who === 1 ? " person" : " people") : "Nothing collected for this year";
    items.forEach(it => it.dot.classList.toggle("hit", it === hit));
    const ordered = hit ? [hit].concat(here.filter(it => it !== hit)) : here;
    moreLabel = "Show all " + here.length + " statements from " + (y === FIRST ? "earlier years" : y);
    listEl.classList.remove("all"); more.hidden = here.length <= 3; more.textContent = moreLabel; more.setAttribute("aria-expanded", "false");
    listEl.replaceChildren(...ordered.map((it, i) => {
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
function miniOdds(p) {
  const o = ODDS.find(x => x.n === p.n); if (!o) return null;
  const b = stanceVar(el("b"), p.s); b.style.left = Math.min(o.lo, 94) + "%"; b.style.width = Math.max(6, o.hi - o.lo) + "%";
  return el("i", { class: "oddsbar", "aria-hidden": "true" }, b);
}
(function glanceTable() {
  const glance = $("#glanceTable");
  CAMP_ORDER.forEach(s => {
    const list = byCamp(s);
    glance.append(el("div", { class: "g-group" }, [el("span", { class: "dot " + s }), STANCE[s], el("span", { class: "count", text: String(list.length) })]));
    list.forEach(p => {
      const [glyph, tlabel] = TREND[p.tr];
      glance.append(el("a", { class: "g-row", href: "#p-" + p.id }, [
        el("span", { class: "g-who" }, [face(p), el("span", null, [el("span", { class: "g-name", text: p.n }), el("span", { class: "g-role", text: p.sr })])]),
        stanceVar(el("span", { class: "g-strip" }, strip(p, true)), p.s),
        el("span", { class: "g-odds" + (p.ob ? "" : " none") }, [el("span", { class: "g-lab", text: "Stated odds" }), p.ob || "No number", miniOdds(p)]),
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
/* Each person's dated statements as dots on one shared time axis; first and last are solid. */
function strip(p, bare) {
  const pts = p.t.filter(e => e[3] && yearOf(e[0]));
  const track = el("div", { class: "strip-track", role: "img", "aria-label": pts.length + " dated statement" + (pts.length === 1 ? "" : "s") + ", " + pts[0][0] + (pts.length > 1 ? " to " + pts[pts.length - 1][0] : "") });
  const seen = {}; let rows = 1;
  pts.forEach((e, i) => {
    const y = yearOf(e[0]), k = seen[y] = (seen[y] || 0) + 1; rows = Math.max(rows, k);
    const d = el("i", { class: "sd" + (i === 0 || i === pts.length - 1 ? " end" : "") });
    d.style.left = ((y - Y0) / (Y1 - Y0) * 100).toFixed(2) + "%"; d.style.setProperty("--k", k - 1);
    track.append(hoverTip(d, e[0], e[1]));
  });
  track.style.setProperty("--rows", rows);
  const ticks = el("div", { class: "strip-ticks", "aria-hidden": "true" }, [[Y0, "Earlier"], [2015, "2015"], [2020, "2020"], [2025, "2025"]].map(([y, label]) => { const s = el("span", { text: label }); s.style.left = ((y - Y0) / (Y1 - Y0) * 100) + "%"; return s; }));
  return el("div", { class: "strip" + (bare ? " bare" : "") }, bare ? track : [track, ticks]);
}
function card(p) {
  const c = stanceVar(el("article", { class: "card", id: "p-" + p.id, "data-stance": p.s, "data-rv": "" }), p.s);
  const [glyph, tlabel] = TREND[p.tr];
  const slow = { yes: "Slow down: yes", open: "Slow down: open to it", no: "Slow down: no", none: "Slow down: unclear" }[p.sd];
  c.append(
    el("div", { class: "card-head" }, [face(p, "avatar"), el("div", null, [el("h4", { text: p.n }), el("div", { class: "role", text: p.sr })])]),
    el("p", { class: "one", text: p.one }),
    el("div", { class: "tags" }, [
      el("span", { class: "pill" }, [el("span", { class: "dot " + p.s }), STANCE_ONE[p.s]]),
      el("span", { class: "pill quiet", text: glyph + " " + tlabel }),
      el("span", { class: "pill quiet", text: slow }),
      el("span", { class: "pill quiet", text: p.ob ? "Odds: " + p.ob : "No odds given" })
    ]),
    strip(p),
    el("details", { class: "record" }, [
      el("summary", { text: "Then, now and the full record" }),
      el("p", { class: "role", text: p.r }),
      el("p", { class: "shift" }, [el("span", { text: "How it moved: " }), p.shift]),
      el("div", { class: "tn" }, [tnBox("Then", p.t[0]), tnBox("Now", p.t[p.t.length - 1])]),
      el("dl", { class: "facts" }, [
        el("div", null, [el("dt", { text: "Stated odds" }), el("dd", { text: p.o })]),
        el("div", null, [el("dt", { text: "Slow AI down?" }), el("dd", { text: p.sdn })])
      ]),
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
  $("#srcSummary").textContent = "All " + seen.size + " sources";
  $("#sources").append(...[...seen.entries()].sort((a, b) => a[1].localeCompare(b[1])).map(([url, label]) => el("a", { href: url, text: label })));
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

// Draws the post map on the home page and the figure in each page's masthead.
// Every figure is computed from the mathematics it depicts, seeded by the page URL.
// Colours live in _sass/_atlas.scss. Plain ES2015: the production minifier rejects newer syntax.
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const TAU = Math.PI * 2;

  const el = (parent, tag, attrs) => {
    const node = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach((k) => node.setAttribute(k, attrs[k]));
    parent.appendChild(node);
    return node;
  };
  const toPath = (pts, close) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + (close ? "Z" : "");
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // Seeded generator (mulberry32), so each page always gets the same figure.
  const random = (text) => {
    let a = 2166136261;
    for (let i = 0; i < text.length; i++) a = Math.imul(a ^ text.charCodeAt(i), 16777619);
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  // A diffeomorphism of the plane: around each centre, dilate by 1 + a·e^(-q) and rotate by
  // b·e^(-q), with q = r²/2s². The radial map is increasing for -1 < a < 2.24, so grid lines never fold.
  const warp = (bumps, amount) => (x, y) => {
    let px = x;
    let py = y;
    bumps.forEach((c) => {
      const dx = px - c.x;
      const dy = py - c.y;
      const e = Math.exp(-(dx * dx + dy * dy) / (2 * c.s * c.s)) * amount;
      const k = 1 + c.a * e;
      const cos = Math.cos(c.b * e) * k;
      const sin = Math.sin(c.b * e) * k;
      px = c.x + dx * cos - dy * sin;
      py = c.y + dx * sin + dy * cos;
    });
    return [px, py];
  };
  const mapped = (phi, x0, y0, x1, y1, n) => toPath(range(n + 1, (i) => phi(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n)));

  /* ---------- Masthead figures (viewBox 0 0 400 400) ---------- */

  const FIGURES = {
    // Surface z = f(x, y) in orthographic projection, with a tangent plane and a tangent vector.
    manifold(svg, rnd) {
      const a = 0.75 + rnd() * 0.35;
      const w = 1.5 + rnd() * 0.7;
      const shift = rnd() * TAU;
      const f = (x, y) => a * Math.sin(w * x + shift) * Math.cos(w * y);
      const turn = 0.6 + rnd() * 0.5;
      const project = (x, y, z) => [
        200 + 118 * (x * Math.cos(turn) - y * Math.sin(turn)),
        215 + 58 * (x * Math.sin(turn) + y * Math.cos(turn)) - 78 * z,
      ];
      const T = range(15, (i) => -1.5 + (3 * i) / 14);
      const S = range(49, (i) => -1.5 + (3 * i) / 48);
      T.forEach((t) => {
        el(svg, "path", { d: toPath(S.map((s) => project(s, t, f(s, t)))) });
        el(svg, "path", { d: toPath(S.map((s) => project(t, s, f(t, s)))) });
      });
      const h = 1e-3;
      const p = [0.35, 0.3];
      const z = f(p[0], p[1]);
      const fx = (f(p[0] + h, p[1]) - z) / h;
      const fy = (f(p[0], p[1] + h) - z) / h;
      const plane = (u, v) => project(p[0] + u, p[1] + v, z + fx * u + fy * v);
      const r = 0.62;
      el(svg, "path", { class: "plane", d: toPath([plane(-r, -r), plane(r, -r), plane(r, r), plane(-r, r)], true) });
      el(svg, "path", { class: "strong", d: toPath([plane(0, 0), plane(r, -r * 0.4)]) });
      const at = plane(0, 0);
      el(svg, "circle", { class: "dot", cx: at[0], cy: at[1], r: 6 });
    },

    // Rotational population dynamics: conditions follow x' = Mx with M skew plus weak decay.
    bci(svg, rnd) {
      const omega = 1.5 + rnd() * 0.5;
      const phase = rnd() * TAU;
      range(14, (c) => {
        const spread = (c / 13 - 0.5) * 2;
        const r0 = 62 + 95 * Math.abs(spread) + rnd() * 26;
        const th0 = phase + (spread > 0 ? 0 : Math.PI) + (rnd() - 0.5) * 0.8;
        const pts = range(60, (i) => {
          const t = i / 24;
          const r = r0 * (0.55 + 0.75 * t * Math.exp(1 - t)) * 0.95;
          return [200 + r * Math.cos(th0 - omega * t), 200 + r * 0.92 * Math.sin(th0 - omega * t)];
        });
        el(svg, "path", { class: c % 5 === 0 ? "strong" : "", d: toPath(pts) });
        el(svg, "circle", { class: "dot", cx: pts[0][0], cy: pts[0][1], r: 4.5 });
      });
      el(svg, "path", { d: "M200 20V380M20 200H380" });
    },

    // Torus with a (p, q) winding curve drawn on it.
    space(svg, rnd) {
      const tilt = 0.85 + rnd() * 0.3;
      const p = 2 + Math.floor(rnd() * 2);
      const q = p === 2 ? 3 + 2 * Math.floor(rnd() * 2) : 4 + Math.floor(rnd() * 2);
      const at = (u, v) => {
        const r = 112 + 52 * Math.cos(v);
        const y = r * Math.sin(u);
        const z = 52 * Math.sin(v);
        return [200 + r * Math.cos(u), 200 + y * Math.cos(tilt) - z * Math.sin(tilt)];
      };
      range(40, (i) => el(svg, "path", { d: toPath(range(41, (j) => at((TAU * i) / 40, (TAU * j) / 40)), true) }));
      range(12, (i) => el(svg, "path", { d: toPath(range(81, (j) => at((TAU * j) / 80, (TAU * i) / 12)), true) }));
      el(svg, "path", { class: "strong", d: toPath(range(481, (i) => at((TAU * p * i) / 480, (TAU * q * i) / 480)), true) });
    },

    // Displacement interpolation in 1D: quantile i of the source travels straight to quantile i of the target.
    flow(svg, rnd) {
      const normal = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s)) / s;
      const m = 130 + rnd() * 140;
      const lo = 85 + rnd() * 30;
      const hi = 285 + rnd() * 30;
      const weight = 0.35 + rnd() * 0.3;
      const source = (x) => normal(x, m, 34);
      const target = (x) => weight * normal(x, lo, 17) + (1 - weight) * normal(x, hi, 21);
      const xs = range(401, (i) => i);
      const quantiles = (f, n) => {
        const total = xs.reduce((sum, x) => sum + f(x), 0);
        const out = [];
        let acc = 0;
        xs.forEach((x) => {
          acc += f(x) / total;
          while (out.length < n && acc >= (out.length + 0.5) / n) out.push(x);
        });
        while (out.length < n) out.push(400);
        return out;
      };
      const A = quantiles(source, 44);
      const B = quantiles(target, 44);
      A.forEach((a, i) => el(svg, "path", { class: i % 11 === 5 ? "strong" : "", d: toPath([[a, 100], [B[i], 300]]) }));
      const top = Math.max.apply(null, xs.map(source));
      const low = Math.max.apply(null, xs.map(target));
      el(svg, "path", { class: "solid", d: toPath([[0, 100]].concat(xs.map((x) => [x, 100 - (74 * source(x)) / top]), [[400, 100]]), true) });
      el(svg, "path", { class: "solid", d: toPath([[0, 300]].concat(xs.map((x) => [x, 300 + (74 * target(x)) / low]), [[400, 300]]), true) });
    },

    // Vietoris–Rips complex: edge when two points are within eps, triangle when all three are.
    topo(svg, rnd) {
      const pts = [];
      let tries = 0;
      while (pts.length < 34 && tries++ < 4000) {
        const th = rnd() * TAU;
        const r = 95 + rnd() * 75;
        const c = [200 + r * Math.cos(th), 200 + r * Math.sin(th)];
        if (pts.every((p) => Math.hypot(p[0] - c[0], p[1] - c[1]) > 30)) pts.push(c);
      }
      const near = (i, j) => Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 72;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (!near(i, j)) continue;
          el(svg, "path", { d: toPath([pts[i], pts[j]]) });
          for (let k = j + 1; k < pts.length; k++) {
            if (near(i, k) && near(j, k)) el(svg, "path", { class: "plane", d: toPath([pts[i], pts[j], pts[k]], true) });
          }
        }
      }
      pts.forEach((p) => el(svg, "circle", { class: "dot", cx: p[0], cy: p[1], r: 5 }));
    },

    // Correlation matrix of twelve channels driven by three latent factors.
    data(svg, rnd) {
      const n = 12;
      const load = range(n, (i) => range(3, (k) => (Math.floor(i / 4) === k ? 1.1 : 0) + (rnd() - 0.5) * 0.9));
      const cov = (i, j) => load[i].reduce((sum, v, k) => sum + v * load[j][k], 0) + (i === j ? 0.25 : 0);
      range(n * n, (c) => {
        const i = Math.floor(c / n);
        const j = c % n;
        const rho = cov(i, j) / Math.sqrt(cov(i, i) * cov(j, j));
        const side = 27 * Math.sqrt(Math.abs(rho));
        el(svg, "rect", { class: rho > 0 ? "solid" : "", x: 38 + j * 29.5 - side / 2, y: 38 + i * 29.5 - side / 2, width: side, height: side });
      });
    },

    // Unit balls of the p-norms, from p = 1/2 to nearly infinity. p = 2 is the Hilbert one.
    misc(svg) {
      const pow = (v, e) => (v < 0 ? -1 : 1) * Math.pow(Math.abs(v), e);
      [0.5, 0.65, 0.8, 1, 1.25, 1.6, 2, 2.6, 3.6, 6, 14].forEach((p) => {
        const pts = range(241, (i) => {
          const t = (TAU * i) / 240;
          return [200 + 165 * pow(Math.cos(t), 2 / p), 200 + 165 * pow(Math.sin(t), 2 / p)];
        });
        el(svg, "path", { class: p === 2 ? "strong" : "", d: toPath(pts, true) });
      });
      el(svg, "path", { d: "M200 15V385M15 200H385" });
    },

    // Harmonics of a string: the first eight modes, each between its nodes.
    harmony(svg) {
      range(8, (k) => {
        const y = 45 + k * 44;
        [1, -1].forEach((sign) =>
          el(svg, "path", {
            class: sign > 0 ? "strong" : "",
            d: toPath(range(201, (i) => [20 + i * 1.8, y + sign * 19 * Math.sin(((k + 1) * Math.PI * i) / 200)])),
          })
        );
        range(k + 2, (i) => el(svg, "circle", { class: "dot", cx: 20 + (360 * i) / (k + 1), cy: y, r: 3.5 }));
      });
    },

    // The warped grid of the home page, in miniature.
    matrix(svg, rnd) {
      const phi = warp([{ x: 235, y: 180, s: 78, a: 0.95, b: 0.7 + rnd() * 0.2 }], 1);
      range(17, (i) => {
        const t = -40 + i * 30;
        el(svg, "path", { d: mapped(phi, t, -40, t, 440, 70) });
        el(svg, "path", { class: i % 4 === 2 ? "strong" : "", d: mapped(phi, -40, t, 440, t, 70) });
      });
    },
  };

  document.querySelectorAll("svg.fig").forEach((svg) => {
    const draw = FIGURES[svg.dataset.fig] || FIGURES.manifold;
    draw(svg, random(svg.dataset.seed || ""));
  });

  /* ---------- Home page map ---------- */

  const host = document.getElementById("atlas-map");
  const source = document.getElementById("atlas-data");
  if (!host || !source) return;

  const posts = JSON.parse(source.textContent);
  if (posts.length < 2) return;
  const readout = document.getElementById("atlas-readout");
  const resting = readout.innerHTML;
  const legend = Array.from(document.querySelectorAll(".hero-legend [data-key]"));
  const channels = legend.map((li) => li.dataset.key);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const incoming = posts.map((_, i) => posts.filter((p) => p.links.indexOf(i) >= 0).length);

  const svg = el(host, "svg", { role: "group", "aria-label": "Map of all posts" });
  const layer = (name) => el(svg, "g", { class: name });
  const gridLayer = layer("map-grid");
  const linkLayer = layer("map-links");
  const lineLayer = layer("map-lines");
  const nodeLayer = layer("map-nodes");

  const links = [];
  posts.forEach((p, i) => p.links.forEach((j) => links.push({ from: i, to: j, node: el(linkLayer, "path", { class: "s-" + p.key }) })));
  const lines = channels.map((key) => el(lineLayer, "path", { class: "s-" + key }));
  const nodes = posts.map((p, i) => {
    const a = el(nodeLayer, "a", { href: p.url, class: "s-" + p.key, "aria-label": p.title });
    el(a, "circle", { class: "hit", r: 15 });
    el(a, "circle", { r: 4.5 + 1.5 * Math.sqrt(incoming[i]) });
    return a;
  });

  let W = 0;
  let H = 0;
  let where = [];
  let grid = [];
  let bumps = [];
  const pointer = { x: 0, y: 0, s: 90, a: 0, b: 0 };
  const goal = { x: 0, y: 0, a: 0 };

  const layout = () => {
    // A floor, because a hidden frame reports 0 and the grid step must stay positive.
    W = Math.max(320, host.clientWidth);
    H = Math.max(300, host.clientHeight);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    const narrow = W < 768;
    // The map runs to the window edges; its posts keep to the 1440px page column.
    const page = Math.min(W, 1440);
    const left = narrow ? 18 : (W - page) / 2 + page * 0.24;
    const right = narrow ? 18 : (W - page) / 2 + page * 0.05;
    const top = H * (narrow ? 0.13 : 0.15);
    const step = (W - left - right) / (posts.length - 1);
    const row = (H * (narrow ? 0.72 : 0.54)) / Math.max(1, channels.length - 1);
    where = posts.map((p) => [left + p.order * step, top + Math.max(0, channels.indexOf(p.key)) * row]);
    bumps = [
      { x: W * 0.66, y: H * 0.45, s: Math.min(W, H * 1.6) * 0.115, a: narrow ? 0.35 : 0.8, b: narrow ? 0.2 : 0.55 },
      { x: W * 0.3, y: H * 0.8, s: Math.min(W, H * 1.6) * 0.15, a: -0.4, b: -0.35 },
    ];

    gridLayer.textContent = "";
    grid = [];
    const add = (x0, y0, x1, y1) => grid.push({ at: [x0, y0, x1, y1], node: el(gridLayer, "path", {}) });
    const gap = narrow ? step * 3 : step;
    for (let x = left % gap; x < W + 1; x += gap) add(x, 0, x, H);
    for (let y = top % row; y < H + 1; y += row) add(0, y, W, y);
  };

  const draw = (amount) => {
    const phi = warp(bumps.concat(pointer), amount);
    grid.forEach((g) => g.node.setAttribute("d", mapped(phi, g.at[0], g.at[1], g.at[2], g.at[3], 48)));
    links.forEach((l) => {
      const a = where[l.from];
      const b = where[l.to];
      l.node.setAttribute("d", mapped(phi, a[0], a[1], b[0], b[1], 40));
    });
    lines.forEach((line, k) => {
      const own = where.filter((_, i) => posts[i].key === channels[k]).sort((a, b) => a[0] - b[0]);
      if (own.length > 1) line.setAttribute("d", mapped(phi, own[0][0], own[0][1], own[own.length - 1][0], own[0][1], 60));
    });
    nodes.forEach((node, i) => {
      const p = phi(where[i][0], where[i][1]);
      node.setAttribute("transform", "translate(" + p[0].toFixed(1) + " " + p[1].toFixed(1) + ")");
    });
  };

  // Opens flat, then curves. Afterwards frames run only while the pointer bump is moving.
  let start = null;
  let frame = null;
  let amount = still ? 1 : 0;
  const tick = (now) => {
    if (start === null) start = now;
    const t = Math.min(1, Math.max(0, (now - start - 350) / 1500));
    if (!still) amount = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    pointer.x += (goal.x - pointer.x) * 0.14;
    pointer.y += (goal.y - pointer.y) * 0.14;
    pointer.a += (goal.a - pointer.a) * 0.1;
    draw(amount);
    const settled = Math.abs(goal.x - pointer.x) + Math.abs(goal.y - pointer.y) < 0.4 && Math.abs(goal.a - pointer.a) < 0.002;
    frame = amount < 1 || !settled ? requestAnimationFrame(tick) : null;
  };
  const wake = () => {
    if (frame === null) frame = requestAnimationFrame(tick);
  };

  const focusOn = (active, seriesKey) => {
    svg.classList.toggle("is-focused", active !== null || seriesKey !== null);
    links.forEach((l) => {
      const on = active !== null ? l.from === active || l.to === active : posts[l.from].key === seriesKey;
      l.node.classList.toggle("on", on);
    });
    nodes.forEach((node, i) => {
      const linked = active !== null && (i === active || posts[active].links.indexOf(i) >= 0 || posts[i].links.indexOf(active) >= 0);
      node.classList.toggle("on", linked || (seriesKey !== null && posts[i].key === seriesKey));
    });
    lines.forEach((line, k) => line.classList.toggle("on", channels[k] === (active !== null ? posts[active].key : seriesKey)));
  };
  const clear = () => {
    focusOn(null, null);
    readout.innerHTML = resting;
  };
  const describe = (i) => {
    const p = posts[i];
    const strong = document.createElement("strong");
    const span = document.createElement("span");
    strong.textContent = p.title;
    span.textContent = p.series + (p.num ? " (" + p.num + ")" : "") + ". Links to " + p.links.length + ", linked from " + incoming[i] + ".";
    readout.textContent = "";
    readout.appendChild(strong);
    readout.appendChild(span);
  };

  nodes.forEach((node, i) => {
    const show = () => {
      focusOn(i, null);
      describe(i);
    };
    node.addEventListener("mouseenter", show);
    node.addEventListener("focus", show);
    node.addEventListener("mouseleave", clear);
    node.addEventListener("blur", clear);
  });
  legend.forEach((li) => {
    li.addEventListener("mouseenter", () => focusOn(null, li.dataset.key));
    li.addEventListener("mouseleave", clear);
  });

  if (!still && window.matchMedia("(hover: hover)").matches) {
    host.addEventListener("mousemove", (event) => {
      const box = host.getBoundingClientRect();
      goal.x = event.clientX - box.left;
      goal.y = event.clientY - box.top;
      if (goal.a === 0) {
        pointer.x = goal.x;
        pointer.y = goal.y;
      }
      // Leave the grid at rest near a node, so the target does not slide away from the cursor.
      goal.a = event.target.closest("a") ? 0.0001 : 0.45;
      wake();
    });
    host.addEventListener("mouseleave", () => {
      goal.a = 0;
      wake();
    });
  }

  layout();
  draw(amount);
  if (!still) wake();
  window.addEventListener("resize", () => {
    layout();
    draw(amount);
  });
})();

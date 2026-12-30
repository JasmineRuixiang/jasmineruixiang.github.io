// Interactive Lie derivative of one vector field along another, on a surface in space.
// Mounts on every [data-lie] element (markup in _includes/lie_derivative.liquid, styles in _sass/_lie.scss).
//
// Everything is computed in the chart (u, v). The surface F(u, v) is used only to draw.
// The flow of X from p is integrated together with its differential J(s) = d(Phi_s)_p, so the vector
// Y at q = Phi_t(p), carried back to Phi_s(p), is J(s) J(t)^-1 Y(q).
// The second view follows X, Y, -X, -Y in turn for time t: the loop misses p by t^2 [X, Y] + O(t^3).
// The compact version (home page) leaves out the controls it does not need, so those parts may be missing.
// Plain ES2015: the production minifier rejects newer syntax.
(function () {
  "use strict";

  const TAU = Math.PI * 2;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const add = (a, b, k) => a.map((x, i) => x + b[i] * k);
  const norm = (a) => Math.hypot.apply(null, a);

  /* ---------- Surfaces ---------- */

  const R = 1.35;
  const r = 0.62;
  const bump = (x, y, cx, cy, s) => Math.exp(-((x - cx) * (x - cx) + (y - cy) * (y - cy)) / s);
  const SURFACES = {
    hills: {
      F: (u, v) => [u, v, 0.95 * bump(u, v, -0.75, 0.6, 0.75) + 0.7 * bump(u, v, 0.95, -0.55, 0.6) - 0.6 * bump(u, v, 0.8, 1.1, 0.6) - 0.1],
      lo: -2,
      hi: 2,
      cells: [48, 48],
      lines: 6,
      arrows: [11, 11],
      start: [0.3, -0.9],
      view: [0.45, 0.8],
    },
    saddle: {
      F: (u, v) => [u, v, (u * u * u - 3 * u * v * v) / 11],
      lo: -2,
      hi: 2,
      cells: [48, 48],
      lines: 6,
      arrows: [11, 11],
      start: [0.3, -0.9],
      view: [0.45, 0.75],
    },
    torus: {
      F: (u, v) => [(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)],
      lo: 0,
      hi: TAU,
      periodic: true,
      cells: [72, 36],
      lines: 6,
      arrows: [20, 9],
      start: [4.3, 0.75],
      view: [0.1, 0.8],
    },
  };

  // Components of X and Y in the coordinate basis; a and b are the two sliders.
  const EXAMPLES = {
    plane: [
      { name: "Rotation, constant field", X: ["-a*v", "a*u"], Y: ["b", "0"], note: "Y has constant components, yet the answer is not zero: the current turns the arrow while carrying it back." },
      { name: "Steady wind, growing field", X: ["a", "0"], Y: ["0", "b*u"], note: "X moves everything sideways without turning it. Downstream, Y is longer, and that growth is all the Lie derivative sees." },
      { name: "Rotation, radial field", X: ["-a*v", "a*u"], Y: ["b*u", "b*v"], note: "The rotation carries the radial field exactly onto itself, so the Lie derivative is zero everywhere." },
      { name: "Shear, vertical field", X: ["a*v", "0"], Y: ["0", "b"], note: "Points with larger v move faster, so the current tilts vertical arrows." },
      { name: "Two waves", X: ["a", "a*sin(2*u)"], Y: ["b*cos(v)", "b*sin(u)"], note: "Nothing special happens here. Drag p around and watch the answer change size and direction." },
    ],
    torus: [
      { name: "Shear, field over the tube", X: ["a*sin(v)", "0"], Y: ["0", "b"], note: "The current runs one way on top of the torus and the other way underneath, so it tilts arrows that cross it." },
      { name: "Around and over", X: ["a", "0"], Y: ["0", "b"], note: "These are the two coordinate fields. Their flows commute, so the Lie derivative is zero everywhere." },
      { name: "Around, breathing field", X: ["a", "0"], Y: ["0", "b*cos(u)"], note: "Riding around the torus, we watch Y grow, shrink and reverse. Follow the sign of the answer." },
      { name: "Spiral, two waves", X: ["a", "a*cos(u)"], Y: ["b*cos(v)", "b"], note: "Nothing special happens here. Drag p around and watch the answer change size and direction." },
    ],
  };

  /* ---------- Formulas typed by the reader ---------- */

  const FUNCTIONS = { sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, log: Math.log, sqrt: Math.sqrt, abs: Math.abs, tanh: Math.tanh };

  // Recursive descent: sum > product > unary minus > power > atom. Returns f({u, v, a, b}).
  const parse = (text) => {
    const tokens = text.match(/\d+\.?\d*|\.\d+|[a-z]+|\S/gi) || [];
    let i = 0;
    const fail = (message) => {
      throw new Error(message);
    };
    const expect = (t) => (tokens[i] === t ? i++ : fail("Expected “" + t + "”" + (tokens[i] ? " before “" + tokens[i] + "”." : " at the end.")));
    const sum = () => {
      let left = product();
      while (tokens[i] === "+" || tokens[i] === "-") {
        const l = left;
        const sign = tokens[i++] === "+" ? 1 : -1;
        const m = product();
        left = (s) => l(s) + sign * m(s);
      }
      return left;
    };
    const product = () => {
      let left = unary();
      while (i < tokens.length && !/^[-+),]$/.test(tokens[i])) {
        const l = left;
        const divide = tokens[i] === "/";
        if (divide || tokens[i] === "*") i++; // Otherwise the product is implied, as in 2u.
        const m = unary();
        left = divide ? (s) => l(s) / m(s) : (s) => l(s) * m(s);
      }
      return left;
    };
    const unary = () => {
      if (tokens[i] !== "-") return power();
      i++;
      const m = unary();
      return (s) => -m(s);
    };
    const power = () => {
      const base = atom();
      if (tokens[i] !== "^") return base;
      i++;
      const e = unary();
      return (s) => Math.pow(base(s), e(s));
    };
    const atom = () => {
      const t = tokens[i++];
      if (t === undefined) fail("The formula is not finished.");
      if (/^[\d.]+$/.test(t) && !isNaN(+t)) return () => +t;
      if (t === "(") {
        const inner = sum();
        expect(")");
        return inner;
      }
      if (t === "pi") return () => Math.PI;
      if (/^[uvab]$/.test(t)) return (s) => s[t];
      if (Object.prototype.hasOwnProperty.call(FUNCTIONS, t)) {
        expect("(");
        const inner = sum();
        expect(")");
        return (s) => FUNCTIONS[t](inner(s));
      }
      return fail("“" + t + "” is not known. Use u, v, a, b, pi, numbers and functions such as sin(u).");
    };
    const f = sum();
    if (i < tokens.length) fail("Unexpected “" + tokens[i] + "”.");
    return f;
  };

  /* ---------- Calculus in the chart ---------- */

  const H = 1e-4;
  // Rows: components. Columns: derivatives in u and v.
  const jacobian = (f, p) => {
    const a = f(p[0] + H, p[1]);
    const b = f(p[0] - H, p[1]);
    const c = f(p[0], p[1] + H);
    const d = f(p[0], p[1] - H);
    return a.map((_, i) => [(a[i] - b[i]) / (2 * H), (c[i] - d[i]) / (2 * H)]);
  };
  const apply = (m, w) => m.map((row) => row[0] * w[0] + row[1] * w[1]);
  const solve = (m, w) => {
    const det = m[0][0] * m[1][1] - m[0][1] * m[1][0];
    return [(m[1][1] * w[0] - m[0][1] * w[1]) / det, (m[0][0] * w[1] - m[1][0] * w[0]) / det];
  };

  // [X, Y] = DY X - DX Y
  const bracket = (X, Y, p) => add(apply(jacobian(Y, p), X(p[0], p[1])), apply(jacobian(X, p), Y(p[0], p[1])), -1);

  // Runge-Kutta on (x, J) with x' = X(x), J' = DX(x) J. State: [u, v, J11, J12, J21, J22].
  const STEPS = 80;
  const flow = (X, p, t, inside) => {
    const rate = (s) => {
      const x = X(s[0], s[1]);
      const d = jacobian(X, s);
      return [
        x[0],
        x[1],
        d[0][0] * s[2] + d[0][1] * s[4],
        d[0][0] * s[3] + d[0][1] * s[5],
        d[1][0] * s[2] + d[1][1] * s[4],
        d[1][0] * s[3] + d[1][1] * s[5],
      ];
    };
    const h = t / STEPS;
    const path = [[p[0], p[1], 1, 0, 0, 1]];
    for (let i = 0; i < STEPS; i++) {
      const s = path[i];
      const k1 = rate(s);
      const k2 = rate(add(s, k1, h / 2));
      const k3 = rate(add(s, k2, h / 2));
      const k4 = rate(add(s, k3, h));
      const next = s.map((x, j) => x + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
      if (!next.every(isFinite) || !inside(next)) break;
      path.push(next);
    }
    return { path, h, time: h * (path.length - 1) };
  };
  const matrix = (s) => [
    [s[2], s[3]],
    [s[4], s[5]],
  ];

  /* ---------- The widget ---------- */

  const mount = (root) => {
    const $ = (name) => root.querySelector('[data-lie-part="' + name + '"]');
    const write = (name, text) => {
      if ($(name)) $(name).textContent = text;
    };
    const canvas = $("canvas");
    const ctx = canvas.getContext("2d");
    const base = document.createElement("canvas"); // Surface and arrows of Y; redrawn only when they change.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    const state = { view: "carry", a: 1, b: 1, t: 0.9, p: [0, 0], yaw: 0, pitch: 0, stage: 4, target: 4, X: null, Y: null };
    let surface;
    let mesh;
    let colors;
    let result; // Everything about p, q and the carried vector.
    let width = 0;
    let height = 0;
    let scale = 1;
    let baseDirty = true;
    let dirty = true;

    const inside = (s) => surface.periodic || (Math.abs(s[0]) <= 2 && Math.abs(s[1]) <= 2);
    const at = (p) => surface.F(p[0], p[1]);
    const push = (p, w) => apply(jacobian(surface.F, p), w); // dF
    const normal = (p) => {
      const d = jacobian(surface.F, p);
      const n = [d[1][0] * d[2][1] - d[2][0] * d[1][1], d[2][0] * d[0][1] - d[0][0] * d[2][1], d[0][0] * d[1][1] - d[1][0] * d[0][1]];
      const l = norm(n);
      return n.map((x) => x / l);
    };

    /* ----- Camera: orthographic. Returns screen x, screen y, depth away from the viewer. ----- */

    let cy, sy, cp, sp;
    const aim = () => {
      cy = Math.cos(state.yaw);
      sy = Math.sin(state.yaw);
      cp = Math.cos(state.pitch);
      sp = Math.sin(state.pitch);
    };
    const project = (q) => {
      const x = q[0] * cy - q[1] * sy;
      const y = q[0] * sy + q[1] * cy;
      return [width / 2 + x * scale, height / 2 - (q[2] * cp + y * sp) * scale, y * cp - q[2] * sp];
    };

    /* ----- Hidden points: a small depth buffer of the surface ----- */

    const BUFFER = 3; // Pixels per buffer cell.
    let depth;
    let depthWidth;
    let depthHeight;
    const rasterize = (a, b, c) => {
      const det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
      if (Math.abs(det) < 1e-9) return;
      const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]) / BUFFER));
      const x1 = Math.min(depthWidth - 1, Math.ceil(Math.max(a[0], b[0], c[0]) / BUFFER));
      const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]) / BUFFER));
      const y1 = Math.min(depthHeight - 1, Math.ceil(Math.max(a[1], b[1], c[1]) / BUFFER));
      for (let j = y0; j <= y1; j++) {
        for (let i = x0; i <= x1; i++) {
          const x = i * BUFFER - a[0];
          const y = j * BUFFER - a[1];
          const s = (x * (c[1] - a[1]) - y * (c[0] - a[0])) / det;
          const t = (y * (b[0] - a[0]) - x * (b[1] - a[1])) / det;
          if (s < -0.01 || t < -0.01 || s + t > 1.01) continue;
          const z = a[2] + s * (b[2] - a[2]) + t * (c[2] - a[2]);
          const k = j * depthWidth + i;
          if (z < depth[k]) depth[k] = z;
        }
      }
    };
    const visible = (s) => {
      const i = Math.round(s[0] / BUFFER);
      const j = Math.round(s[1] / BUFFER);
      return i < 0 || j < 0 || i >= depthWidth || j >= depthHeight || s[2] < depth[j * depthWidth + i] + 0.09;
    };

    /* ----- Setup ----- */

    const buildMesh = () => {
      const n = surface.cells[0];
      const m = surface.cells[1];
      const step = surface.hi - surface.lo;
      const points = range(n + 1, (i) => range(m + 1, (j) => at([surface.lo + (step * i) / n, surface.lo + (step * j) / m])));
      const light = [-0.35, -0.5, 0.79];
      const quads = [];
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
          const k = normal([surface.lo + (step * (i + 0.5)) / n, surface.lo + (step * (j + 0.5)) / m]);
          quads.push({ i, j, shade: 0.5 + 0.5 * (k[0] * light[0] + k[1] * light[1] + k[2] * light[2]) });
        }
      }
      mesh = { points, quads };
      baseDirty = true;
    };

    const readColors = () => {
      // From the theme variables: they switch at once, while computed colours fade for a second or so.
      const variable = (node, name) => {
        ctx.fillStyle = getComputedStyle(node).getPropertyValue(name).trim();
        return ctx.fillStyle; // Normalised by the canvas to #rrggbb.
      };
      const series = (name) => variable($(name), "--s-ink");
      const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      const text = variable(root, "--global-text-color");
      const bg = rgb(variable(root, "--global-bg-color"));
      const ink = rgb(text);
      colors = { X: series("key-x"), Y: series("key-y"), carried: series("key-carried"), L: series("key-l"), text, sans: getComputedStyle(root).fontFamily };
      const dark = bg[0] < 128;
      colors.bg = "rgb(" + bg.join() + ")";
      colors.shade = (k) => {
        const mix = dark ? 0.06 + 0.24 * k : 0.34 - 0.32 * k;
        return "rgb(" + bg.map((x, i) => Math.round(x + (ink[i] - x) * mix)).join() + ")";
      };
      baseDirty = true;
    };

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = w;
      height = h;
      scale = Math.min(w / 5.3, h / 4.3);
      [canvas, base].forEach((c) => {
        c.width = Math.round(w * ratio);
        c.height = Math.round(h * ratio);
        c.getContext("2d").setTransform(ratio, 0, 0, ratio, 0, 0);
      });
      depthWidth = Math.ceil(w / BUFFER) + 1;
      depthHeight = Math.ceil(h / BUFFER) + 1;
      depth = new Float32Array(depthWidth * depthHeight);
      baseDirty = true;
    };

    /* ----- Drawing ----- */

    const line = (c, pts) => {
      c.beginPath();
      pts.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])));
      c.stroke();
    };
    const arrow = (c, from, to, color, thick, dash) => {
      const dx = to[0] - from[0];
      const dy = to[1] - from[1];
      const l = Math.hypot(dx, dy);
      if (l < 1.5) return;
      const head = Math.min(l * 0.6, thick * 3 + 3);
      const ex = dx / l;
      const ey = dy / l;
      c.strokeStyle = c.fillStyle = color;
      c.lineWidth = thick;
      c.setLineDash(dash || []);
      line(c, [from, [to[0] - ex * head * 0.8, to[1] - ey * head * 0.8]]);
      c.setLineDash([]);
      c.beginPath();
      c.moveTo(to[0], to[1]);
      c.lineTo(to[0] - ex * head - ey * head * 0.45, to[1] - ey * head + ex * head * 0.45);
      c.lineTo(to[0] - ex * head + ey * head * 0.45, to[1] - ey * head - ex * head * 0.45);
      c.fill();
    };

    const drawBase = () => {
      aim();
      const c = base.getContext("2d");
      c.clearRect(0, 0, width, height);
      const flat = mesh.points.map((row) => row.map(project));
      depth.fill(Infinity);
      const corners = (q) => [flat[q.i][q.j], flat[q.i + 1][q.j], flat[q.i + 1][q.j + 1], flat[q.i][q.j + 1]];
      const far = (q) => flat[q.i][q.j][2] + flat[q.i + 1][q.j + 1][2];
      mesh.quads
        .slice()
        .sort((a, b) => far(b) - far(a))
        .forEach((q) => {
          const k = corners(q);
          rasterize(k[0], k[1], k[2]);
          rasterize(k[0], k[2], k[3]);
          c.fillStyle = c.strokeStyle = colors.shade(q.shade);
          c.lineWidth = 0.7;
          c.beginPath();
          k.forEach((s, i) => (i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1])));
          c.closePath();
          c.fill();
          c.stroke(); // Closes the seams between cells.
        });

      // Coordinate lines, where they are in front.
      c.strokeStyle = colors.text;
      c.lineWidth = 1;
      c.globalAlpha = 0.2;
      const curve = (pts) => {
        c.beginPath();
        pts.forEach((s, i) => (i && visible(s) && visible(pts[i - 1]) ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1])));
        c.stroke();
      };
      const n = surface.cells;
      for (let i = 0; i <= n[0]; i += surface.lines) curve(flat[i]);
      for (let j = 0; j <= n[1]; j += surface.lines) curve(flat.map((row) => row[j]));
      c.globalAlpha = 1;

      // The field Y. The longest arrow gets a fixed length and the others keep their proportion.
      const count = surface.arrows;
      const size = surface.hi - surface.lo;
      const samples = [];
      for (let i = 0; i < count[0]; i++) {
        for (let j = 0; j < count[1]; j++) {
          const p = [surface.lo + (size * (i + 0.5)) / count[0], surface.lo + (size * (j + 0.5)) / count[1]];
          const w = push(p, state.Y(p[0], p[1]));
          if (w.every(isFinite)) samples.push([add(at(p), normal(p), 0.02), w]);
        }
      }
      const longest = Math.max.apply(null, samples.map((s) => norm(s[1])).concat(1e-9));
      c.globalAlpha = 0.6;
      samples.forEach((s) => {
        const from = project(s[0]);
        if (visible(from)) arrow(c, from, project(add(s[0], s[1], 0.36 / longest)), colors.Y, 1.5);
      });
      c.globalAlpha = 1;
    };

    // Particles that drift with X.
    const TRAIL = 20;
    const STEP = 1 / 60; // Seconds per particle step, whatever the refresh rate.
    const SPEED = 0.45;
    let owed = 0;
    let particles = [];
    const spawn = () => {
      const size = surface.hi - surface.lo;
      return { p: [surface.lo + Math.random() * size, surface.lo + Math.random() * size], life: 40 + Math.random() * 160, trail: [] };
    };
    const drift = (dt) => {
      particles.forEach((k, i) => {
        const x = state.X(k.p[0], k.p[1]);
        const y = state.X(k.p[0] + (x[0] * dt) / 2, k.p[1] + (x[1] * dt) / 2);
        k.p = add(k.p, y, dt);
        k.life -= 1;
        if (k.life < 0 || !k.p.every(isFinite) || !inside(k.p)) {
          particles[i] = spawn();
          return;
        }
        k.trail.push(at(k.p));
        if (k.trail.length > TRAIL) k.trail.shift();
      });
    };
    const resetParticles = () => {
      particles = range(width < 560 ? 130 : 240, spawn);
      for (let i = 0; i < 40; i++) drift(STEP * SPEED);
    };
    const drawParticles = () => {
      ctx.strokeStyle = colors.X;
      ctx.lineWidth = 1.6;
      const BANDS = 4; // Older parts of a trail are fainter.
      const paths = range(BANDS, () => []);
      particles.forEach((k) => {
        const pts = k.trail.map(project);
        for (let i = 1; i < pts.length; i++) {
          if (visible(pts[i]) && visible(pts[i - 1])) paths[Math.floor((i * BANDS) / TRAIL)].push(pts[i - 1], pts[i]);
        }
      });
      paths.forEach((segments, k) => {
        ctx.globalAlpha = (0.75 * (k + 1)) / BANDS;
        ctx.beginPath();
        for (let i = 0; i < segments.length; i += 2) {
          ctx.moveTo(segments[i][0], segments[i][1]);
          ctx.lineTo(segments[i + 1][0], segments[i + 1][1]);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };

    const label = (text, s, color, dx, dy) => {
      // "L_XY": the character after an underscore is a subscript.
      const parts = text.split(/_(.)/).map((part, i) => ({ part, sub: i % 2 }));
      const font = (k) => (ctx.font = "700 " + (k.sub ? 11 : 15) + "px " + colors.sans);
      parts.forEach((k) => {
        font(k);
        k.width = ctx.measureText(k.part).width;
      });
      const total = parts.reduce((sum, k) => sum + k.width, 0);
      const x0 = s[0] + dx - (dx < -4 ? total : dx > 4 ? 0 : total / 2);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      ctx.lineWidth = 4;
      ctx.strokeStyle = colors.bg;
      ctx.fillStyle = color;
      ["strokeText", "fillText"].forEach((draw) => {
        let x = x0;
        parts.forEach((k) => {
          font(k);
          ctx[draw](k.part, x, s[1] + dy + (k.sub ? 5 : 0));
          x += k.width;
        });
      });
    };
    // Puts the label past the tip of an arrow.
    const tipLabel = (text, from, to, color) => {
      const l = Math.hypot(to[0] - from[0], to[1] - from[1]);
      if (l > 6) label(text, to, color, ((to[0] - from[0]) / l) * 13, ((to[1] - from[1]) / l) * 13);
    };
    const dot = (s, size, fill, stroke) => {
      ctx.beginPath();
      ctx.arc(s[0], s[1], size, 0, TAU);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    };

    const drawP = (s, away) => {
      const d = away || [0, 1]; // Direction of the label.
      dot(s, 8, colors.bg, colors.text);
      label("p", s, colors.text, d[0] * 20, d[1] * 20);
    };
    const drawLoop = () => {
      const lift = (p) => add(at(p), normal(p), 0.025);
      const start = project(lift(state.p));
      ctx.lineCap = ctx.lineJoin = "round";
      let end = start;
      result.legs.forEach((leg, i) => {
        const part = clamp(state.stage - i, 0, 1);
        const pts = leg.path.slice(0, Math.round(part * (leg.path.length - 1)) + 1).map((s) => project(lift(s)));
        if (part === 0 || pts.length < 2) return;
        const color = i % 2 ? colors.Y : colors.X;
        end = pts[pts.length - 1];
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.setLineDash(i > 1 ? [2, 8] : []); // The two return legs are dotted.
        line(ctx, pts);
        ctx.setLineDash([]);
        // An arrow head in the middle of the leg shows which way we travel.
        const m = Math.floor(pts.length / 2);
        const dx = pts[m][0] - pts[m - 1][0];
        const dy = pts[m][1] - pts[m - 1][1];
        const l = Math.hypot(dx, dy);
        if (part === 1 && l * pts.length > 24) arrow(ctx, add(pts[m], [dx, dy], -13 / l), pts[m], color, 4);
      });
      result.legs.slice(0, 3).forEach((leg, i) => {
        if (state.stage >= i + 1) dot(project(lift(leg.path[leg.path.length - 1])), 4, colors.text, colors.bg);
      });
      if (state.stage === 4 && result.gap) {
        const r = add(state.p, result.gap, 1);
        ctx.strokeStyle = colors.L;
        ctx.lineWidth = 6;
        line(ctx, range(25, (i) => project(lift(add(state.p, result.gap, i / 24)))));
        const s = project(lift(r));
        const l = Math.hypot(s[0] - start[0], s[1] - start[1]);
        if (l > 12) label("gap", [(s[0] + start[0]) / 2, (s[1] + start[1]) / 2], colors.L, ((start[1] - s[1]) / l) * 18, ((s[0] - start[0]) / l) * 18);
      }
      if (state.stage > 0) {
        dot(end, 6, state.stage === 4 && result.gap ? colors.L : colors.text, colors.bg);
        const l = Math.hypot(end[0] - start[0], end[1] - start[1]);
        if (state.stage === 4 && l > 26) label("end", end, colors.text, ((end[0] - start[0]) / l) * 17, ((end[1] - start[1]) / l) * 17);
      }
      // The label of p goes opposite the end of the loop, clear of the gap.
      const l = Math.hypot(end[0] - start[0], end[1] - start[1]);
      drawP(start, l > 1 ? [(start[0] - end[0]) / l, (start[1] - end[1]) / l] : null);
    };

    const drawStory = () => {
      if (!result) {
        drawP(project(add(at(state.p), normal(state.p), 0.025)));
        return;
      }
      if (state.view === "loop") {
        drawLoop();
        return;
      }
      const path = result.path;
      const last = path.length - 1;
      const lift = (p) => add(at(p), normal(p), 0.025);
      const P = lift(state.p);
      const p2 = project(P);
      const tip = (foot, w, p, k) => project(add(foot, push(p, w), result.k * k));
      const stage = state.stage;

      // 1. Ride X from p to q.
      const reached = Math.round(clamp(stage, 0, 1) * last);
      const track = path.slice(0, reached + 1).map((s) => project(lift(s)));
      ctx.strokeStyle = colors.X;
      ctx.lineWidth = 4;
      ctx.lineCap = ctx.lineJoin = "round";
      if (track.length > 1) line(ctx, track);
      const q = path[reached];

      // 2. Read Y at q. 3. Carry it back along the path, leaving a few copies behind.
      if (stage > 1) {
        const foot = lift(q);
        arrow(ctx, project(foot), tip(foot, result.Yq, q, clamp(stage - 1, 0, 1)), colors.Y, 3.5);
        if (stage >= 2) tipLabel("Y at q", project(foot), tip(foot, result.Yq, q, 1), colors.Y);
      }
      const Yp2 = tip(P, result.Yp, state.p, 1);
      arrow(ctx, p2, Yp2, colors.Y, 3.5);
      if (stage > 2 && last > 0) {
        const back = clamp(stage - 2, 0, 1);
        const carry = (f, alpha, thick) => {
          const s = path[Math.round((1 - f) * last)];
          const foot = lift(s);
          const from = project(foot);
          const to = tip(foot, apply(matrix(s), result.atP), s, 1);
          ctx.globalAlpha = alpha;
          arrow(ctx, from, to, colors.carried, thick);
          ctx.globalAlpha = 1;
          return [from, to];
        };
        [0.2, 0.4, 0.6, 0.8].forEach((f) => f < back && carry(f, 0.4, 2));
        const end = carry(back, 1, 3.5);
        if (stage >= 3) tipLabel("carried Y", end[0], end[1], colors.carried);

        // 4. Compare at p.
        if (stage > 3) {
          const k = stage - 3;
          const gap = add(Yp2, add(end[1], Yp2, -1), k);
          ctx.strokeStyle = colors.L;
          ctx.lineWidth = 2;
          ctx.setLineDash([3, 5]);
          line(ctx, [Yp2, gap]);
          ctx.setLineDash([]);
          const L2 = tip(P, result.L, state.p, k);
          arrow(ctx, p2, L2, colors.L, 5);
          if (k === 1) tipLabel("L_XY", p2, L2, colors.L);
        }
      }
      const q2 = project(lift(q));
      if (last > 0 && reached > 0) {
        dot(q2, 5, colors.X, colors.bg);
        if (stage >= 1 && Math.hypot(q2[0] - p2[0], q2[1] - p2[1]) > 26) label("q", q2, colors.text, 0, 17);
      }
      tipLabel("Y at p", p2, Yp2, colors.Y);
      drawP(p2);
    };

    /* ----- Numbers ----- */

    const pair = (w) => "(" + w.map((x) => (Math.abs(x) < 0.0005 ? 0 : x).toFixed(3).replace("-", "\u2212")).join(", ") + ")";
    const VIEWS = {
      carry: {
        t: 0.9,
        keyY: "Y, the field we differentiate",
        keyL: "Lie derivative of Y along X",
        steps: ["1. Follow X", "2. Read Y", "3. Carry back", "4. Compare"],
        captions: [
          "Drag p, change the example, or press Play.",
          "Follow the current X from p for time t. Call the arrival point q.",
          "Read Y at q. It lives in a different tangent plane, so we cannot subtract it from Y at p yet.",
          "Let the current carry that arrow back to p. It may turn and stretch on the way.",
          "Both arrows now stand at p. Subtract and divide by t. As t shrinks, this becomes the Lie derivative.",
        ],
        numbers: ["Y at p", "Y at q, carried back", "Difference divided by t"],
      },
      loop: {
        t: 0.7, // Four legs need more room than one.
        keyY: "Y, now a second current",
        keyL: "The gap",
        steps: ["1. Along X", "2. Along Y", "3. Back along X", "4. Back along Y"],
        captions: [
          "Drag p, change the example, or press Play.",
          "Follow X from p for time t.",
          "From there, follow Y for the same time t.",
          "Now undo the first leg: follow X backwards for time t.",
          "Undo the second leg. If the two flows commute, we are home. If not, the gap divided by t² approaches the Lie derivative as t shrinks.",
        ],
        numbers: ["Start p", "End of the loop", "Gap divided by t²"],
      },
    };

    const undefinedHere = () => {
      write("message", "A field is not defined at p or on the way. Move p, or change the formula.");
      ["yp", "back", "quotient", "exact"].forEach((k) => write(k, "undefined"));
    };
    const seam = () => {
      const jumps = (f) => range(7, (i) => i * 0.9).some((s) => norm(add(f(s, 0), f(s, TAU), -1)) + norm(add(f(0, s), f(TAU, s), -1)) > 1e-6);
      return surface.periodic && (jumps(state.X) || jumps(state.Y)) ? "This formula does not repeat after 2π, so the field jumps along a seam of the torus. Try sin or cos." : "";
    };

    const computeLoop = () => {
      const p = state.p;
      const L = bracket(state.X, state.Y, p);
      if (![state.X(p[0], p[1]), state.Y(p[0], p[1]), L].every((w) => w.every(isFinite))) {
        result = null;
        undefinedHere();
        return;
      }
      const legs = [];
      let from = p;
      for (let i = 0; i < 4; i++) {
        const leg = flow(i % 2 ? state.Y : state.X, from, i < 2 ? state.t : -state.t, inside);
        legs.push(leg);
        from = leg.path[leg.path.length - 1].slice(0, 2);
        if (leg.path.length <= STEPS) break;
      }
      const done = legs.length === 4 && legs[3].path.length > STEPS;
      const gap = done ? add(from, p, -1) : null;
      result = { legs, gap };
      write("yp", pair(p));
      write("back", done ? pair(from) : "not reached");
      write("quotient", done ? pair(gap.map((x) => x / (state.t * state.t))) : "not reached");
      write("exact", pair(L));
      write("message", seam() || (done ? "" : "The loop leaves the patch, so it stops at the edge. Make t smaller, or move p toward the middle."));
    };

    const compute = () => {
      dirty = true;
      const p = state.p;
      if (state.view === "loop") {
        computeLoop();
        return;
      }
      const Yp = state.Y(p[0], p[1]);
      const run = flow(state.X, p, state.t, inside);
      const end = run.path[run.path.length - 1];
      const Yq = state.Y(end[0], end[1]);
      const L = bracket(state.X, state.Y, p);
      const atP = solve(matrix(end), Yq);
      if (![Yp, Yq, L, atP].every((w) => w.every(isFinite))) {
        result = null;
        undefinedHere();
        return;
      }
      // One scale for all the arrows of the construction, so they can be compared by eye.
      const longest = Math.max(norm(push(p, Yp)), norm(push(p, atP)), norm(push(p, L)), norm(push(end, Yq)));
      result = { path: run.path, Yp, Yq, L, atP, k: Math.min(0.6, 1.15 / (longest || 1)) };
      write("yp", pair(Yp));
      write("back", pair(atP));
      write("quotient", run.time > 0 ? pair(add(atP, Yp, -1).map((x) => x / run.time)) : "p is on the edge");
      write("exact", pair(L));
      const cut = run.path.length <= STEPS;
      write("message", seam() || (cut ? "The current leaves the patch after t = " + run.time.toFixed(2) + ", so we stop there." : ""));
    };

    const showStage = () => {
      const k = Math.ceil(state.stage);
      root.querySelectorAll("[data-lie-stage]").forEach((b) => b.setAttribute("aria-current", +b.getAttribute("data-lie-stage") === k ? "step" : "false"));
      write("caption", VIEWS[state.view].captions[k]);
    };

    /* ----- Controls ----- */

    const inputs = ["xu", "xv", "yu", "yv"].map($).filter(Boolean);
    const setFields = (parts) => {
      const field = (f, g) => (u, v) => {
        const s = { u, v, a: state.a, b: state.b };
        return [f(s), g(s)];
      };
      state.X = field(parts[0], parts[1]);
      state.Y = field(parts[2], parts[3]);
      fieldsChanged();
    };
    const readFields = () => {
      let ok = true;
      const parts = inputs.map((input) => {
        const error = $(input.getAttribute("data-lie-field") + "-error");
        try {
          const f = parse(input.value);
          input.removeAttribute("aria-invalid");
          return f;
        } catch (e) {
          ok = false;
          input.setAttribute("aria-invalid", "true");
          error.textContent = e.message;
          return null;
        }
      });
      ["x", "y"].forEach((k, i) => {
        if (parts[2 * i] && parts[2 * i + 1]) $(k + "-error").textContent = "";
      });
      if (ok) setFields(parts); // Otherwise keep showing the last fields that worked.
    };
    const fieldsChanged = () => {
      baseDirty = true;
      if (still.matches) resetParticles();
      compute();
    };

    const examples = () => EXAMPLES[surface.periodic ? "torus" : "plane"];
    const loadExample = (i) => {
      const e = examples()[i];
      const formulas = e.X.concat(e.Y);
      inputs.forEach((input, k) => (input.value = formulas[k]));
      write("note", e.note);
      ["x-error", "y-error"].forEach((k) => write(k, ""));
      inputs.forEach((input) => input.removeAttribute("aria-invalid"));
      setFields(formulas.map(parse));
    };
    const loadSurface = (name) => {
      const wasTorus = surface && surface.periodic;
      const first = !surface;
      surface = SURFACES[name];
      state.yaw = surface.view[0];
      state.pitch = surface.view[1];
      buildMesh();
      // The formulas survive a change of surface when the chart is the same.
      if (first || wasTorus !== surface.periodic) {
        state.p = surface.start.slice();
        const select = $("example");
        select.textContent = "";
        examples().forEach((e, i) => select.add(new Option(e.name, i)));
        if (inputs.length) select.add(new Option("Your own formulas", "own"));
        loadExample(0);
      } else compute();
      resetParticles();
    };

    root.querySelectorAll("[data-lie-surface]").forEach((input) => {
      input.addEventListener("change", () => loadSurface(input.value));
    });
    $("example").addEventListener("change", (e) => {
      if (e.target.value !== "own") loadExample(+e.target.value);
      else inputs[0].focus();
    });
    inputs.forEach((input) =>
      input.addEventListener("input", () => {
        $("example").value = "own";
        $("note").textContent = "Each formula may use u, v, the two sliders a and b, and functions such as sin, cos and exp.";
        readFields();
      })
    );
    ["a", "b", "t"].forEach((k) => {
      const slider = $(k);
      if (!slider) return;
      const show = () => ($(k + "-value").textContent = (+slider.value).toFixed(2).replace("-", "\u2212"));
      slider.value = state[k]; // Browsers restore old values on reload.
      show();
      slider.addEventListener("input", () => {
        state[k] = +slider.value;
        show();
        if (k === "t") compute();
        else fieldsChanged();
      });
    });

    const goTo = (from, to) => {
      state.stage = still.matches ? to : from;
      state.target = to;
      showStage();
      dirty = true;
    };
    $("play").addEventListener("click", () => goTo(0, 4));
    const showView = () => {
      const view = VIEWS[state.view];
      write("key-y", view.keyY);
      write("key-l", view.keyL);
      $("key-carried").parentNode.hidden = state.view === "loop";
      root.querySelectorAll("[data-lie-stage]").forEach((b, i) => (b.textContent = view.steps[i]));
      ["yp-label", "back-label", "quotient-label"].forEach((k, i) => write(k, view.numbers[i]));
    };
    root.querySelectorAll("[data-lie-view]").forEach((input) =>
      input.addEventListener("change", () => {
        VIEWS[state.view].t = state.t; // Each view keeps its own t.
        state.view = input.value;
        showView();
        $("t").value = VIEWS[state.view].t;
        $("t").dispatchEvent(new Event("input")); // Also recomputes.
        goTo(0, 4);
      })
    );
    root.querySelectorAll("[data-lie-stage]").forEach((b) => {
      const k = +b.getAttribute("data-lie-stage");
      b.addEventListener("click", () => goTo(k - 1, k));
    });

    /* ----- Pointer: drag p along the surface, or drag anything else to turn it ----- */

    const pick = (x, y) => {
      let best = null;
      let least = Infinity;
      const n = surface.cells;
      const size = surface.hi - surface.lo;
      const FINE = 3;
      for (let i = 0; i <= n[0] * FINE; i++) {
        for (let j = 0; j <= n[1] * FINE; j++) {
          const p = [surface.lo + (size * i) / (n[0] * FINE), surface.lo + (size * j) / (n[1] * FINE)];
          const s = project(at(p));
          const d = (s[0] - x) * (s[0] - x) + (s[1] - y) * (s[1] - y);
          if (d < least && visible(s)) {
            least = d;
            best = p;
          }
        }
      }
      return best;
    };
    const place = (e) => {
      const box = canvas.getBoundingClientRect();
      return [e.clientX - box.left, e.clientY - box.top];
    };
    const nearP = (s) => {
      const p = project(at(state.p));
      return Math.hypot(p[0] - s[0], p[1] - s[1]) < 26;
    };
    let drag = null;
    canvas.addEventListener("pointerdown", (e) => {
      const s = place(e);
      drag = { id: e.pointerId, p: nearP(s), last: s };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      const s = place(e);
      if (!drag || drag.id !== e.pointerId) {
        canvas.style.cursor = nearP(s) ? "move" : "grab";
        return;
      }
      if (drag.p) {
        state.p = pick(s[0], s[1]) || state.p;
        compute();
      } else {
        state.yaw += (s[0] - drag.last[0]) * 0.008;
        state.pitch = clamp(state.pitch + (s[1] - drag.last[1]) * 0.008, 0.15, 1.5);
        baseDirty = true;
      }
      drag.last = s;
    });
    ["pointerup", "pointercancel"].forEach((k) => canvas.addEventListener(k, () => (drag = null)));
    // On touch screens a vertical swipe scrolls the page, except when it starts on p.
    canvas.addEventListener(
      "touchstart",
      (e) => {
        if (nearP(place(e.touches[0]))) e.preventDefault();
      },
      { passive: false }
    );
    canvas.addEventListener("keydown", (e) => {
      const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowDown: [0, -1], ArrowUp: [0, 1] }[e.key];
      if (!move) return;
      e.preventDefault();
      if (e.shiftKey) {
        state.yaw += move[0] * 0.1;
        state.pitch = clamp(state.pitch + move[1] * 0.1, 0.15, 1.5);
        baseDirty = true;
        return;
      }
      const p = add(state.p, move, 0.05);
      state.p = surface.periodic ? p : p.map((x) => clamp(x, -2, 2));
      compute();
    });

    /* ----- Loop: runs only while the widget is on screen ----- */

    const SECONDS = [1.5, 0.9, 2, 1.1]; // Length of each step.
    let frame = null;
    let before = 0;
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - before) / 1000, 0.05);
      before = now;
      if (!width) return;
      if (state.stage < state.target) {
        state.stage = Math.min(state.target, state.stage + dt / SECONDS[Math.floor(state.stage)]);
        showStage();
        dirty = true;
      }
      if (!still.matches) {
        for (owed += dt; owed >= STEP; owed -= STEP) drift(STEP * SPEED);
        dirty = true;
      }
      if (baseDirty) {
        drawBase();
        baseDirty = false;
        dirty = true;
      }
      if (!dirty) return;
      dirty = false;
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(base, 0, 0, width, height);
      drawParticles();
      drawStory();
    };

    readColors();
    resize();
    const chosen = root.querySelector("[data-lie-surface]:checked");
    loadSurface(chosen ? chosen.value : "hills");
    showStage();
    new ResizeObserver(resize).observe(canvas);
    new MutationObserver(readColors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    new IntersectionObserver((entries) => {
      const on = entries[entries.length - 1].isIntersecting;
      if (on && frame === null) {
        before = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!on && frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    }).observe(canvas);
  };

  document.querySelectorAll("[data-lie]").forEach(mount);
})();

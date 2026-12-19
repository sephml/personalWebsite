// Camera coordinates in the original hangar plate. Positive Z points away.
const focal = 1100;
const world = ([x, y, z]) => [
  ((x - 1150) * z) / focal,
  ((y - 255) * z) / focal,
  z,
];
const project = ([x, y, z]) => [1150 + (x * focal) / z, 255 + (y * focal) / z];
const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
const unit = (a) => a.map((v) => v / Math.hypot(...a));
const cross = ([x, y, z], [a, b, c]) => [
  y * c - z * b,
  z * a - x * c,
  x * b - y * a,
];
const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);

// One second between marks. Art-direct the framing at each mark, then
// interpolate in world space so the camera supplies the foreshortening.
const runs = [
  {
    lag: 0.64,
    shots: [1.17, 1.29, 1.44, 2.82, 2.94],
    points: [
      [425, 346, 2600],
      [815, 298, 1820],
      [1170, 191, 1250],
      [1485, 232, 1550],
      [1800, 326, 2100],
    ],
  },
  {
    lag: 0.86,
    shots: [1.5, 1.64, 2.35, 2.48, 3.85, 4.01],
    points: [
      [1910, 160, 3400],
      [1540, 200, 3000],
      [1280, 295, 2470],
      [1120, 324, 1850],
      [876, 199, 1160],
      [275, 148, 780],
    ],
  },
  {
    lag: 0.47,
    shots: [1.04, 1.17, 2.35, 2.48],
    points: [
      [300, 132, 1250],
      [780, 184, 880],
      [1410, 286, 750],
      [1780, 207, 1240],
    ],
  },
  {
    lag: 0.73,
    shots: [1.13, 1.27, 2.68, 2.84, 3.62, 3.76],
    points: [
      [1820, 294, 1800],
      [1460, 230, 1660],
      [1110, 176, 1880],
      [952, 241, 2430],
      [1130, 315, 2900],
      [1510, 233, 3330],
      [1810, 155, 3600],
    ],
  },
].map((run) => ({ ...run, points: run.points.map(world) }));

function track(run, t, pursuer) {
  const u = t - (pursuer ? run.lag : 0);
  const p = run.points;
  const i = Math.max(0, Math.min(p.length - 2, Math.floor(u)));
  const a = p[i],
    b = p[i + 1];
  const v = add(b, p[i - 1] || add(a, add(a, b, -1)), -1);
  const w = add(p[i + 2] || add(b, add(b, a, -1)), a, -1);
  const s = u - i;
  const pos = a.map(
    (x, j) =>
      x +
      (b[j] - x) * s * s * (3 - 2 * s) +
      0.5 * s * (1 - s) * ((1 - s) * v[j] - s * w[j]),
  );
  // The pursuing pilot cuts across the turn rather than following the wake.
  if (pursuer) {
    pos[1] = pos[1] * 0.68 + 30 * Math.cos(u * 1.57);
    pos[2] += 90 * Math.cos(u * 1.2);
  }
  return pos;
}

// Hull sections run nose to tail. Local axes are forward, down, starboard.
function spacecraft(crescent) {
  const faces = [];
  function loft(sections, tone, offset = 0) {
    let last;
    for (const [x, y, r, h] of sections) {
      const ring = Array.from({ length: 8 }, (_, i) => [
        x,
        y + h * Math.cos((i * Math.PI) / 4),
        offset + r * Math.sin((i * Math.PI) / 4),
      ]);
      if (last)
        ring.forEach((pt, i) => {
          const j = (i + 1) % 8;
          faces.push([tone, [last[i], pt, ring[j], last[j]]]);
        });
      last = ring;
    }
  }
  const engines = [];
  const strips = [];
  if (crescent) {
    // A vertical crescent around a suspended, dark observation pod.
    loft(
      [
        [18, 0, 1, 1],
        [15, 0, 10, 10],
        [6, 0, 14, 14],
        [-7, 0, 13, 13],
        [-17, 0, 7, 7],
      ],
      0.48,
    );
    loft(
      [
        [8, 0, 14, 14],
        [3, 0, 16, 16],
        [-4, 0, 15, 15],
      ],
      1.15,
    );
    loft(
      [
        [-9, 0, 8, 8],
        [-21, 0, 10, 10],
        [-31, 0, 7, 7],
      ],
      0.6,
    );
    engines.push([-31, 0, 0]);
    for (const sign of [-1, 1]) {
      // Spanwise ribs form a curved shell with a silver bevel on the inside.
      const ribs = [
        [-21, 0, 10, 10],
        [-18, 16, 12, 9],
        [-9, 30, 12, 8],
        [7, 41, 10, 6],
        [26, 45, 8, 4],
        [43, 43, 1, 1],
      ];
      let prev;
      for (const [x, y, w, h] of ribs) {
        const ring = [
          [x + w, y * sign, 0],
          [x + w * 0.6, y * sign, h],
          [x - w, y * sign, h * 0.4],
          [x - w, y * sign, -h * 0.4],
          [x + w * 0.6, y * sign, -h],
        ];
        if (prev)
          ring.forEach((p, i) => {
            const j = (i + 1) % ring.length;
            faces.push([
              [1.65, 0.77, 0.32, 0.77, 1.65][i],
              [p, ring[j], prev[j], prev[i]],
            ]);
          });
        prev = ring;
      }
      strips.push(
        [
          [6, sign * 39, 0],
          [26, sign * 43, 0],
        ],
        [
          [14, 0, sign * 9],
          [10, 0, sign * 13],
        ],
      );
    }
  } else {
    // Short armored bridge with two independent, forward-reaching drive pods.
    loft(
      [
        [16, 0, 2, 3],
        [13, 0, 11, 8],
        [2, 0, 19, 13],
        [-15, 0, 18, 13],
        [-27, 0, 11, 7],
        [-28, 0, 1, 1],
      ],
      1.18,
    );
    loft(
      [
        [18, -3, 1, 1],
        [12, -6, 9, 6],
        [0, -9, 10, 6],
        [-7, -9, 8, 4],
      ],
      0.29,
    );
    loft(
      [
        [-3, 0, 30, 3],
        [-12, 0, 31, 5],
        [-18, 0, 30, 3],
      ],
      0.63,
    );
    for (const sign of [-1, 1]) {
      const offset = sign * 26;
      loft(
        [
          [49, 0, 2, 3],
          [38, 0, 5, 6],
          [7, 0, 6, 7],
          [-5, 0, 9, 10],
          [-22, 0, 9, 10],
          [-29, 0, 7, 7],
        ],
        1.24,
        offset,
      );
      loft(
        [
          [4, 0, 7, 8],
          [-3, 0, 9, 10],
          [-8, 0, 9.5, 10.5],
        ],
        0.34,
        offset,
      );
      loft(
        [
          [-25, 0, 8, 8],
          [-32, 0, 8, 8],
          [-37, 0, 5, 5],
        ],
        0.45,
        offset,
      );
      engines.push([-37, 0, offset]);
      strips.push(
        [
          [35, -5, offset],
          [8, -7, offset],
        ],
        [
          [35, 5, offset],
          [8, 7, offset],
        ],
      );
    }
  }
  return { faces, engines, strips };
}
const models = [spacecraft(false), spacecraft(true)];
const colors = ["#60bcff", "#ff8052"];

function glow(ctx, [x, y], radius, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, "#fffcef");
  g.addColorStop(0.18, color);
  g.addColorStop(1, color + "00");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  ctx.globalAlpha = 1;
}
function streak(ctx, a, b, width, color, alpha = 1) {
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(...a);
  ctx.lineTo(...b);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function fighter(ctx, buffer, run, t, pursuer, type) {
  const at = (u) => track(run, u, pursuer);
  const origin = at(t),
    [x, y] = project(origin);
  if (x < 520 || x > 1800) return;
  const forward = unit(add(at(t + 0.025), at(t - 0.025), -1));
  const right = unit(cross(forward, [0, 1, 0]));
  const down = cross(right, forward);
  const acceleration = add(add(at(t + 0.32), at(t - 0.32)), origin, -2);
  const roll = Math.atan2(dot(acceleration, right), 33);
  const side = add(
    right.map((v) => v * Math.cos(roll)),
    down,
    Math.sin(roll),
  );
  const vertical = cross(side, forward);
  const transform = ([a, b, c]) =>
    add(add(add(origin, forward, a), vertical, b), side, c);
  const scale = focal / origin[2],
    color = colors[type];
  const view = unit(origin);
  const facing = dot(forward, view);
  const pixels = buffer.canvas.width;
  buffer.clearRect(0, 0, pixels, pixels);
  buffer.save();
  buffer.translate(pixels / 2 - x, pixels / 2 - y);
  const faces = models[type].faces
    .map(([tone, verts]) => {
      const points = verts.map(transform);
      const [a, b, c] = points;
      const normal = unit(cross(add(b, a, -1), add(c, a, -1)));
      const depth = points.reduce((s, p) => s + p[2], 0) / points.length;
      // Cool planetary bounce below and a narrow bright rim toward the nebula.
      const rim = (1 - Math.min(1, Math.abs(dot(normal, view)))) ** 4;
      const key = Math.abs(dot(normal, [0.34, -0.76, 0.55]));
      const light =
        tone * (12 + Math.abs(normal[1]) * 36 + key ** 4 * 58 + rim * 95);
      return { depth, points, light };
    })
    .sort((a, b) => b.depth - a.depth);
  for (const { points, light: l } of faces) {
    buffer.fillStyle =
      buffer.strokeStyle = `rgb(${l * 0.74},${l * 0.97 + 5},${l * 1.25 + 18})`;
    buffer.lineWidth = 0.48;
    buffer.beginPath();
    for (const p of points) buffer.lineTo(...project(p));
    buffer.closePath();
    buffer.fill();
    buffer.stroke();
  }
  const screen = (point) => project(transform(point));
  const visibility = Math.max(0, Math.min(1, (facing + 0.86) * 1.3));
  buffer.globalCompositeOperation = "lighter";
  for (const [a, b] of models[type].strips) {
    streak(buffer, screen(a), screen(b), scale * 1.6, color, 0.72);
  }
  for (const mount of models[type].engines) {
    const engine = screen(mount);
    const end = screen(add(mount, [-40, 0, 0]));
    const dx = end[0] - engine[0],
      dy = end[1] - engine[1];
    buffer.save();
    buffer.translate(...engine);
    buffer.rotate(Math.atan2(dy, dx));
    buffer.scale(Math.max(1, Math.hypot(dx, dy)), scale * 4);
    const plume = buffer.createRadialGradient(0, 0, 0, 0, 0, 1);
    plume.addColorStop(0, color);
    plume.addColorStop(0.45, color + "65");
    plume.addColorStop(1, color + "00");
    buffer.fillStyle = plume;
    buffer.globalAlpha = 0.74 * visibility;
    buffer.fillRect(0, -1, 1, 2);
    buffer.restore();
    glow(buffer, engine, scale * 17, color, 0.64 * visibility);
    glow(buffer, engine, scale * 5, "#ffe8cd", visibility);
  }
  buffer.restore();
  // Integrate a short shutter interval along the projected velocity.
  const [px, py] = project(at(t - 0.009));
  const blur = Math.hypot(px - x, py - y);
  const samples = Math.min(8, Math.ceil(blur) + 1);
  const radius = Math.ceil(80 * scale);
  for (let i = 0; i < samples; i++) {
    const k = i / samples - 0.5;
    ctx.globalAlpha = (1 / (i + 1)) * 0.96;
    ctx.drawImage(
      buffer.canvas,
      pixels / 2 - radius,
      pixels / 2 - radius,
      2 * radius,
      2 * radius,
      x - radius + (px - x) * k,
      y - radius + (py - y) * k,
      2 * radius,
      2 * radius,
    );
  }
  ctx.globalAlpha = 1;
}

function volley(ctx, run, t, type) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const start of run.shots) {
    const age = t - start;
    if (age < 0 || age > 0.52) continue;
    const source = track(run, start, true);
    // Aim ahead from launch time. Bolts keep their velocity as the target turns.
    const delay = 0.18;
    const aim = track(run, start + delay, false);
    const graze = run === runs[2] && start === run.shots[1];
    aim[1] += graze ? 6 : Math.sin(start * 17) * 31;
    if (graze && age >= delay) {
      const dt = age - delay;
      const center = project(aim);
      const fade = Math.exp(-dt * 12);
      glow(ctx, center, 60, "#ff963e", fade);
      for (let i = 0; i < 20; i++) {
        const speed = [330 * Math.cos(i * 9) + 185, 180 * Math.sin(i * 17), 0];
        streak(
          ctx,
          project(add(aim, speed, dt)),
          project(add(aim, speed, dt + 0.017)),
          1.6,
          "#ffbd7b",
          fade,
        );
      }
      continue;
    }
    const velocity = add(aim, source, -1).map((v) => v / delay);
    const pos = add(source, velocity, age);
    if (pos[2] < 350) continue;
    const head = project(pos),
      tail = project(add(pos, velocity, -Math.min(age, 0.012)));
    const size = focal / pos[2],
      color = colors[type];
    if (age < 0.07)
      glow(
        ctx,
        project(track(run, t, true)),
        24 * size,
        color,
        0.65 * (1 - age / 0.07),
      );
    streak(ctx, tail, head, 7 * size, color, 0.14);
    streak(ctx, tail, head, 2.7 * size, color, 0.8);
    streak(ctx, tail, head, 1.1 * size, "#fff5da");
  }
  ctx.restore();
}

export function createBattle() {
  const opening = new Path2D(
    "M640 430L649 202L735 115L1672 60V264L1582 346L1280 318L1100 402L890 424Z",
  );
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 320;
  const buffer = canvas.getContext("2d");
  const duration = runs.reduce((sum, r) => sum + r.points.length, 0);
  return (ctx, time) => {
    let t = time % duration,
      index = 0;
    while (t >= runs[index].points.length) {
      t -= runs[index++].points.length;
    }
    const run = runs[index],
      type = index % 2;
    ctx.save();
    ctx.clip(opening);
    const order =
      track(run, t, true)[2] > track(run, t, false)[2]
        ? [true, false]
        : [false, true];
    for (const chasing of order)
      fighter(ctx, buffer, run, t, chasing, chasing ? type : 1 - type);
    volley(ctx, run, t, type);
    ctx.restore();
  };
}

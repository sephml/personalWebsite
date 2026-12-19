import React, { useEffect, useRef } from "react";
import hangar from "../../Assets/hangar.webp";

// All positions use the artwork's native 1672 x 941 coordinates.
const opening = new Path2D(
  "M640 430L649 202L735 115L1672 60V264L1582 346L1280 318L1100 402L890 424Z",
);
const cyan = "#45eaff";
const red = "#ff532c";

function flare(ctx, x, y, r, color) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, r);
  light.addColorStop(0, "white");
  light.addColorStop(0.16, color);
  light.addColorStop(1, color + "00");
  ctx.fillStyle = light;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

// The pursuer follows the leader's previous course, with a wider banking turn.
function position(t, pass, chasing) {
  const u = t - (chasing ? 0.78 : 0);
  const phase = u * 1.72 + pass * 2.6;
  const direction = pass % 2 ? -1 : 1;
  const x = direction === 1 ? 505 + u * 338 : 1800 - u * 338;
  const y =
    256 + Math.sin(phase) * (chasing ? 63 : 55) + Math.cos(u * 2.8) * 22;
  return {
    x,
    y,
    direction,
    bank: Math.cos(phase),
    scale: 0.68 + 0.26 * Math.sin(u * 1.65 + pass) + 0.12 * (pass % 2),
  };
}

function fighter(ctx, t, pass, chasing) {
  const at = (time) => position(time, pass, chasing);
  const ship = at(t),
    next = at(t + 0.01);
  const interceptor = chasing !== Boolean(pass % 2);
  const color = interceptor ? red : cyan;
  ctx.save();
  // Exhaust follows the curved trajectory.
  for (let i = 1; i < 28; i++) {
    const a = at(t - 0.013 * i),
      b = at(t - 0.013 * (i + 1));
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.55 * (1 - i / 28) ** 2;
    ctx.lineWidth = 6 * ship.scale * (1 - i / 28);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.translate(ship.x, ship.y);
  ctx.scale(ship.direction * ship.scale, ship.scale);
  ctx.rotate(Math.atan2(next.y - ship.y, Math.abs(next.x - ship.x)));
  // Project swept wings around the fuselage's roll axis.
  const roll = ship.bank * 1.1 + 0.26;
  function panel(fill, points) {
    ctx.beginPath();
    for (const [x, y, z = 0] of points) {
      const depth = z * Math.cos(roll) - y * Math.sin(roll);
      ctx.lineTo(x - depth * 0.37, y * Math.cos(roll) + z * Math.sin(roll));
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#060c21";
    ctx.stroke();
  }
  const span = interceptor ? 46 : 33;
  for (const side of [-1, 1]) {
    const tip = side * span;
    panel(side === 1 ? "#525e79" : "#a0b3ca", [
      [20, 0],
      [-29, 0],
      [-41, 0, tip],
      [interceptor ? -24 : -14, 0, tip],
    ]);
    panel("#202942", [
      [-38, 0, tip],
      [-28, -4, tip],
      [1, 0, tip],
      [-30, 4, tip],
    ]);
    flare(
      ctx,
      -38 - 0.37 * tip * Math.cos(roll),
      tip * Math.sin(roll),
      8,
      color,
    );
  }
  panel("#202237", [
    [56, 0],
    [-28, 11],
    [-34, -8],
    [12, -8],
  ]);
  panel("#acbad4", [
    [56, 0],
    [-28, -2],
    [-34, -8],
    [12, -8],
  ]);
  panel("#101930", [
    [26, -4],
    [9, -13],
    [-6, -10],
    [-11, -5],
  ]);
  panel("#6c7997", [
    [-10, -5],
    [-39, -26],
    [-30, -5],
  ]);
  panel(color, [
    [9, -11],
    [20, -5],
    [6, -7],
  ]);
  flare(ctx, -33, 1, 20, color);
  ctx.fillStyle = "white";
  ctx.fillRect(-39, -1, 12, 3);
  ctx.restore();
}

function battle(ctx, time) {
  ctx.save();
  ctx.clip(opening);
  // Alternate the chase direction and which craft has the lead.
  const pass = Math.floor(time / 4.6),
    t = time % 4.6;
  for (const start of [1.12, 1.32, 1.52, 2.43, 2.62, 2.81, 3.01]) {
    const age = t - start;
    if (age < 0 || age > 0.57) continue;
    const from = position(start, pass, true),
      target = position(start + 0.32, pass, false);
    const dx = target.x - from.x,
      dy = target.y - from.y + 36 * Math.sin(start * 11);
    ctx.save();
    ctx.translate(from.x + (dx * age) / 0.32, from.y + (dy * age) / 0.32);
    ctx.rotate(Math.atan2(dy, dx));
    ctx.shadowColor = pass % 2 ? cyan : red;
    ctx.shadowBlur = 9;
    ctx.fillStyle = ctx.shadowColor;
    ctx.fillRect(-24, -2, 49, 4);
    ctx.fillStyle = "#fff5cf";
    ctx.fillRect(-22, -0.9, 45, 1.8);
    ctx.restore();
  }
  fighter(ctx, t, pass, false);
  fighter(ctx, t, pass, true);
  ctx.restore();
}

function weld(ctx, t) {
  ctx.save();
  ctx.translate(1139, 530);
  ctx.globalCompositeOperation = "lighter";
  const intensity =
    Math.max(0, Math.sin(t * 4.7) + 0.5) * (0.7 + 0.15 * Math.sin(t * 45));
  flare(ctx, 0, 0, 21 + intensity * 44, "#429aff");
  for (let i = 0; i < 54; i++) {
    const age = (t + i * 0.137) % 1.22;
    if (age > 0.56 || Math.sin((t - age) * 4.7) < -0.4) continue;
    const vx = 209 * Math.cos(i * 43),
      vy = 178 * Math.sin(i * 71) - 85;
    const x = vx * age,
      y = vy * age + 560 * age ** 2;
    ctx.globalAlpha = 1 - age / 0.56;
    ctx.strokeStyle = i % 3 ? "#ff943d" : "#fffbd9";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - vx * 0.018, y - (vy + 1120 * age) * 0.018);
    ctx.stroke();
  }
  ctx.restore();
}

export default function Hangar({ still }) {
  const canvas = useRef(null);
  const elapsed = useRef(1.68);
  useEffect(() => {
    const node = canvas.current,
      ctx = node.getContext("2d");
    if (!ctx) return;
    let frame, previous;
    function draw(now) {
      if (previous) elapsed.current += Math.min(now - previous, 60) / 1000;
      previous = now;
      ctx.clearRect(0, 0, 1672, 941);
      battle(ctx, elapsed.current);
      weld(ctx, elapsed.current);
      if (!still) frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) {
        previous = null;
        frame = requestAnimationFrame(draw);
      }
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [still]);
  return (
    <div className="hangar" aria-hidden="true">
      <img src={hangar} alt="" fetchpriority="high" />
      <canvas ref={canvas} width="1672" height="941" />
    </div>
  );
}

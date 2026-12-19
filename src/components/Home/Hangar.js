import React, { useEffect, useRef } from "react";
import { createBattle } from "./battle";
import hangar from "../../Assets/hangar.webp";

function flare(ctx, x, y, r, color) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, r);
  light.addColorStop(0, "white");
  light.addColorStop(0.16, color);
  light.addColorStop(1, color + "00");
  ctx.fillStyle = light;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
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
    const battle = createBattle();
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

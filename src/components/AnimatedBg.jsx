"use client";
import { useEffect, useRef } from "react";

export default function AnimatedBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let w, h, t = 0;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function hexToRgba(hex, alpha) {
      const h = hex.replace("#", "");
      const bigint = parseInt(h, 16);
      const r = (bigint >> 16) & 255;
      const g = (bigint >> 8) & 255;
      const b = bigint & 255;
      return `rgba(${r},${g},${b},${alpha})`;
    }

    function getPalette() {
      const cs = getComputedStyle(document.documentElement);
      return {
        s: cs.getPropertyValue("--surface-alt").trim(),
        sa: cs.getPropertyValue("--accent").trim(),
        a: cs.getPropertyValue("--highlight").trim(),
        hi: cs.getPropertyValue("--text").trim()
      };
    }

    const stars = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 2,
      speed: 0.2 + Math.random() * 0.5,
      alpha: 0.3 + Math.random() * 0.7
    }));

    function drawWave(offset, amp, freq, color, speed) {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 12) {
        const y =
          h * 0.6 +
          Math.sin(x * freq + t * speed + offset) * amp +
          Math.cos(x * (freq * 0.6) + t * speed * 0.7) * (amp * 0.4);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function animate() {
      t += 0.018;
      ctx.clearRect(0, 0, w, h);

      const pal = getPalette();

      drawWave(120, 44, 0.011, hexToRgba(pal.hi, 0.06), 1.0);
      drawWave(20, 88, 0.009, hexToRgba(pal.a, 0.055), 0.75);
      drawWave(-60, 140, 0.007, hexToRgba(pal.sa, 0.05), 0.6);

      stars.forEach(star => {
        star.y -= star.speed;
        if (star.y < 0) star.y = h;
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    }

    animate();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="bgCanvas" />
      <div className="bg-overlay" />
    </>
  );
}

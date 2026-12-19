"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HolidayBackground.module.css";

const STAR_COUNT = 72;
const STAR_COUNT_MOBILE = 36;
const SNOW_COUNT = 54;
const SNOW_COUNT_MOBILE = 22;
const MAX_DPR = 1.5;
const COLORS = {
  star: "#f7f1e4",
  snow: "232, 224, 206",
};

type Star = { left: string; top: string; size: number; delay: string; duration: string };

function makeStars(count: number): Star[] {
  return Array.from({ length: count }, () => ({
    left: `${(Math.random() * 100).toFixed(2)}%`,
    top: `${(Math.random() * 58).toFixed(2)}%`,
    size: Math.random() > 0.84 ? 2 : 1,
    delay: `${(Math.random() * 4).toFixed(2)}s`,
    duration: `${(2.4 + Math.random() * 3.4).toFixed(2)}s`,
  }));
}

export default function HolidayBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stars, setStars] = useState<Star[]>([]);
  const [active, setActive] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setReduced(motion.matches);
      setMobile(narrow.matches);
      setStars(makeStars(narrow.matches ? STAR_COUNT_MOBILE : STAR_COUNT));
    };
    sync();
    motion.addEventListener("change", sync);
    narrow.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      narrow.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const section = root?.parentElement;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.06 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root || reduced || !active) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let last = 0;
    const count = mobile ? SNOW_COUNT_MOBILE : SNOW_COUNT;
    const flakes = Array.from({ length: count }, (_, index) => {
      const depth = index % 3;
      return {
        x: Math.random(),
        y: Math.random(),
        r: 0.55 + depth * 0.45,
        s: 0.012 + depth * 0.01,
        sway: 0.008 + depth * 0.006,
        phase: Math.random() * Math.PI * 2,
        a: 0.22 + depth * 0.14,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      width = root.clientWidth;
      height = root.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const dt = last ? Math.min(32, time - last) : 16;
      last = time;
      ctx.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.s * dt * 0.06;
        flake.x += Math.sin(time / 1100 + flake.phase) * flake.sway * dt * 0.06;
        if (flake.y > 1.04) flake.y = -0.04;
        if (flake.x > 1.04) flake.x = -0.02;
        if (flake.x < -0.04) flake.x = 1.02;
        ctx.fillStyle = `rgba(${COLORS.snow}, ${flake.a})`;
        ctx.beginPath();
        ctx.arc(flake.x * width, flake.y * height, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = window.requestAnimationFrame(draw);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    frame = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [active, mobile, reduced]);

  return (
    <div
      ref={rootRef}
      className={`${styles.bg}${active ? "" : ` ${styles.paused}`}${reduced ? ` ${styles.reduced}` : ""}`}
      aria-hidden="true"
    >
      <div className={styles.glow} />
      <div className={styles.aurora} />
      <div className={styles.stars}>
        {stars.map((star, index) => (
          <i key={index} style={{ left: star.left, top: star.top, width: star.size, height: star.size, background: COLORS.star, animationDelay: star.delay, animationDuration: star.duration }} />
        ))}
      </div>
      <div className={styles.moon}>
        <svg viewBox="0 0 64 64"><path fill="#f3e6c4" d="M38.5 8.2A24 24 0 1 0 52 46.8 18.4 18.4 0 1 1 38.5 8.2z" /></svg>
      </div>
      <canvas ref={canvasRef} className={styles.snow} />
      <svg className={styles.treesBack} viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice">
        <path fill="#1a3a2c" d="M0 160 70 42l70 118zm110 0 78-132 78 132zm130 0 64-100 64 100zm110 0 86-146 86 146zm150 0 70-112 70 112zm120 0 78-128 78 128zm130 0 66-104 66 104zm110 0 84-140 84 140zm140 0 72-118 72 118zm120 0 80-134 80 134z" />
      </svg>
      <svg className={styles.treesFront} viewBox="0 0 1440 130" preserveAspectRatio="xMidYMax slice">
        <path fill="#0a1812" d="M0 130 62 48l62 82zm96 0 74-108 74 108zm124 0 58-86 58 86zm102 0 80-118 80 118zm140 0 66-94 66 94zm112 0 72-104 72 104zm122 0 60-88 60 88zm96 0 78-112 78 112zm132 0 64-92 64 92z" />
      </svg>
      <div className={styles.lights}>{Array.from({ length: 14 }, (_, index) => <i key={index} />)}</div>
    </div>
  );
}

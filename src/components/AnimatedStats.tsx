"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 1400;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            // Ease-out cubic for a premium feel
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(value);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="stat-number">
      {count}
      {suffix}
    </span>
  );
}

export default function AnimatedStats() {
  return (
    <div className="stats-grid">
      {profile.stats.map((stat, i) => (
        <div key={stat.label} className="stat-card" style={{ animationDelay: `${i * 80}ms` }}>
          {/* Glow accent line */}
          <div className="stat-glow-line" />
          <Counter value={stat.value} suffix={stat.suffix} />
          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

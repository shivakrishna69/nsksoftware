import { useEffect, useRef, useState } from "react";
import { stats } from "../data/content";
import "./Stats.css";

function useCountUp(target, active) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const step = Math.max(1, Math.ceil(target / 80));
    let current = 0;
    let frame;

    const tick = () => {
      current += step;
      if (current >= target) {
        setValue(target);
        return;
      }
      setValue(current);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return value;
}

function StatBox({ target, suffix, label, active }) {
  const value = useCountUp(target, active);
  return (
    <div className="stat-box">
      <div className="stat-number">
        {value}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Stats() {
  const [active, setActive] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-wrapper" ref={ref}>
      {stats.map((stat) => (
        <StatBox key={stat.label} active={active} {...stat} />
      ))}
    </section>
  );
}

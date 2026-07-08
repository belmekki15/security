import { useEffect } from "react";

export default function Stats() {
  useEffect(() => {
    const animate = (el, target) => {
      let current = 0;
      const suffix = el.dataset.suffix || "";
      const prefix = el.dataset.prefix || "";
      const step = target / 60;

      const interval = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(interval);
        }
        const value = Number.isInteger(target) ? Math.floor(current) : current.toFixed(1);
        el.textContent = `${prefix}${value}${suffix}`;
      }, 25);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll("[data-target]").forEach((el) => {
            animate(el, parseFloat(el.dataset.target));
          });
          observer.unobserve(entry.target);
        }
      });
    });

    const bar = document.querySelector(".stats-bar");
    if (bar) observer.observe(bar);
  }, []);

  return (
    <div className="stats-bar reveal">
      <div className="stat-item">
        <div className="stat-num" data-target="99.8">0</div>
        <div className="stat-label">% UPTIME DÉTECTION</div>
      </div>

      <div className="stat-item">
        <div className="stat-num" data-target="12" data-suffix="ms">0</div>
        <div className="stat-label">LATENCE ANALYSE</div>
      </div>

      <div className="stat-item">
        <div className="stat-num" data-target="5" data-prefix="x10³">0</div>
        <div className="stat-label">FLUX / SECONDE</div>
      </div>

      <div className="stat-item">
        <div className="stat-num" data-target="2">0</div>
        <div className="stat-label"> AI models </div>
      </div>
    </div>
  );
}
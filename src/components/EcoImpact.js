"use client";
import { useEffect, useRef } from "react";
import styles from "./EcoImpact.module.css";

const metrics = [
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>, target: 80, suffix: "%", label: "Eau recyclée en circuit fermé" },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>, target: 100, suffix: "%", label: "Produits biologiques" },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>, target: 0, text: "Zéro", label: "Objectif zéro déchet" },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="36" height="36"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, target: 50, suffix: "%", label: "Réduction d'énergie" },
];

export default function EcoImpact() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          const numEl = e.target.querySelector("[data-eco-target]");
          if (numEl && !numEl.dataset.animated) {
            numEl.dataset.animated = "true";
            const target = parseInt(numEl.dataset.ecoTarget);
            const text = numEl.dataset.ecoText;
            if (text) { numEl.textContent = text; return; }
            const suffix = numEl.dataset.ecoSuffix || "";
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 50));
            const id = setInterval(() => {
              current += step;
              if (current >= target) { current = target; clearInterval(id); }
              numEl.textContent = current + suffix;
            }, 30);
          }
        }
      });
    }, { threshold: 0.2 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="eco-impact" style={{ padding: "100px 0", background: "rgba(13,148,136,0.03)" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Éco-Impact</span>
          <h2 className="section-title">Un pressing à <span className="gradient-text">impact positif</span></h2>
          <p className="section-subtitle">Le Maroc fait face au stress hydrique (811 m³/hab/an). WASHLY apporte une réponse concrète et citoyenne.</p>
        </div>
        <div className={styles.grid}>
          {metrics.map((m, i) => (
            <div className={`${styles.card} reveal`} key={i}>
              <div className={styles.icon}>{m.icon}</div>
              <div
                className={styles.number}
                data-eco-target={m.target}
                data-eco-suffix={m.suffix || ""}
                data-eco-text={m.text || ""}
              >
                {m.text || "0" + (m.suffix || "")}
              </div>
              <p>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

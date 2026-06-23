"use client";
import { useEffect, useRef } from "react";
import styles from "./CTA.module.css";

export default function CTA() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.ctaSection} ref={ref}>
      <div className="container">
        <div className={`${styles.content} reveal`}>
          <h2>Prêt à révolutionner<br />votre <span className="gradient-text">pressing</span> ?</h2>
          <p>Rejoignez WASHLY et faites partie de la première communauté de pressing éco-responsable au Maroc.</p>
          <div className={styles.buttons}>
            <a href="/dashboard" className="btn-primary">Commander maintenant</a>
            <a href="#services" className="btn-secondary">En savoir plus</a>
          </div>
        </div>
      </div>
    </section>
  );
}

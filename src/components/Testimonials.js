"use client";
import { useEffect, useRef } from "react";
import styles from "./Testimonials.module.css";

const testimonials = [
  { text: "Service exceptionnel ! Mon linge revient impeccable et je suis fière de contribuer à économiser l'eau. L'appli est super intuitive.", author: "Sara B.", role: "Jeune active, Casablanca", initial: "S" },
  { text: "Nous utilisons WASHLY pour tous nos uniformes. La qualité est constante et le suivi en temps réel est un vrai plus pour notre gestion.", author: "Karim M.", role: "Directeur Hôtel, Rabat", initial: "K" },
  { text: "Enfin un pressing qui pense à l'environnement ! Les produits bio sont parfaits pour les vêtements de mes enfants. Je recommande à 100%.", author: "Fatima Z.", role: "Mère de famille, Marrakech", initial: "F" },
];

export default function Testimonials() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" style={{ padding: "100px 0" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Témoignages</span>
          <h2 className="section-title">Ils nous font <span className="gradient-text">confiance</span></h2>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div className={`${styles.card} reveal`} key={i}>
              <div className={styles.stars}>★★★★★</div>
              <blockquote>&quot;{t.text}&quot;</blockquote>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initial}</div>
                <div>
                  <div className={styles.name}>{t.author}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

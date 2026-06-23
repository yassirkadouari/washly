"use client";
import { useEffect, useRef } from "react";
import styles from "./HowItWorks.module.css";

const steps = [
  { num: "01", icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{marginRight: 8, verticalAlign: "middle"}}><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>, title: "Commandez via l'application", desc: "Ouvrez l'application WASHLY, sélectionnez vos vêtements, choisissez le type de soin et planifiez la collecte." },
  { num: "02", icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{marginRight: 8, verticalAlign: "middle"}}><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>, title: "Collecte à domicile", desc: "Un coursier WASHLY vient collecter votre linge à l'adresse et au créneau horaire choisi. Emballage sécurisé fourni." },
  { num: "03", icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{marginRight: 8, verticalAlign: "middle"}}><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/><path d="M12 8V4H8"/></svg>, title: "Traitement intelligent", desc: "Notre IA analyse chaque pièce par vision par ordinateur : tissu, taches, couleur. Lavage optimisé avec produits bio et eau recyclée." },
  { num: "04", icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="24" height="24" style={{marginRight: 8, verticalAlign: "middle"}}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, title: "Livraison impeccable", desc: "Votre linge est emballé dans un packaging recyclable et livré à votre porte. Notification en temps réel." },
];

export default function HowItWorks() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" style={{ padding: "100px 0", background: "rgba(13,148,136,0.03)" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Comment ça marche</span>
          <h2 className="section-title">Simple. Rapide. <span className="gradient-text">Intelligent.</span></h2>
          <p className="section-subtitle">En 4 étapes, votre linge est traité avec excellence et livré chez vous.</p>
        </div>
        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div className={`${styles.step} reveal`} key={i}>
              <div className={styles.number}>{s.num}</div>
              <div className={styles.content}>
                <h3>{s.icon} {s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

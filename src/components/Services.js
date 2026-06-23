"use client";
import { useEffect, useRef } from "react";
import styles from "./Services.module.css";

const services = [
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="32" height="32"><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>, title: "Collecte & Livraison", desc: "Service de collecte et livraison à domicile dans tout Casablanca. Planifiez en un clic depuis notre application." },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="32" height="32"><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/><path d="M12 8V4H8"/></svg>, title: "IA & Vision par Ordinateur", desc: "Notre système d'intelligence artificielle diagnostique chaque vêtement et optimise automatiquement le processus de lavage." },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="32" height="32"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>, title: "Recyclage d'Eau", desc: "Unité industrielle en circuit fermé qui recycle jusqu'à 80% de l'eau utilisée. Technologie brevetée éco-responsable." },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="32" height="32"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>, title: "Produits 100% Bio", desc: "Détergents et adoucissants biologiques exclusifs, respectueux de votre santé et de l'environnement." },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="32" height="32"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>, title: "Application Intuitive", desc: "Commandez, suivez en temps réel et gérez vos préférences via notre application web/mobile ultra-moderne." },
  { icon: <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" width="32" height="32"><path d="M12 22l4-4-4-10-4 10z"/><path d="M8 8l4-4 4 4"/></svg>, title: "Lavage à Sec Premium", desc: "Technologies de nettoyage à sec avancées et aquanettoyage pour vos pièces les plus délicates." },
];

export default function Services() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" style={{ padding: "100px 0" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Nos Services</span>
          <h2 className="section-title">Une expérience premium<br /><span className="gradient-text">entièrement digitalisée</span></h2>
          <p className="section-subtitle">De la collecte au lavage intelligent jusqu&apos;à la livraison soignée, WASHLY redéfinit le pressing moderne.</p>
        </div>
        <div className={styles.grid}>
          {services.map((s, i) => (
            <div className={`${styles.card} reveal`} key={i}>
              <div className={styles.icon}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef } from "react";
import styles from "./Pricing.module.css";

const plans = [
  {
    name: "Classique", desc: "Lavage + Repassage + Emballage", price: "15", unit: "DH/pièce", featured: false,
    features: ["Lavage professionnel", "Repassage soigné", "Emballage recyclable", "Produits bio", "Suivi en temps réel"],
  },
  {
    name: "Premium", desc: "Pièces délicates, costumes, robes", price: "25", unit: "DH/pièce", featured: true,
    features: ["Tout du Classique", "Nettoyage à sec avancé", "Diagnostic IA par pièce", "Traitement anti-taches", "Livraison prioritaire"],
  },
  {
    name: "Au Kilo", desc: "Linge quotidien, draps, serviettes", price: "70", unit: "DH/kg", featured: false,
    features: ["~3 pièces par kg", "Lavage & repassage", "Produits bio", "Emballage inclus", "Idéal pour familles"],
  },
];

export default function Pricing() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" style={{ padding: "100px 0" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Tarifs</span>
          <h2 className="section-title">Des prix <span className="gradient-text">transparents</span></h2>
          <p className="section-subtitle">Un positionnement premium mais raisonnable, justifié par notre service digitalisé et le confort à domicile.</p>
        </div>
        <div className={styles.grid}>
          {plans.map((p, i) => (
            <div className={`${styles.card} ${p.featured ? styles.featured : ""} reveal`} key={i}>
              <h3>{p.name}</h3>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.price}>{p.price} <span>{p.unit}</span></div>
              <ul className={styles.features}>
                {p.features.map((f, j) => (
                  <li key={j}><span className={styles.check}>✓</span> {f}</li>
                ))}
              </ul>
              <a href="#simulator" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Choisir</a>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#64748b", marginTop: 24, fontSize: "0.85rem" }}>
          🚚 Livraison : 30 DH (payée séparément) · Marge nette cible : 15–20%
        </p>
      </div>
    </section>
  );
}

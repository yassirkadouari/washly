"use client";
import { useEffect, useRef } from "react";
import styles from "./MarketBMC.module.css";

const cards = [
  { icon: "", title: "Segments Clients", items: ["Jeunes actifs urbains (25–40 ans)", "Familles soucieuses de la santé", "Entreprises (uniformes, linge pro)", "Hôtels, restaurants, cliniques"] },
  { icon: "", title: "Proposition de Valeur", items: ["Confort premium : collecte & livraison", "Écologie innovante : -80% eau", "Digitalisation complète (app/web)", "Qualité professionnelle & produits bio"] },
  { icon: "", title: "Canaux", items: ["Application web/mobile (principal)", "Site web officiel & SEO", "Réseaux sociaux (IG, FB, TikTok)", "Partenariats B2B & kiosques"] },
  { icon: "", title: "Relations Clients", items: ["Personnalisation (urgent, premium, bio)", "Abonnements mensuels & packs", "Chat en ligne & WhatsApp", "Programme de fidélité (points)"] },
  { icon: "", title: "Sources de Revenus", items: ["Lavage classique : 15 DH/pièce", "Premium : 20–25 DH/pièce", "Formule au kilo : 70 DH/kg", "Contrats B2B récurrents"] },
  { icon: "", title: "Ressources Clés", items: ["Unité de recyclage d'eau", "Système IA & vision par ordinateur", "Application web/mobile", "Flotte de livraison & équipe"] },
  { icon: "", title: "Activités Clés", items: ["Lavage, repassage, nettoyage à sec", "Collecte & livraison à domicile", "R&D CleanTech & IA", "Marketing digital & acquisition"] },
  { icon: "", title: "Partenaires Clés", items: ["Fournisseurs produits bio", "Services de livraison", "Hôtels, entreprises, cliniques", "Incubateurs & investisseurs"] },
  { icon: "", title: "Structure des Coûts", items: ["Pressing traditionnel : ~12 DH/pièce", "Emballage : 5–10 DH/pièce", "Fixes : loyer, salaires, énergie", "Marketing digital & tech"] },
];

export default function MarketBMC() {
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="market" style={{ padding: "100px 0" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Analyse du Marché</span>
          <h2 className="section-title">Business Model <span className="gradient-text">Canvas</span></h2>
          <p className="section-subtitle">Un modèle économique solide pour révolutionner le pressing traditionnel au Maroc.</p>
        </div>
        <div className={styles.grid}>
          {cards.map((c, i) => (
            <div className={`${styles.card} reveal`} key={i}>
              <h4>{c.icon} {c.title}</h4>
              <ul>
                {c.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

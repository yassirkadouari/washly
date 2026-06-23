"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./Simulator.module.css";

export default function Simulator() {
  const [service, setService] = useState("classic");
  const [qty, setQty] = useState(5);
  const [delivery, setDelivery] = useState("yes");
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    ref.current?.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const prices = { classic: 15, premium: 25, kilo: 70 };
  const labels = { classic: "Classique", premium: "Premium", kilo: "Au Kilo" };
  const units = { classic: "pièces", premium: "pièces", kilo: "kg" };
  const subtotal = qty * prices[service];
  const deliveryCost = delivery === "yes" ? 30 : 0;
  const total = subtotal + deliveryCost;
  const waterSaved = service === "kilo" ? qty * 24 : qty * 8;

  return (
    <section id="simulator" style={{ padding: "100px 0", background: "rgba(13,148,136,0.03)" }} ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Simulateur</span>
          <h2 className="section-title">Estimez votre <span className="gradient-text">commande</span></h2>
          <p className="section-subtitle">Calculez le coût de votre commande WASHLY en temps réel.</p>
        </div>
        <div className={styles.wrapper + " reveal"}>
          <div className={styles.form}>
            <div className={styles.group}>
              <label>Nom complet</label>
              <input type="text" placeholder="Votre nom..." />
            </div>
            <div className={styles.group}>
              <label>Téléphone</label>
              <input type="tel" placeholder="+212 6XX XXX XXX" />
            </div>
            <div className={styles.group}>
              <label>Adresse (Casablanca)</label>
              <input type="text" placeholder="Quartier, rue..." />
            </div>
            <div className={styles.group}>
              <label>Type de service</label>
              <select value={service} onChange={(e) => setService(e.target.value)}>
                <option value="classic">Classique — 15 DH/pièce</option>
                <option value="premium">Premium — 25 DH/pièce</option>
                <option value="kilo">Au Kilo — 70 DH/kg</option>
              </select>
            </div>
            <div className={styles.group}>
              <label>{service === "kilo" ? "Poids (kg)" : "Nombre de pièces"}</label>
              <div className={styles.counter}>
                <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}>+</button>
              </div>
            </div>
            <div className={styles.group}>
              <label>Livraison</label>
              <select value={delivery} onChange={(e) => setDelivery(e.target.value)}>
                <option value="yes">Oui — +30 DH</option>
                <option value="no">Non — Dépôt au point de collecte</option>
              </select>
            </div>
          </div>
          <div className={styles.result}>
            <h3 style={{ fontSize: "1.3rem", marginBottom: 24 }}>Récapitulatif</h3>
            <div className={styles.row}><span className={styles.label}>Service</span><span className={styles.value}>{labels[service]}</span></div>
            <div className={styles.row}><span className={styles.label}>Quantité</span><span className={styles.value}>{qty} {units[service]}</span></div>
            <div className={styles.row}><span className={styles.label}>Sous-total</span><span className={styles.value}>{subtotal} DH</span></div>
            <div className={styles.row}><span className={styles.label}>Livraison</span><span className={styles.value}>{deliveryCost} DH</span></div>
            <div className={styles.row}><span className={styles.label}>Eau économisée</span><span className={styles.value} style={{ color: "var(--teal-400)" }}>~{waterSaved} L</span></div>
            <div className={styles.total}>
              <span className={styles.totalLabel}>Total à payer</span>
              <span className={styles.totalValue}>{total} DH</span>
            </div>
            <p style={{ textAlign: "center", color: "#64748b", fontSize: "0.8rem", marginTop: 16 }}>
              Paiement en ligne ou à la livraison
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

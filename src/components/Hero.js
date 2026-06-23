"use client";
import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const statsRef = useRef(null);

  useEffect(() => {
    const animate = (el, target, suffix) => {
      let current = 0;
      const step = Math.ceil(target / 60);
      const id = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(id); }
        el.textContent = current + suffix;
      }, 25);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const el = statsRef.current;
          if (!el) return;
          animate(el.querySelector("[data-counter='water']"), 80, "%");
          animate(el.querySelector("[data-counter='delivery']"), 24, "h");
          animate(el.querySelector("[data-counter='bio']"), 100, "%");
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.bg}></div>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <div className={styles.badge}><span className={styles.pulse}></span> Nouveau à Casablanca</div>
          <h1>Votre linge impeccable,<br /><span className="gradient-text">votre planète préservée.</span></h1>
          <p>WASHLY est le premier pressing nouvelle génération au Maroc. CleanTech, IA, recyclage d&apos;eau en circuit fermé et livraison à domicile — le tout en quelques clics.</p>
          <div className={styles.buttons}>
            <a href="/dashboard" className="btn-primary">Commander maintenant</a>
            <a href="#how-it-works" className="btn-secondary">Découvrir</a>
          </div>
          <div className={styles.stats} ref={statsRef}>
            <div className={styles.stat}>
              <h3 data-counter="water">0%</h3>
              <p>Eau économisée</p>
            </div>
            <div className={styles.stat}>
              <h3 data-counter="delivery">0h</h3>
              <p>Livraison express</p>
            </div>
            <div className={styles.stat}>
              <h3 data-counter="bio">0%</h3>
              <p>Produits bio</p>
            </div>
          </div>
        </div>
        <div className={styles.image}>
          <img src="/app-mockup.png" alt="WASHLY App" />
        </div>
      </div>
    </section>
  );
}

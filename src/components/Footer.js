"use client";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <img src="/logo.png" alt="WASHLY" />
              <span>WASHLY</span>
            </a>
            <p>Le premier pressing nouvelle génération au Maroc. CleanTech, éco-responsable et 100% digitalisé.</p>
          </div>
          <div className={styles.col}>
            <h4>Services</h4>
            <a href="#services">Lavage classique</a>
            <a href="#services">Pressing premium</a>
            <a href="#services">Lavage au kilo</a>
            <a href="#services">B2B & entreprises</a>
          </div>
          <div className={styles.col}>
            <h4>Entreprise</h4>
            <a href="#market">Notre marché</a>
            <a href="#eco-impact">Éco-impact</a>
            <a href="#testimonials">Témoignages</a>
            <a href="#">Carrières</a>
          </div>
          <div className={styles.col}>
            <h4>Contact</h4>
            <a href="#">📍 Casablanca, Maroc</a>
            <a href="#">📞 +212 5XX-XXXXXX</a>
            <a href="#">📧 contact@washly.ma</a>
            <a href="#">💬 WhatsApp</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 WASHLY — Pressing Nouvelle Génération. Tous droits réservés. 🇲🇦</p>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#how-it-works", label: "Comment ça marche" },
    { href: "#pricing", label: "Tarifs" },
    { href: "#market", label: "Marché" },
    { href: "#simulator", label: "Simulateur" },
    { href: "/login", label: "Se connecter", className: styles.loginLink },
  ];

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#" className={styles.logo}>
          <img src="/logo.png" alt="WASHLY" />
          <span>WASHLY</span>
        </a>
        <ul className={`${styles.links} ${mobileOpen ? styles.open : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className={l.className} onClick={() => setMobileOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="/dashboard" className={styles.cta}>Mon Espace</a>
        <button className={styles.toggle} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
    </nav>
  );
}

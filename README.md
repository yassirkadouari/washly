# WASHLY — Pressing Nouvelle Génération au Maroc

## Présentation du Projet
WASHLY est un concept de pressing de nouvelle génération visant à moderniser le secteur traditionnel de la blanchisserie au Maroc grâce à l'alliance de la **CleanTech** et des **technologies avancées**. 

Ce projet a été développé sous la forme d'une application web ultra-moderne (Single Page Application) dans le cadre d'une compétition d'économie et de finance, dans le but de présenter le Business Plan complet de manière interactive, élégante et percutante.

### Objectifs Principaux :
1. **Éco-responsabilité** : Unité industrielle de recyclage d'eau en circuit fermé (-80% de consommation) et produits 100% bio pour répondre au stress hydrique national.
2. **Excellence Technique** : Intégration de l'Intelligence Artificielle (vision par ordinateur) pour optimiser le diagnostic et le processus de lavage (nettoyage à sec premium).
3. **Confort Urbain (End-to-End)** : Processus entièrement digitalisé, de la collecte à la livraison à domicile via une plateforme intuitive.

---

## Architecture Technique (Next.js)

Le projet a été initialisé avec les technologies web les plus modernes pour garantir d'excellentes performances, un référencement optimisé (SEO), et une expérience utilisateur (UX) fluide.

- **Framework** : Next.js 14+ (App Router)
- **Langages** : JavaScript (ES6+), HTML5 sémantique
- **Style** : Vanilla CSS Modules avec CSS personnalisé et variables globales (Glassmorphism, dégradés, animations fluides).
- **Déploiement cible** : Vercel / Netlify / Node.js Server

### Structure des Fichiers

L'application est structurée autour du nouveau paradigme `src/app` de Next.js pour un routage et une gestion de layout simplifiés.

```text
wash/
├── public/                # Ressources statiques (images, logo, PDF)
│   ├── app-mockup.png     # Maquette du téléphone
│   ├── hero.png           # Image de fond du hero
│   └── logo.png           # Logo WASHLY
├── src/
│   ├── app/
│   │   ├── layout.js      # Layout global (structure HTML principale, métadonnées SEO)
│   │   ├── page.js        # Page d'accueil assemblant tous les composants
│   │   └── globals.css    # Styles globaux (Variables CSS, Typographie, utilitaires)
│   └── components/        # Composants UI modulaires
│       ├── Navbar.js / Navbar.module.css
│       ├── Hero.js / Hero.module.css
│       ├── Services.js / Services.module.css
│       ├── HowItWorks.js / HowItWorks.module.css
│       ├── Pricing.js / Pricing.module.css
│       ├── EcoImpact.js / EcoImpact.module.css
│       ├── MarketBMC.js / MarketBMC.module.css
│       ├── Simulator.js / Simulator.module.css
│       ├── Testimonials.js / Testimonials.module.css
│       ├── CTA.js / CTA.module.css
│       └── Footer.js / Footer.module.css
├── package.json           # Dépendances Node.js (React, Next)
└── next.config.mjs        # Configuration Next.js
```

---

## Détail des Composants de l'Application

Chaque section du Business Plan (PDF) a été méticuleusement traduite en un composant interactif.

1. **Navbar** : Menu de navigation sticky avec effet "glassmorphism" au scroll et un menu hamburger pour mobile.
2. **Hero** : La première impression. Un design cinématographique avec l'image de la laverie, la maquette de l'application générée par IA, et des compteurs animés représentant la valeur clé (Eau économisée, Livraison, Produits Bio).
3. **Services** : Présentation sous forme de grille de cartes avec icônes. Met en avant la livraison, l'IA, le recyclage d'eau, etc.
4. **HowItWorks (Comment ça marche)** : Une timeline verticale expliquant le processus en 4 étapes simples.
5. **Pricing (Tarifs)** : Les trois offres de prix (Classique, Premium, Au Kilo) avec mise en évidence de l'offre "Premium".
6. **EcoImpact** : Section visuelle montrant l'impact environnemental avec des compteurs de statistiques dynamiques (Intersection Observer).
7. **MarketBMC (Business Model Canvas)** : L'analyse complète du marché divisée en 9 cartes détaillées, parfait pour le jury de la compétition.
8. **Simulator** : **Le clou du spectacle !** Un simulateur de commande en temps réel développé en React (`useState`) qui calcule le coût total, les frais de livraison, et l'eau économisée en fonction de la quantité et du type de lavage choisis.
9. **Testimonials** : Preuve sociale avec de faux avis clients ciblant précisément les segments du BMC (jeune active, hôtel, famille).
10. **CTA & Footer** : Call to Action final pour inciter à la commande et pied de page classique.

---

## Étape Actuelle & Exécution

### Ce qui a été accompli :
1. Analyse complète du Business Plan (fichier `2026.pdf`).
2. Génération des assets visuels premium via intelligence artificielle (Logo dynamique, Background Hero cinématographique, Mockup Mobile UI).
3. Création et test d'un premier prototype en HTML/CSS Vanilla.
4. **Migration vers Next.js** (App Router) suite à votre demande pour un socle technique beaucoup plus robuste et "Enterprise-ready".
5. Refactorisation complète du code en composants React modulaires (CSS Modules).
6. Intégration d'animations fluides au défilement (Scroll Reveal), compteurs interactifs, et simulateur de devis dynamique.
7. Rédaction de ce document `README.md`.

### Comment lancer le projet en local ?

Assurez-vous d'avoir [Node.js](https://nodejs.org/) installé sur votre machine.

1. Ouvrez un terminal dans le dossier du projet (`/home/ramsis/Desktop/wash`).
2. Installez les dépendances si ce n'est pas déjà fait :
   ```bash
   npm install
   ```
3. Lancez le serveur de développement :
   ```bash
   npm run dev
   ```
4. Ouvrez votre navigateur sur `http://localhost:3000`.

L'application est maintenant **100% fonctionnelle, moderne, esthétique, et parfaitement adaptée pour impressionner le jury** lors de votre compétition de finance et d'économie. Elle met l'accent sur les aspects cruciaux du BMC et de l'impact écologique tout en gardant une interface "Tech & Premium".

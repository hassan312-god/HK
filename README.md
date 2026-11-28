# Portfolio Développeur Web & Apprenti IT

Portfolio moderne et professionnel, qui met en valeur les compétences en développement web et la formation en cours en pentesting.

**Site en ligne :** [hk-lovat.vercel.app](https://hk-lovat.vercel.app)

## Objectif

Ce portfolio présente un développeur technique qui évolue vers la sécurité, capable de construire et de protéger. L'interface cherche à inspirer confiance, professionnalisme et expertise technique.

## Fonctionnalités

- **Header / Navigation** : barre sticky avec effet blur, menu hamburger responsive
- **Hero** : particules animées, formes géométriques, CTA principaux
- **Pages multiples** : Accueil, À propos, Contact, Projets, Services, Compétences
- **Chatbot interactif** : assistant virtuel avec animations et réponses contextuelles
- **Formulaire de contact** : route API avec Nodemailer, validation et notifications
- **Palette « Liquid Lava »** : configuration Tailwind personnalisée

## Technologies

- **Framework** : Next.js 15 (App Router, Turbopack)
- **Langage** : TypeScript
- **Styles** : Tailwind CSS v4 et configuration personnalisée
- **Composants** : React 19
- **Icônes** : Lucide React
- **Animations** : Framer Motion
- **E-mails** : Nodemailer avec Outlook
- **SEO** : API metadata de Next.js

### Palette de couleurs

| Nom | Code | Usage |
|---|---|---|
| Dark Void | `#16151A` | Arrière-plan principal |
| Liquid Lava | `#F67011` | Accent principal, CTA |
| Slate Grey | `#262626` | Cartes, sections secondaires |
| Glount Lova | `#873800` | États hover, bordures actives |
| Dusty Grey | `#878787` | Texte secondaire, icônes |
| Marigold | `#FFE4D0` | Texte sur fond sombre, mises en avant |

## Installation

### Prérequis

- Node.js 18 ou supérieur
- npm (ou yarn)

### Étapes

```bash
# Cloner le dépôt
git clone https://github.com/hassan312-god/HK.git
cd HK

# Installer les dépendances
npm install

# Configuration e-mail (optionnelle)
cp .env.local.example .env.local
# Renseigner les variables dans .env.local
# (voir EMAIL_SETUP.md)

# Lancer le serveur de développement
npm run dev
```

Le site est alors accessible sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

```bash
npm run dev      # Serveur de développement avec Turbopack
npm run build    # Build de production
npm run start    # Serveur de production
npm run lint     # Vérification du code
```

## Structure du projet

```
src/
├── app/
│   ├── layout.tsx          # Layout principal avec SEO
│   ├── page.tsx            # Page d'accueil
│   ├── globals.css         # Styles globaux et variables CSS
│   ├── about/              # Page À propos
│   ├── contact/            # Page Contact
│   ├── projects/           # Page Projets
│   ├── services/           # Page Services
│   ├── skills/             # Page Compétences
│   └── api/
│       └── contact/        # Route API pour l'envoi d'e-mails
├── components/
│   ├── ui/                 # Composants réutilisables
│   │   ├── Button.tsx      # Bouton avec variantes
│   │   ├── Card.tsx        # Carte avec effets hover
│   │   ├── Icon.tsx        # Icônes Lucide React
│   │   └── ChatBot.tsx     # Chatbot interactif
│   ├── sections/           # Sections du portfolio
│   │   ├── Hero.tsx        # Section Hero avec particules
│   │   ├── HomeHero.tsx    # Hero de la page d'accueil
│   │   ├── PageHero.tsx    # Hero des pages internes
│   │   ├── About.t
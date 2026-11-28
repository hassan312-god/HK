# Portfolio Développeur Web & Apprenti IT

Portfolio moderne et professionnel, qui met en valeur les compétences en développement web et la formation en cours en pentesting.

**Site en ligne :** [hk-lovat.vercel.app](https://hk-lovat.vercel.app)

## Objectif

Ce portfolio présente un développeur technique qui évolue vers la sécurité, capable de construire et de protéger. L'interface cherche à inspirer confiance, professionnalisme et expertise technique.

## Fonctionnalités

- **Accueil en grille bento** : globe, nuage de technologies, terminal animé, projets défilants
- **Thèmes clair et sombre** : sélecteur dans l'en-tête
- **Pages** : Accueil, À propos, Compétences, Projets, Services, Contact
- **Chatbot** : réponses par mots-clés
- **Formulaire de contact** : ouvre la messagerie du visiteur (`mailto:`)

## Technologies

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 3, composants Magic UI et shadcn/ui
- Framer Motion, cobe, next-themes
- Design adapté du modèle [cook](https://github.com/engageintellect/cook)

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

- Node.js 20.9 ou supérieur
- npm (ou yarn)

### Étapes

```bash
# Cloner le dépôt
git clone https://github.com/hassan312-god/HK.git
cd HK

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le site est alors accessible sur [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run start    # Serveur de production
npm run lint     # Vérification du code
```

## Structure du projet

```
app/          # pages (App Router)
components/   # grille bento, en-tête, chatbot, effets (magicui/, ui/)
lib/          # contenu du site (constants.ts) et utilitaires
public/       # images
```

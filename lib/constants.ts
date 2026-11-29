/**
 * Constantes du portfolio - Configuration centralisée
 * Palette Liquid Lava : Dark Void, Liquid Lava, Slate Grey, Glount Lova, Dusty Grey, Marigold
 */

// Navigation principale
export const NAVIGATION = [
  { name: 'Accueil', href: '/', icon: 'Home' },
  { name: 'À Propos', href: '/about', icon: 'User' },
  { name: 'Compétences', href: '/skills', icon: 'Code' },
  { name: 'Projets', href: '/projects', icon: 'FolderOpen' },
  { name: 'Services', href: '/services', icon: 'Briefcase' },
  { name: 'Contact', href: '/contact', icon: 'Mail' },
] as const

// Informations personnelles
export const PERSONAL_INFO = {
  name: 'Hassan Bacri KEITA',
  initials: 'HK',
  title: 'Développeur Web & Apprenti IT',
  email: 'hassan302025@outlook.fr',
  location: 'Dakar, Médina',
  bio: 'Développeur web passionné, je me spécialise dans la création de plateformes dynamiques et intuitives, tout en me formant activement en IT (systèmes, réseaux, infrastructure, sécurité). Ma vision : allier développement web moderne et compétences techniques en administration informatique pour concevoir des solutions complètes, performantes et sécurisées.',
} as const

// Compétences techniques - Développement Web (Avancé)
export const WEB_SKILLS = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5', icon: 'Code' },
      { name: 'CSS3', icon: 'Css3' },
      { name: 'JavaScript', icon: 'Javascript' },
      { name: 'TypeScript', icon: 'Typescript' },
    ]
  },
  {
    category: 'Backend & BDD',
    skills: [
      { name: 'Supabase', icon: 'Database' },
      { name: 'Firebase', icon: 'Database' },
      { name: 'API REST', icon: 'Api' },
      { name: 'Gestion de données', icon: 'Database' },
    ]
  },
  {
    category: 'Projets Dynamiques',
    skills: [
      { name: 'Dashboards Admin', icon: 'BarChart3' },
      { name: 'Interfaces Interactives', icon: 'Smartphone' },
      { name: 'Sites Multi-niveaux', icon: 'Layers' },
      { name: 'Responsive Design', icon: 'Smartphone' },
    ]
  },
  {
    category: 'UI/UX Design',
    skills: [
      { name: 'Interfaces Modernes', icon: 'Palette' },
      { name: 'Responsive Design', icon: 'Smartphone' },
      { name: 'Icônes Personnalisées', icon: 'Image' },
      { name: 'Tailwind CSS', icon: 'Tailwind' },
    ]
  }
] as const

// Compétences techniques - IT (En Formation)
export const IT_SKILLS = [
  {
    category: 'Systèmes',
    skills: [
      { name: 'Linux', icon: 'Terminal' },
      { name: 'Administration Système', icon: 'Settings' },
      { name: 'Gestion des Services', icon: 'Server' },
    ]
  },
  {
    category: 'Réseaux',
    skills: [
      { name: 'Bases Réseaux', icon: 'Network' },
      { name: 'Configuration Réseau', icon: 'Wifi' },
      { name: 'Troubleshooting', icon: 'Search' },
    ]
  },
  {
    category: 'Sécurité & Cloud',
    skills: [
      { name: 'Sécurité Informatique', icon: 'Shield' },
      { name: 'Cloud Computing', icon: 'Cloud' },
      { name: 'Infrastructure', icon: 'Server' },
    ]
  },
  {
    category: 'Systèmes Vocaux & IA',
    skills: [
      { name: 'Assistants Vocaux', icon: 'Mic' },
      { name: 'Surveillance PC', icon: 'Monitor' },
      { name: 'Intelligence Artificielle', icon: 'Brain' },
    ]
  }
] as const

// Services Web
export const WEB_SERVICES = [
  {
    id: 'web-1',
    title: 'Développement Frontend',
    description: 'Création d\'interfaces utilisateur modernes et performantes avec HTML5, CSS3, JavaScript et TypeScript.',
    icon: 'Code',
    features: ['HTML5/CSS3', 'JavaScript/TypeScript', 'Responsive Design', 'UI/UX Moderne', 'Performance'],
    pricing: 'À partir de 250 000 CFA',
    pricingNote: 'Projet complet, délai 2-4 semaines'
  },
  {
    id: 'web-2',
    title: 'Applications Dynamiques',
    description: 'Développement d\'applications web complètes avec dashboards admin et interfaces interactives.',
    icon: 'BarChart3',
    features: ['Dashboards Admin', 'Interfaces Interactives', 'Supabase/Firebase', 'API REST', 'Gestion de données'],
    pricing: 'À partir de 500 000 CFA',
    pricingNote: 'Projet complet, délai 4-8 semaines'
  },
  {
    id: 'web-3',
    title: 'Sites Multi-niveaux',
    description: 'Création de sites web complexes avec plusieurs niveaux d\'accès et fonctionnalités avancées.',
    icon: 'Layers',
    features: ['Architecture Multi-niveaux', 'Gestion des rôles', 'Sécurité', 'Performance', 'Maintenance'],
    pricing: 'À partir de 400 000 CFA',
    pricingNote: 'Projet complet, délai 3-6 semaines'
  }
] as const

// Services IT
export const IT_SERVICES = [
  {
    id: 'it-1',
    title: 'Administration Système',
    description: 'Gestion et maintenance de systèmes Linux, configuration des services et optimisation des performances.',
    icon: 'Server',
    category: 'Systèmes',
    methodology: [
      'Audit de l\'infrastructure existante',
      'Installation et configuration Linux',
      'Gestion des services système',
      'Optimisation des performances',
      'Documentation technique'
    ],
    deliverables: ['Rapport d\'audit', 'Configuration système', 'Plan de maintenance', 'Formation utilisateur'],
    pricing: 'À partir de 300 000 CFA',
    pricingNote: 'Audit complet, délai 1-2 semaines'
  },
  {
    id: 'it-2',
    title: 'Configuration Réseau',
    description: 'Mise en place et configuration de réseaux, troubleshooting et optimisation de la connectivité.',
    icon: 'Network',
    category: 'Infrastructure',
    methodology: [
      'Analyse des besoins réseau',
      'Conception de l\'architecture',
      'Configuration des équipements',
      'Tests de connectivité',
      'Formation et support'
    ],
    deliverables: ['Schéma réseau', 'Configuration équipements', 'Tests de performance', 'Documentation'],
    pricing: 'À partir de 350 000 CFA',
    pricingNote: 'Configuration complète, délai 2-3 semaines'
  },
  {
    id: 'it-3',
    title: 'Sécurité Informatique',
    description: 'Mise en place de mesures de sécurité, audit de vulnérabilités et formation à la cybersécurité.',
    icon: 'Shield',
    category: 'Sécurité',
    methodology: [
      'Audit de sécurité',
      'Configuration firewall',
      'Mise en place VPN',
      'Formation utilisateurs',
      'Monitoring continu'
    ],
    deliverables: ['Rapport de sécurité', 'Configuration sécurisée', 'Plan de formation', 'Monitoring'],
    pricing: 'À partir de 400 000 CFA',
    pricingNote: 'Audit complet, délai 2-4 semaines'
  }
] as const

// Projets publics sur GitHub (descriptions tirées des README)
export const WEB_PROJECTS = [
  {
    id: 'web-1',
    title: "CV Craft Pro",
    description: "Créateur de CV en ligne : un parcours guidé, puis un éditeur libre avec export PDF et PNG.",
    technologies: ["React","Vite","Supabase","Tailwind CSS"],
    url: 'https://github.com/hassan312-god/cv-craft-pro',
  },
  {
    id: 'web-2',
    title: "G.A Launcher",
    description: "Launcher de jeux Steam, en site web et en application de bureau.",
    technologies: ["Vue 3","Electron","Tailwind CSS","GSAP"],
    url: 'https://github.com/hassan312-god/steam-launch',
  },
  {
    id: 'web-3',
    title: "MCP Skill Generator",
    description: "Transforme la configuration d'un serveur MCP en un fichier SKILL.md.",
    technologies: ["React","Vite","Tailwind CSS","Clerk"],
    url: 'https://github.com/hassan312-god/sturdy-tribble',
  },
  {
    id: 'web-4',
    title: "Planify",
    description: "Application web de gestion de rendez-vous avec vue calendrier.",
    technologies: ["Next.js","TypeScript","Tailwind CSS"],
    url: 'https://github.com/hassan312-god/planify',
  }
] as const

// Applications de bureau, IA et outils
export const IT_PROJECTS = [
  {
    id: 'it-1',
    title: "Halo Studio (bêta)",
    description: "Application Windows de lumière ambiante et de pointeurs lumineux.",
    technologies: ["C#",".NET Framework","Windows"],
    url: 'https://github.com/hassan312-god/halo-studio',
  },
  {
    id: 'it-2',
    title: "Simlink (prototype)",
    description: "Relie des jeux de simulation à des assistants IA. Premier adaptateur : Minecraft Java.",
    technologies: ["Python","MCP","RCON"],
    url: 'https://github.com/hassan312-god/simlink',
  },
  {
    id: 'it-3',
    title: "Sentinel Voice",
    description: "Assistant vocal pour PC, conçu pour fonctionner principalement hors ligne.",
    technologies: ["Python","JavaScript"],
    url: 'https://github.com/hassan312-god/Sentinel',
  }
] as const

// Réseaux sociaux
export const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/hassan312-god', icon: 'Github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/hassanbacri', icon: 'Linkedin' },
  { name: 'Email', url: 'mailto:hassan302025@outlook.fr', icon: 'Mail' },
] as const

// Configuration SEO
export const SEO_CONFIG = {
  title: 'Hassan Bacri KEITA - Développeur Web & Apprenti IT',
  description: 'Portfolio de Hassan Bacri KEITA, développeur web spécialisé en IT, combinant expertise technique et compétences en administration système pour créer des solutions robustes.',
  keywords: ['Hassan Bacri KEITA', 'développeur web', 'IT', 'administration système', 'React', 'Next.js', 'TypeScript', 'Linux', 'réseaux'],
  author: 'Hassan Bacri KEITA',
  url: 'https://hk-lovat.vercel.app',
} as const


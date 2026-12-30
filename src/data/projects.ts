
import kaijuLogo from '../assets/projects/logos/kaiju.webp'
import maisonAtlasLogo from '../assets/projects/logos/maison-atlas.svg'
import mdtLogo from '../assets/projects/logos/mdt.webp'
import mycodiiLogo from '../assets/projects/logos/mycodii.webp'
const GH = 'https://github.com/Aziz-Anakin'

// Captures d'un projet : toutes les images du dossier src/assets/projects/<nom>/ (webp de préférence),
// triées par nom. Il suffit de les déposer dans le dossier, sans toucher au code. Sans image, la fiche
// affiche un visuel provisoire.
// Seuls les quatre dossiers affichés sont embarqués dans le build.
const SHOTS = import.meta.glob<string>('../assets/projects/{kaiju,maison-atlas,mdt,mycodii}/*.webp', { eager: true, import: 'default' })
const shotsOf = (name: string) =>
  Object.entries(SHOTS)
    .filter(([path]) => path.includes(`/projects/${name}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url)

// Les quatre projets, présentés en études de cas. Chaque affirmation vient du code ou du README du dépôt :
// ne rien ajouter sans preuve. Dépôt privé : pas de `links.code`.
export type Project = {
  id: string
  title: string
  logo: string
  kind: string
  pitch: string
  /** Cadre du projet (études, personnel, mise en production…). */
  context: string
  role?: string
  features: string[]
  /** De l’interface à l’infrastructure. */
  architecture: { layer: string; detail: string }[]
  /** Points techniques : le problème posé, puis la réponse dans le code. */
  challenges: { problem: string; solution: string }[]
  quality?: string
  stack: string[]
  links: { code?: string; demo?: string }
  visual: { images: string[]; captions: string[] }
}

export const PROJECTS: Project[] = [
  {
    id: 'kaiju',
    logo: kaijuLogo,
    title: 'Kaiju',
    kind: 'Application temps réel',
    pitch: 'Gestion de crise en temps réel pour une ville fictive.',
    context: 'Projet réalisé dans le cadre de mes études à Epitech Paris.',
    role: 'Conçu et développé seul, de la conception au code.',
    features: [
      'Carte de la ville colorée selon le niveau de crise de chaque quartier',
      'Stocks, réservations avec calendrier et transferts entre quartiers',
      'Quatre rôles aux droits distincts et gestion des comptes',
      'Tous les écrans se mettent à jour quand quelqu’un agit',
    ],
    architecture: [
      { layer: 'Interface', detail: 'React, Vite, Tailwind CSS, shadcn/ui' },
      { layer: 'API', detail: 'NestJS REST, JWT, Socket.IO, Swagger' },
      { layer: 'Données', detail: 'Prisma, PostgreSQL' },
      { layer: 'Exécution', detail: 'Docker Compose' },
    ],
    challenges: [
      { problem: 'Deux retraits manuels simultanés ne doivent pas faire passer un stock sous son seuil de sécurité.', solution: 'La condition de seuil est placée dans la même requête que l’écriture (mise à jour conditionnelle avec Prisma).' },
      { problem: 'Un transfert entre quartiers non voisins passe par un quartier de transit.', solution: 'Il faut l’accord du donneur et du quartier traversé ; la livraison écrit les deux stocks et le statut dans une seule transaction.' },
      { problem: 'Les règles changent avec la crise (seuil de 30 %, abaissable à 15 % au niveau 5).', solution: 'Elles sont appliquées par le serveur, avec un message d’erreur qui explique chaque refus.' },
    ],
    quality: 'Tests unitaires et de bout en bout avec Jest et Supertest (plus de 150 cas), API documentée.',
    stack: ['React', 'TypeScript', 'NestJS', 'Socket.IO', 'PostgreSQL', 'Prisma', 'Docker', 'Jest'],
    links: { code: `${GH}/Kaiju` },
    visual: {
      images: shotsOf('kaiju'),
      captions: ['Tableau de bord et carte de la ville', 'Carte au niveau de crise maximal', 'Stocks par quartier', 'Demande de transfert', 'Connexion', 'Fond de carte du territoire'],
    },
  },
  {
    id: 'maison-atlas',
    logo: maisonAtlasLogo,
    title: 'Maison Atlas',
    kind: 'Site vitrine et back-office',
    pitch: 'Location d’appartements meublés au Maroc, avec back-office.',
    context: 'Application en pré-production.',
    features: [
      'Liste filtrable, fiches avec galerie et carte, statuts de disponibilité',
      'Français, anglais, espagnol et darija (affichage de droite à gauche), prix en MAD',
      'Locataires et documents privés, calendrier, tâches, facturation PDF, rentabilité',
      'Assistants IA (OpenAI) pour les visiteurs et pour l’administration',
    ],
    architecture: [
      { layer: 'Interface', detail: 'Next.js, React, Tailwind CSS, shadcn/ui' },
      { layer: 'Serveur', detail: 'Next.js, validation Zod, OpenAI' },
      { layer: 'Données', detail: 'Supabase (Auth, Storage, Realtime), PostgreSQL' },
      { layer: 'Hébergement', detail: 'Railway' },
    ],
    challenges: [
      { problem: 'Les pièces d’identité des locataires ne doivent jamais être publiques.', solution: 'Stockage privé distinct des photos, et règles RLS sur les tables.' },
      { problem: 'Protéger l’accès à l’administration.', solution: 'Session expirée après 30 min d’inactivité et blocage temporaire après 5 échecs de connexion.' },
      { problem: 'Pouvoir essayer le site sans base configurée.', solution: 'Un mode démo sert des données d’exemple en mémoire quand Supabase est absent.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Zod', 'OpenAI', 'Railway'],
    links: {}, // dépôt privé : pas de lien Code. Ajouter `demo` quand l’adresse publique est confirmée.
    visual: {
      images: shotsOf('maison-atlas'),
      captions: ['Page d’accueil', 'Liste filtrable des appartements', 'Page de contact', 'Tableau de bord du back-office'],
    },
  },
  {
    id: 'mdt',
    logo: mdtLogo,
    title: 'MDT',
    kind: 'Application web',
    pitch: 'Terminal de police pour du jeu de rôle, avec données fictives.',
    context: 'Projet personnel.',
    role: 'Conçu et développé seul, de la conception au code.',
    features: [
      'Dossiers citoyens et véhicules, rapports, enquêtes, mandats et preuves',
      'Dispatch et présence des agents mis à jour en direct',
      'Rôles et permissions configurables, aucune inscription publique',
      'Alertes relayées vers Discord par une Edge Function',
    ],
    architecture: [
      { layer: 'Interface', detail: 'React, Vite, Tailwind CSS, shadcn/ui' },
      { layer: 'Services', detail: 'Supabase (Auth, API, Realtime, Edge Function)' },
      { layer: 'Données', detail: 'PostgreSQL, 15 migrations SQL, RLS' },
      { layer: 'Livraison', detail: 'GitHub Actions, Vercel' },
    ],
    challenges: [
      { problem: 'Une interface qui cache un bouton ne protège pas les données.', solution: 'Les droits sont appliqués par la base avec des règles RLS liées aux permissions du rôle.' },
      { problem: 'Vérifier que ces règles tiennent réellement.', solution: 'Des tests SQL (Vitest et PGlite) rejouent les accès autorisés et refusés à chaque push.' },
      { problem: 'Faire évoluer le schéma sans manipulation à la main.', solution: 'GitHub Actions applique les migrations sur l’environnement de pré-production ou de production.' },
    ],
    quality: 'Plus de 100 tests (Vitest), vérification des types, lint et build en intégration continue.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'PostgreSQL', 'Vitest', 'Docker', 'GitHub Actions', 'Vercel'],
    links: {},
    visual: { images: shotsOf('mdt'), captions: ['Tableau de bord', 'Interventions et unités disponibles', 'Connexion'] },
  },
  {
    id: 'mycodii',
    logo: mycodiiLogo,
    title: 'My Codii',
    kind: 'Application web installable (PWA)',
    pitch: 'Cours, paie et factures pour un professeur de code.',
    context: 'Code partagé à deux, données séparées.',
    features: [
      'Suivi des cours, des heures et de la rémunération',
      'Factures PDF avec conversion shekel vers euro',
      'Installable, avec un rappel par notification 30 minutes avant un cours',
      'Assistant IA (OpenAI) pour créer des cours et des factures',
    ],
    architecture: [
      { layer: 'Interface', detail: 'Next.js, React, Tailwind CSS, PWA' },
      { layer: 'Serveur', detail: 'Next.js, Zod, Web Push, OpenAI' },
      { layer: 'Données', detail: 'PostgreSQL, migrations SQL' },
      { layer: 'Hébergement', detail: 'Railway' },
    ],
    challenges: [
      { problem: 'Application réservée à une seule personne.', solution: 'Connexion GitHub OAuth limitée à un compte, cookie de session signé et limitation des tentatives.' },
      { problem: 'Partager la logique entre le serveur et l’interface.', solution: 'Un dossier commun regroupe la configuration métier, l’accès aux données et la validation Zod.' },
    ],
    quality: 'Plus de 80 tests unitaires (Vitest) sur la paie, le calendrier, les sessions et les exports.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Zod', 'OpenAI', 'Vitest', 'Railway'],
    links: {},
    visual: { images: shotsOf('mycodii'), captions: ['Écran de connexion'] },
  },
]

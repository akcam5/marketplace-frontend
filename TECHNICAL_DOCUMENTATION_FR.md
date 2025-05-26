# KADEEL Marketplace Frontend - Documentation Technique

## Vue d'ensemble du projet
KADEEL est une application marketplace moderne construite avec Vue.js qui sert de plateforme complète pour les services de placement professionnel et les fonctionnalités de marketplace générale en Guinée. L'application propose un service de placement professionnel, une authentification utilisateur, un chat en temps réel, et une gestion des annonces.

## Stack Technique & Architecture

### Framework Principal
- **Nuxt.js 3.12.4** - Meta-framework Vue.js offrant :
  - Rendu côté serveur (SSR)
  - Génération de site statique (SSG)
  - Routage basé sur les fichiers
  - Auto-imports
  - Support TypeScript intégré

### Technologies Frontend
- **Vue.js (Dernière version)** - Framework JavaScript progressif
- **TypeScript** - Développement JavaScript type-safe
- **Composition API** - Pattern de développement Vue.js moderne

### Styling & Interface Utilisateur
- **Tailwind CSS 6.12.1** - Framework CSS utility-first
- **Système de Design Personnalisé** avec couleurs de marque :
  - Primaire : `#71A1A4` (v2-teal)
  - Arrière-plan : `#F3F3F1` (v2-background)
  - Palette de couleurs personnalisée pour une cohérence de marque
- **Plus Jakarta Sans** - Intégration de police Google personnalisée
- **Design Responsive** - Approche mobile-first

### Bibliothèques de Composants UI
- **@headlessui/vue 1.7.22** - Composants UI non stylés et accessibles
- **@heroicons/vue 2.1.5** - Icônes SVG artisanales
- **@tabler/icons-vue 3.21.0** - Jeu d'icônes supplémentaire
- **lucide-vue-next 0.441.0** - Bibliothèque d'icônes moderne

### Gestion d'État
- **Pinia 2.2.1** - Gestion d'état officielle Vue.js
- **@pinia/nuxt 0.5.3** - Intégration Nuxt.js pour Pinia
- **Architecture de Store Modulaire** :
  - `auth.js` - Gestion d'état d'authentification
  - `listings.js` - Gestion des annonces marketplace
  - `chat.js` - Fonctionnalité de chat en temps réel

### Intégration Backend
- **Composable API Personnalisé** (`useApi.js`) - Communication API centralisée
- **Authentification JWT** - Système d'authentification basé sur les tokens
- **Intégration API RESTful** - Méthodes HTTP standard (GET, POST, PUT, DELETE)
- **Gestion Automatique des Tokens** - Intégration localStorage

### Authentification & Sécurité
- **Gestion des Tokens JWT** - Flux d'authentification sécurisé
- **Routes Protégées** - Guards d'authentification au niveau des routes
- **Sessions Persistantes** - Persistance des tokens localStorage
- **Flux de Réinitialisation de Mot de Passe** - Fonctionnalité complète oubli/réinitialisation
- **Gestion du Profil Utilisateur** - Capacités de mise à jour du profil

### Implémentation des Fonctionnalités Clés

#### 1. Service de Placement Professionnel (`pages/jobs.vue`)
- Informations complètes sur le placement professionnel
- Explication du processus en plusieurs étapes
- Segmentation du public cible
- Intégration de contact (email, WhatsApp)
- Intégration de formulaire externe (Tally.so)

#### 2. Système d'Authentification Utilisateur
- Fonctionnalité de connexion/inscription
- Workflow de réinitialisation de mot de passe
- Gestion de profil
- Persistance de session
- Gestion d'erreurs et validation

#### 3. Système de Chat en Temps Réel
- Gestion des conversations de chat
- Traitement des messages
- Avatars et profils utilisateur
- Interface de communication en temps réel

#### 4. Fonctionnalité Marketplace
- Création et gestion d'annonces
- Carrousel d'images pour les produits
- Capacités de recherche et filtrage
- Organisation basée sur les catégories
- Modales de contact vendeur

#### 5. Layouts Responsives
- **Layout V2** - Design moderne et épuré pour le placement professionnel
- **Layout Par Défaut** - Layout marketplace standard
- Composants optimisés mobile

### Structure du Projet
```
├── components/           # Composants Vue réutilisables
│   ├── v2/              # Composants système de design V2
│   ├── chat/            # Composants liés au chat
│   └── marketplace/     # Composants marketplace
├── pages/               # Routage basé sur les fichiers
│   ├── v2/              # Pages design V2
│   ├── listings/        # Annonces marketplace
│   └── auth/            # Pages d'authentification
├── layouts/             # Composants de layout
├── store/               # Gestion d'état Pinia
├── composables/         # Fonctions de composition réutilisables
├── plugins/             # Plugins Nuxt.js
├── assets/              # Assets statiques et styles
└── public/              # Fichiers statiques publics
```

### Fonctionnalités de Développement
- **Hot Module Replacement** - Expérience de développement rapide
- **Support TypeScript** - Sécurité des types et meilleure DX
- **Intégration ESLint** - Qualité et cohérence du code
- **Auto-imports** - Imports automatiques de composants et composables
- **Nuxt DevTools** - Outils de débogage et développement améliorés

### Build & Déploiement
- **Génération de Site Statique** - `nuxt generate` pour hébergement statique
- **Rendu Côté Serveur** - `nuxt build` pour déploiement SSR
- **Mode Aperçu** - `nuxt preview` pour test en production
- **Configuration d'Environnement** - Config runtime pour différents environnements

### Optimisations de Performance
- **Code Splitting** - Division automatique du code basée sur les routes
- **Tree Shaking** - Élimination du code non utilisé
- **Optimisation d'Images** - Livraison d'assets optimisée
- **Lazy Loading** - Chargement paresseux des composants et routes
- **Stratégies de Cache** - Cache intégré Nuxt.js

### Intégrations Externes
- **Firebase 10.12.5** - Intégration des services backend
- **Formulaires Tally.so** - Gestion de formulaires externes pour candidatures
- **Intégration WhatsApp** - Liens de communication directe
- **Intégration Email** - Fonctionnalités de contact et communication

### Compatibilité Navigateurs
- Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Navigateurs mobiles (iOS Safari, Chrome Mobile)
- Approche d'amélioration progressive

### Environnement de Développement
- **Node.js** - Environnement d'exécution
- **npm/yarn** - Gestion des packages
- **Git** - Contrôle de version
- **VS Code** - IDE recommandé avec extensions Vue.js

## Installation et Configuration

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn
- Git

### Installation
```bash
# Cloner le repository
git clone [repository-url]

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Build pour production
npm run build

# Générer site statique
npm run generate
```

### Variables d'Environnement
```env
API_BASE=http://localhost:3000
```

### Scripts Disponibles
- `npm run dev` - Serveur de développement
- `npm run build` - Build de production
- `npm run generate` - Génération statique
- `npm run preview` - Aperçu de production

Cette stack technique fournit une base robuste, évolutive et maintenable pour la plateforme marketplace KADEEL, garantissant une excellente expérience utilisateur, une productivité développeur et une extensibilité future. 
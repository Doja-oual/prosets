# 🛒 Digital Marketplace - Plateforme d'Actifs Numériques

[![CI/CD Pipeline](https://github.com/yourusername/marketplace/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/yourusername/marketplace/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Marketplace sécurisée pour la vente et l'achat d'actifs numériques (modèles 3D, code snippets, templates Notion) avec paiements Stripe et accès sécurisé via AWS S3.

## 📋 Table des Matières

- [Fonctionnalités](#-fonctionnalités)
- [Stack Technique](#-stack-technique)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Développement](#-développement)
- [Déploiement](#-déploiement)
- [Tests](#-tests)
- [Documentation API](#-documentation-api)

## ✨ Fonctionnalités

### Pour les Acheteurs
- 🔍 **Catalogue & Recherche** - Parcourir et filtrer les actifs par catégorie
- 👁️ **Prévisualisation** - Galeries d'images et vidéos de démo
- 💳 **Paiement Sécurisé** - Intégration Stripe avec gestion des erreurs
- 📥 **Téléchargement Sécurisé** - URLs présignées S3 (5 min de validité)
- 📊 **Dashboard** - Historique des achats et accès aux téléchargements

### Pour les Vendeurs
- 📤 **Upload d'Actifs** - Upload direct vers S3 (public/privé)
- 💰 **Gestion des Prix** - Définir et modifier les prix
- 📈 **Suivi des Revenus** - Dashboard avec statistiques de ventes
- ✏️ **Gestion d'Inventaire** - CRUD complet sur les actifs

### Pour les Administrateurs
- 🛡️ **Modération** - Activer/désactiver des actifs
- 👥 **Gestion Utilisateurs** - Contrôle des rôles et permissions

## 🚀 Stack Technique

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Shadcn/ui
- **Auth**: Auth0 (Email/Password + Social Login)
- **State Management**: Zustand
- **HTTP Client**: Axios

### Backend
- **Framework**: NestJS
- **Database**: PostgreSQL + Prisma ORM
- **Storage**: AWS S3 (presigned URLs)
- **Payments**: Stripe
- **Auth**: JWT + Auth0

### DevOps
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Monorepo**: Turborepo + pnpm

## 🏗️ Architecture

```
prosets/
├── apps/
│   ├── web/                 # Frontend Next.js
│   │   ├── src/
│   │   │   ├── app/         # App Router pages
│   │   │   ├── components/  # React components
│   │   │   ├── lib/         # Utilities & API client
│   │   │   └── hooks/       # Custom hooks
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── api/                 # Backend NestJS
│       ├── src/
│       │   ├── auth/        # Authentication
│       │   ├── users/       # User management
│       │   ├── assets/      # Asset management
│       │   ├── orders/      # Order processing
│       │   ├── payments/    # Stripe integration
│       │   ├── storage/     # S3 storage
│       │   └── prisma/      # Prisma service
│       ├── Dockerfile
│       └── package.json
│
├── packages/
│   └── database/            # Prisma schema & migrations
│       └── prisma/
│           └── schema.prisma
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml        # CI/CD pipeline
│
├── docker-compose.yml       # Production compose
├── docker-compose.dev.yml   # Development compose
├── turbo.json               # Turborepo config
└── package.json             # Root package
```

## 📦 Installation

### Prérequis
- Node.js >= 20.0.0
- pnpm >= 8.0.0
- Docker & Docker Compose (optionnel)
- PostgreSQL 16 (si sans Docker)

### Installation Locale

```bash
# Cloner le repository
git clone <repository-url>
cd prosets

# Installer les dépendances
pnpm install

# Copier les variables d'environnement
cp .env.example .env

# Configurer la base de données
docker-compose -f docker-compose.dev.yml up -d

# Générer le client Prisma
pnpm --filter @marketplace/database generate

# Exécuter les migrations
pnpm --filter @marketplace/database migrate

# Démarrer en mode développement
pnpm dev
```

L'application sera disponible sur :
- Frontend: http://localhost:3000
- API: http://localhost:4000
- API Docs: http://localhost:4000/api/docs

## ⚙️ Configuration

### Variables d'Environnement

Créer un fichier `.env` à la racine :

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/marketplace"

# Auth0
AUTH0_SECRET='your-auth0-secret'
AUTH0_BASE_URL='http://localhost:3000'
AUTH0_ISSUER_BASE_URL='https://your-domain.auth0.com'
AUTH0_CLIENT_ID='your-client-id'
AUTH0_CLIENT_SECRET='your-client-secret'

# Stripe
STRIPE_SECRET_KEY='sk_test_...'
STRIPE_PUBLISHABLE_KEY='pk_test_...'
STRIPE_WEBHOOK_SECRET='whsec_...'

# AWS S3
AWS_REGION='eu-west-1'
AWS_ACCESS_KEY_ID='your-access-key'
AWS_SECRET_ACCESS_KEY='your-secret-key'
AWS_S3_BUCKET_PRIVATE='marketplace-private'
AWS_S3_BUCKET_PUBLIC='marketplace-public'

# Backend
BACKEND_URL='http://localhost:4000'
JWT_SECRET='your-jwt-secret'

# Frontend
NEXT_PUBLIC_API_URL='http://localhost:4000'
```

### Configuration Auth0

1. Créer une application Auth0
2. Configurer les URLs de callback :
   - Allowed Callback URLs: `http://localhost:3000/api/auth/callback`
   - Allowed Logout URLs: `http://localhost:3000`
3. Activer Google et GitHub dans les connexions sociales
4. Copier les credentials dans `.env`

### Configuration Stripe

1. Créer un compte Stripe
2. Obtenir les clés API (test mode)
3. Configurer un webhook endpoint : `http://localhost:4000/api/payments/webhook`
4. Copier le secret du webhook dans `.env`

### Configuration AWS S3

1. Créer deux buckets S3 :
   - `marketplace-private` (privé)
   - `marketplace-public` (public)
2. Créer un utilisateur IAM avec accès S3
3. Copier les credentials dans `.env`

## 💻 Développement

### Scripts Disponibles

```bash
# Démarrer tous les services en dev
pnpm dev

# Démarrer uniquement le frontend
pnpm --filter web dev

# Démarrer uniquement le backend
pnpm --filter api dev

# Build de production
pnpm build

# Linter
pnpm lint

# Formatter
pnpm format

# Tests
pnpm test

# Tests avec couverture
pnpm test:coverage
```

### Structure de Base de Données

```prisma
User (id, email, auth0Id, name, avatar, role)
  └── Asset (id, title, description, price, category, status, files)
      └── Order (id, status, totalAmount, downloadUrl, stripeSessionId)
```

### Workflow de Développement

1. Créer une branche feature : `git checkout -b feature/nom-feature`
2. Développer et tester localement
3. Commiter avec des messages clairs
4. Pousser et créer une Pull Request
5. Attendre la validation CI/CD
6. Merger après review

## 🚢 Déploiement

### Avec Docker

```bash
# Build des images
docker-compose build

# Démarrer les services
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down
```

### Production

```bash
# Build optimisé
pnpm build

# Démarrer en production
docker-compose up -d

# Appliquer les migrations
docker-compose exec api pnpm prisma migrate deploy
```

## 🧪 Tests

### Tests Unitaires

```bash
# Backend
pnpm --filter api test

# Frontend
pnpm --filter web test
```

### Tests E2E

```bash
pnpm test:e2e
```

### Couverture de Code

```bash
pnpm test:coverage
```

Seuils requis : 70% pour branches, functions, lines, statements

## 📚 Documentation API

La documentation Swagger est disponible sur : http://localhost:4000/api/docs

### Endpoints Principaux

#### Assets
- `GET /api/assets` - Liste des actifs
- `GET /api/assets/:id` - Détails d'un actif
- `POST /api/assets` - Créer un actif (auth required)
- `PUT /api/assets/:id` - Modifier un actif (auth required)
- `DELETE /api/assets/:id` - Supprimer un actif (auth required)

#### Orders
- `GET /api/orders` - Mes commandes (auth required)
- `POST /api/orders/:assetId` - Créer une commande (auth required)
- `GET /api/orders/:id/download` - Obtenir le lien de téléchargement (auth required)
- `GET /api/orders/seller/revenue` - Revenus vendeur (auth required)

#### Payments
- `POST /api/payments/webhook` - Webhook Stripe

#### Users
- `GET /api/users/me` - Profil utilisateur (auth required)
- `PUT /api/users/me` - Modifier profil (auth required)

## 🎯 Critères de Performance

- ✅ **Conformité**: ESLint + Prettier
- ✅ **Maintenabilité**: Code clair et structuré
- ✅ **Performance**: Bundle optimisé, mise en cache
- ✅ **UX**: Interface intuitive et réactive
- ✅ **Accessibilité**: Respect WCAG
- ✅ **Tests**: Couverture > 70%
- ✅ **Sécurité**: Fichiers protégés, liens temporaires

## 📝 Livrables

- ✅ Code source monorepo structuré
- ✅ Dockerfiles multi-stage optimisés
- ✅ docker-compose.yml complet
- ✅ Pipeline CI/CD GitHub Actions
- ✅ Tests unitaires et E2E
- ✅ Documentation complète

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature
3. Commiter les changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 License

MIT License - voir le fichier [LICENSE](LICENSE)

## 👨‍💻 Auteur

Votre Nom - [@votreusername](https://github.com/votreusername)

## 📞 Support

Pour toute question ou problème, ouvrir une issue sur GitHub.

---

**Deadline**: 30 janvier 2026 à 17h  
**Durée**: 5 jours (26-30 janvier 2026)

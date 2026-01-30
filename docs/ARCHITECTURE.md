# Architecture du Projet

## 🏗️ Vue d'Ensemble

Le projet utilise une architecture monorepo avec séparation claire entre frontend et backend.

```
┌────────────────────────────────────────────────────────┐
│                   Next.js Frontend                     │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐ │
│  │   Pages      │  │  Components  │  │   Hooks     │ │
│  │  (App Router)│  │   (Shadcn)   │  │  (Zustand)  │ │
│  └──────────────┘  └──────────────┘  └─────────────┘ │
└────────────────────────────────────────────────────────┘
                          ↕
                    REST API (JWT)
                          ↕
┌────────────────────────────────────────────────────────┐
│                    NestJS Backend                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│  │  Assets  │  │  Orders  │  │ Payments │           │
│  │  Module  │  │  Module  │  │  Module  │           │
│  └──────────┘  └──────────┘  └──────────┘           │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │           Prisma ORM + PostgreSQL               │  │
│  └─────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
                          ↕
┌────────────────────────────────────────────────────────┐
│              Services Externes                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│  │  Auth0   │  │  Stripe  │  │  AWS S3  │           │
│  └──────────┘  └──────────┘  └──────────┘           │
└────────────────────────────────────────────────────────┘
```

## 📦 Modules Backend

### Assets Module
Gestion des actifs numériques (CRUD, upload, catégorisation)

### Orders Module
Gestion des commandes et génération des liens de téléchargement

### Payments Module
Intégration Stripe et gestion des webhooks

### Storage Module
Interface avec AWS S3 pour l'upload et les URLs présignées

### Users Module
Gestion des utilisateurs et profils

### Auth Module
Authentification JWT et validation des tokens

## 🔐 Flux d'Authentification

```
User → Auth0 Login → JWT Token → NestJS Guards → Protected Routes
```

## 💳 Flux de Paiement

```
1. User clicks "Buy"
2. Backend creates Stripe Checkout Session
3. User completes payment on Stripe
4. Stripe sends webhook to backend
5. Backend updates order status to PAID
6. User can now download the asset
```

## 📥 Flux de Téléchargement Sécurisé

```
1. User requests download
2. Backend verifies order is PAID
3. Backend generates S3 presigned URL (5 min)
4. Frontend redirects to presigned URL
5. File downloads directly from S3
6. URL expires after 5 minutes
```

## 🗄️ Modèle de Données

### User
- Informations utilisateur
- Lien avec Auth0
- Rôle (BUYER, SELLER, ADMIN)

### Asset
- Métadonnées de l'actif
- URLs des fichiers (S3)
- Statut et catégorie
- Relations avec créateur

### Order
- Statut de la commande
- Informations Stripe
- URL de téléchargement temporaire
- Relations avec user et asset

## 🚀 Déploiement

### Production Architecture

```
GitHub → CI/CD → Docker Registry → Docker Swarm/K8s
                                            ↓
                                    ┌──────────────┐
                                    │    Nginx     │
                                    │   (Reverse   │
                                    │    Proxy)    │
                                    └──────────────┘
                                           ↓
                        ┌──────────────────┴──────────────────┐
                        ↓                                      ↓
                ┌───────────────┐                    ┌───────────────┐
                │   Next.js     │                    │    NestJS     │
                │  (Container)  │                    │  (Container)  │
                └───────────────┘                    └───────────────┘
                                                             ↓
                                                    ┌───────────────┐
                                                    │  PostgreSQL   │
                                                    │  (Container)  │
                                                    └───────────────┘
```

## 🔒 Sécurité

### Fichiers Privés
- Stockés dans bucket S3 privé
- Accessibles uniquement via presigned URLs
- Expiration automatique après 5 minutes

### Authentification
- Auth0 pour l'authentification
- JWT pour les API calls
- Guards NestJS pour protéger les routes

### Paiements
- Stripe Checkout Session
- Webhooks avec signature verification
- Pas de données bancaires stockées

## 📊 Performance

### Frontend
- Next.js App Router (React Server Components)
- Image optimization automatique
- Code splitting et lazy loading

### Backend
- Connexion pool PostgreSQL
- Caching avec Redis (optionnel)
- Rate limiting avec Throttler

### Storage
- CDN CloudFront pour fichiers publics
- Presigned URLs pour fichiers privés
- Compression des assets

# Changelog

Tous les changements notables de ce projet seront documentés dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [1.0.0] - 2026-01-30

### Ajouté
- Architecture monorepo avec Turborepo
- Frontend Next.js 14 avec App Router
- Backend NestJS avec architecture modulaire
- Schéma de base de données Prisma (PostgreSQL)
- Authentification Auth0 (Email + Social Login)
- Intégration Stripe pour les paiements
- Upload sécurisé vers AWS S3
- URLs présignées S3 avec expiration 5 minutes
- Dashboard acheteur avec historique des achats
- Dashboard vendeur avec suivi des revenus
- Système de recherche et filtres par catégorie
- Composants UI avec Shadcn/ui et Tailwind CSS
- Configuration Docker multi-stage optimisée
- Pipeline CI/CD avec GitHub Actions
- Tests unitaires et E2E
- Documentation complète (README, Architecture, Déploiement)
- Health checks et monitoring
- Rate limiting avec Throttler
- Helmet pour la sécurité HTTP
- Swagger pour la documentation API

### Fonctionnalités Principales
- Catalogue d'actifs numériques avec prévisualisation
- Paiement sécurisé via Stripe Checkout
- Téléchargement sécurisé avec liens temporaires
- Upload d'actifs (source + preview)
- Gestion d'inventaire pour vendeurs
- Modération pour administrateurs

### Sécurité
- Fichiers privés dans bucket S3 dédié
- URLs présignées temporaires (5 min)
- Validation des données avec class-validator
- Protection CSRF et rate limiting
- Tokens JWT pour l'authentification

### DevOps
- Dockerfiles optimisés pour production
- docker-compose pour dev et prod
- GitHub Actions CI/CD
- Tests automatisés
- Couverture de code > 70%

### Documentation
- README complet avec installation
- Guide d'architecture
- Guide de déploiement
- Guide de contribution
- Documentation API Swagger

## [Unreleased]

### À venir
- Système de notation et avis
- Chat entre acheteur et vendeur
- Dashboard admin complet
- Analytics avancés
- Notifications en temps réel
- Support multi-devises
- Abonnements récurrents

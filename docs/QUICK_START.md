# Guide de Démarrage Rapide

## 🚀 Installation en 5 minutes

### 1. Prérequis
```bash
node --version  # >= 20.0.0
pnpm --version  # >= 8.0.0
docker --version # optionnel
```

### 2. Installation
```bash
# Cloner et installer
git clone <url>
cd prosets
pnpm install

# Configurer l'environnement
cp .env.example .env
# Éditer .env avec vos credentials
```

### 3. Base de données
```bash
# Option 1: Avec Docker
docker-compose -f docker-compose.dev.yml up -d

# Option 2: PostgreSQL local
# Créer une DB 'marketplace' et configurer DATABASE_URL
```

### 4. Migrations
```bash
pnpm --filter @marketplace/database generate
pnpm --filter @marketplace/database migrate
```

### 5. Démarrer
```bash
pnpm dev
```

✅ Frontend: http://localhost:3000  
✅ API: http://localhost:4000  
✅ API Docs: http://localhost:4000/api/docs

## 🔧 Commandes Essentielles

```bash
pnpm dev          # Dev mode
pnpm build        # Build production
pnpm lint         # Vérifier le code
pnpm test         # Tests
pnpm format       # Formater le code
```

## 📁 Structure Importante

```
prosets/
├── apps/web/     # Frontend Next.js
├── apps/api/     # Backend NestJS
└── packages/     # Shared packages
```

## 🐛 Problèmes Courants

**Port déjà utilisé?**
```bash
# Changer les ports dans .env
PORT=4001  # Backend
# et next.config.js pour frontend
```

**Erreur de migration?**
```bash
pnpm --filter @marketplace/database migrate:reset
```

**Problème Auth0?**
- Vérifier les URLs de callback
- Vérifier les credentials dans .env

## 📚 Next Steps

1. Lire le [README.md](../README.md) complet
2. Consulter la [Documentation API](http://localhost:4000/api/docs)
3. Voir les [exemples de code](./EXAMPLES.md)

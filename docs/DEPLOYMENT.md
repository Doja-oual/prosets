# Guide de Déploiement

## 🚀 Déploiement Docker

### Prérequis
- Docker >= 20.10
- Docker Compose >= 2.0
- Serveur Linux (Ubuntu 22.04 recommandé)

### Préparation

1. **Cloner le projet sur le serveur**
```bash
ssh user@your-server
cd /var/www
git clone <repository-url> marketplace
cd marketplace
```

2. **Configurer les variables d'environnement**
```bash
cp .env.example .env
nano .env  # Éditer avec les credentials de production
```

3. **Build des images Docker**
```bash
docker-compose build
```

### Démarrage

```bash
# Démarrer tous les services
docker-compose up -d

# Vérifier les logs
docker-compose logs -f

# Vérifier le statut
docker-compose ps
```

### Migrations

```bash
# Exécuter les migrations Prisma
docker-compose exec api pnpm prisma migrate deploy
```

### Configuration Nginx (Reverse Proxy)

```nginx
# /etc/nginx/sites-available/marketplace

server {
    listen 80;
    server_name yourdomain.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Frontend
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # API
    location /api {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Host $host;
        
        # Stripe webhooks need raw body
        proxy_set_header X-Forwarded-Proto $scheme;
        client_max_body_size 100M;
    }
}
```

Activer le site :
```bash
sudo ln -s /etc/nginx/sites-available/marketplace /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### SSL avec Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## 🔐 Secrets GitHub Actions

Configurer ces secrets dans GitHub Settings → Secrets:

```
DOCKER_USERNAME          # Docker Hub username
DOCKER_PASSWORD          # Docker Hub password
SSH_HOST                 # Server IP
SSH_USERNAME             # SSH user
SSH_PRIVATE_KEY          # SSH private key
```

## 📊 Monitoring

### Logs
```bash
# Tous les logs
docker-compose logs -f

# Logs d'un service spécifique
docker-compose logs -f api
docker-compose logs -f web

# Logs avec timestamp
docker-compose logs -f --timestamps
```

### Health Checks
```bash
# API health
curl http://localhost:4000/api/health

# Database connection
docker-compose exec postgres pg_isready
```

### Resources
```bash
# Utilisation des ressources
docker stats

# Espace disque
docker system df
```

## 🔄 Mises à Jour

```bash
# Pull latest code
git pull origin main

# Rebuild et redémarrer
docker-compose down
docker-compose build
docker-compose up -d

# Migrations si nécessaire
docker-compose exec api pnpm prisma migrate deploy
```

## 🗄️ Backup Base de Données

```bash
# Backup
docker-compose exec postgres pg_dump -U postgres marketplace > backup.sql

# Restore
docker-compose exec -T postgres psql -U postgres marketplace < backup.sql
```

## 🚨 Rollback

```bash
# Revenir à une version précédente
git log --oneline  # Trouver le commit
git checkout <commit-hash>
docker-compose down
docker-compose build
docker-compose up -d
```

## 📈 Scaling

### Scaling horizontal
```bash
# Augmenter le nombre d'instances API
docker-compose up -d --scale api=3
```

### Load Balancer (Nginx)
```nginx
upstream api_backend {
    least_conn;
    server localhost:4000;
    server localhost:4001;
    server localhost:4002;
}

location /api {
    proxy_pass http://api_backend;
}
```

## 🐛 Troubleshooting

### Container ne démarre pas
```bash
# Voir les logs d'erreur
docker-compose logs api

# Rebuild sans cache
docker-compose build --no-cache api
```

### Base de données inaccessible
```bash
# Vérifier que le container est up
docker-compose ps postgres

# Vérifier les logs
docker-compose logs postgres

# Redémarrer le service
docker-compose restart postgres
```

### Out of memory
```bash
# Nettoyer Docker
docker system prune -a

# Augmenter la mémoire dans docker-compose.yml
services:
  api:
    deploy:
      resources:
        limits:
          memory: 2G
```

## ✅ Checklist Avant Production

- [ ] Variables d'environnement configurées
- [ ] Secrets sécurisés (pas de clés hardcodées)
- [ ] SSL/TLS configuré
- [ ] Backup automatique configuré
- [ ] Monitoring en place
- [ ] Rate limiting activé
- [ ] Logs centralisés
- [ ] Health checks configurés
- [ ] Stratégie de rollback définie
- [ ] Tests de charge effectués

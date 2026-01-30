# Contribution Guide

## 🤝 Comment Contribuer

Merci de votre intérêt pour contribuer au projet ! Voici comment vous pouvez aider.

## 🐛 Signaler un Bug

1. Vérifier que le bug n'a pas déjà été signalé dans les [Issues](https://github.com/yourusername/marketplace/issues)
2. Créer une nouvelle issue avec le template "Bug Report"
3. Décrire le problème avec le maximum de détails :
   - Étapes pour reproduire
   - Comportement attendu vs actuel
   - Screenshots si applicable
   - Environnement (OS, Node version, etc.)

## ✨ Proposer une Fonctionnalité

1. Créer une issue avec le template "Feature Request"
2. Décrire clairement la fonctionnalité
3. Expliquer pourquoi elle serait utile
4. Attendre l'approbation avant de commencer le développement

## 🔧 Développer

### Fork & Clone

```bash
# Fork le repo sur GitHub puis
git clone https://github.com/your-username/marketplace.git
cd marketplace
pnpm install
```

### Créer une Branche

```bash
git checkout -b feature/ma-fonctionnalite
# ou
git checkout -b fix/mon-bug
```

Convention de nommage :
- `feature/*` - Nouvelles fonctionnalités
- `fix/*` - Corrections de bugs
- `docs/*` - Documentation
- `refactor/*` - Refactoring
- `test/*` - Tests

### Développer

1. Faire vos modifications
2. Suivre les conventions de code
3. Écrire/mettre à jour les tests
4. Tester localement

```bash
# Vérifier le code
pnpm lint

# Formatter
pnpm format

# Tests
pnpm test
```

### Commit

Utiliser des messages de commit clairs selon [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: ajout de la recherche par catégorie"
git commit -m "fix: correction du bug de téléchargement"
git commit -m "docs: mise à jour du README"
```

Types de commit :
- `feat` - Nouvelle fonctionnalité
- `fix` - Correction de bug
- `docs` - Documentation
- `style` - Formatting, missing semi colons, etc
- `refactor` - Refactoring du code
- `test` - Ajout de tests
- `chore` - Maintenance

### Push & Pull Request

```bash
git push origin feature/ma-fonctionnalite
```

1. Créer une Pull Request sur GitHub
2. Remplir le template PR
3. Lier l'issue correspondante
4. Attendre la review

## 📝 Standards de Code

### TypeScript

- Utiliser TypeScript strict mode
- Typer toutes les fonctions et variables
- Éviter `any`, utiliser `unknown` si nécessaire

### Formatting

- 2 espaces d'indentation
- Point-virgules obligatoires
- Single quotes pour les strings
- Suivre les règles Prettier

### Structure

- Composants React : PascalCase
- Fonctions utilitaires : camelCase
- Constantes : UPPER_SNAKE_CASE
- Fichiers : kebab-case

### Tests

- Écrire des tests pour toute nouvelle fonctionnalité
- Maintenir une couverture > 70%
- Tests unitaires + tests d'intégration

## 🔍 Review Process

1. Vérification automatique CI/CD
2. Review par au moins 1 mainteneur
3. Corrections si nécessaires
4. Merge après approbation

## ❓ Questions

Besoin d'aide ? 
- Ouvrir une [Discussion](https://github.com/yourusername/marketplace/discussions)
- Rejoindre le [Discord](https://discord.gg/yourserver)

Merci pour votre contribution ! 🎉

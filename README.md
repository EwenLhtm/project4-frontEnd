# Project 4 - Frontend

Interface web React et TypeScript pour le transfert et la gestion de fichiers.
Elle communique avec l'API Symfony du dossier `backEnd`.

## Installation et démarrage

Prérequis : Node.js et npm.

```sh
npm ci
```

Configurer l'URL de base de l'API dans `.env.local` :

```dotenv
VITE_API_URL=http://localhost/api
```

La valeur doit pointer vers la base `/api` du backend. Avec l'environnement
Docker, le frontend est servi à `http://localhost` et l'API est routée par
Nginx sous `/api`.

Démarrer le serveur de développement :

```sh
npm run dev
```

## Documentation de l'API

Le contrat d'interface frontend/backend, comprenant les routes, les formats
des requêtes et réponses, l'authentification et les erreurs, est documenté
dans [`../backEnd/docs/API.md`](../backEnd/docs/API.md). L'API expose aussi
Swagger UI à `/api/doc` et le document OpenAPI JSON à `/api/doc.json`.

## Vérification

```sh
npm run type-check
npm run lint
npm run test:run
npm run build
```

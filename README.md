# Générateur de Slogans IA

Application full-stack avec un frontend React et un backend Node.js/Express qui appelle l'API Claude pour générer des slogans et descriptions marketing.

## Architecture

```
slogan-app/
├── backend/          → Serveur Express (port 3001)
│   ├── server.js     → Endpoint POST /generate-content
│   ├── .env.example  → Template de configuration
│   └── package.json
└── frontend/         → Application React (port 3000)
    ├── src/
    │   ├── App.js    → Composant principal
    │   ├── App.css   → Styles
    │   └── index.js
    └── package.json
```

## Prérequis

- Node.js >= 18
- Une clé API Anthropic → https://console.anthropic.com/

## Installation & Lancement

### 1. Backend

```bash
cd backend
npm install

# Créer le fichier .env
cp .env.example .env
# Éditez .env et ajoutez votre clé API Anthropic

npm start
# → Serveur sur http://localhost:3001
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
# → Application sur http://localhost:3000
```

## Endpoint API

### `POST /generate-content`

**Corps de la requête :**
```json
{ "text": "Description de votre produit ou service" }
```

**Réponse :**
```json
{
  "slogan": "Le slogan généré",
  "description": "La description marketing générée"
}
```

**Erreur :**
```json
{ "error": "Message d'erreur" }
```

## Comment ça fonctionne

1. L'utilisateur saisit une description dans le champ texte et clique sur « Générer »
2. Le frontend envoie un `POST /generate-content` avec le texte au backend Express
3. Le backend appelle l'API Anthropic (Claude Sonnet) avec un prompt structuré
4. Claude répond en JSON avec `slogan` et `description`
5. Le backend parse et retransmet le résultat au frontend
6. Le frontend affiche le slogan et la description avec une animation

# 🚀 Backend Conciergerie Saint-Martin

Backend API Node.js pour gérer la base de données Supabase et synchroniser les données entre tous les utilisateurs.

## 📦 Contenu

- `server.js` → Serveur Express avec API REST
- `package.json` → Dépendances Node.js
- `.env.example` → Template de configuration

## 🔧 Installation locale (optionnel)

```bash
npm install
cp .env.example .env
# Éditez .env avec vos clés Supabase
npm start
```

Le serveur démarre sur `http://localhost:3001`

## ☁️ Déploiement sur Railway (RECOMMANDÉ)

### Étape 1 : Préparer les fichiers

✅ Vous avez déjà les 3 fichiers nécessaires

### Étape 2 : Créer un compte Railway

1. Allez sur **https://railway.app**
2. Cliquez sur **"Start a New Project"** → **"Login with GitHub"**
3. Créez un compte GitHub si nécessaire
4. Autorisez Railway

### Étape 3 : Déployer

1. Cliquez sur **"New Project"**
2. Sélectionnez **"Deploy from GitHub repo"**
3. Si pas de repo GitHub :
   - Créez un nouveau repo sur GitHub
   - Uploadez les 3 fichiers (server.js, package.json, .env.example)
   - Retournez sur Railway et sélectionnez ce repo

**OU (plus simple)** :

1. Cliquez sur **"Deploy from local directory"**
2. Installez Railway CLI : `npm install -g @railway/cli`
3. Dans ce dossier : `railway login` puis `railway up`

### Étape 4 : Configurer les variables d'environnement

1. Dans Railway, cliquez sur votre projet
2. Allez dans l'onglet **"Variables"**
3. Ajoutez ces 2 variables :
   - `SUPABASE_URL` = votre Project URL
   - `SUPABASE_KEY` = votre anon public key

### Étape 5 : Récupérer l'URL

Railway génère une URL comme : `https://votre-backend.up.railway.app`

**Notez cette URL** → vous en aurez besoin pour connecter votre application React !

## 🔗 API Routes

Une fois déployé, votre backend expose ces routes :

```
GET    /api/health              → Health check
GET    /api/proprietaires       → Liste des propriétaires
POST   /api/proprietaires       → Ajouter un propriétaire
PUT    /api/proprietaires/:id   → Modifier un propriétaire
DELETE /api/proprietaires/:id   → Supprimer un propriétaire
GET    /api/biens               → Liste des biens
POST   /api/biens               → Ajouter un bien
PUT    /api/biens/:id           → Modifier un bien
DELETE /api/biens/:id           → Supprimer un bien
```

## ✅ Test

Pour tester que votre backend fonctionne :

```bash
curl https://votre-backend.up.railway.app/api/health
```

Vous devriez recevoir :
```json
{
  "status": "OK",
  "message": "Backend Conciergerie Saint-Martin opérationnel",
  "timestamp": "2024-02-18T..."
}
```

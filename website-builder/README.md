# Website Builder Pro 🚀

Un constructeur de sites web visuel moderne avec drag & drop, templates pré-conçus, intégration AI et export de code.

## ✨ Fonctionnalités V1

### Core Builder
- ✅ Drag & Drop intuitif avec GrapesJS
- ✅ Édition inline du contenu
- ✅ Undo/Redo illimité
- ✅ Preview responsive (Desktop/Tablet/Mobile)
- ✅ Export HTML/CSS optimisé

### Blocks & Templates
- ✅ **Site Vitrine** : Hero, CTA, Pricing, Contact, Services
- ✅ **Blog** : Grille d'articles, Sidebar, Catégories
- ✅ **SaaS Landing** : Features, Pricing table, Testimonials
- ✅ **E-commerce** (Visuel) : Product page, Catalog, Cart placeholder

### AI Intégré
- ✅ Wizard "générer un site par prompt"
- ✅ Aide AI locale (rewrite text, générer section, variantes)
- ✅ Suggestions de design intelligentes
- ✅ Optimisation SEO automatique

### Gestion de Projets
- ✅ Authentification JWT sécurisée
- ✅ Sauvegarde automatique
- ✅ Versioning des projets
- ✅ Export/Import JSON
- ✅ Collaboration multi-utilisateurs

### Publication
- ✅ Export ZIP avec structure organisée
- ✅ Preview en ligne temporaire
- ✅ Export HTML/CSS minifié

## 🛠 Stack Technique

### Frontend
- **React 18** avec TypeScript
- **GrapesJS** pour le builder visuel
- **Tailwind CSS** pour le styling
- **Zustand** pour le state management
- **React Query** pour le data fetching
- **Framer Motion** pour les animations

### Backend
- **Node.js** avec Express
- **MongoDB** avec Mongoose
- **JWT** pour l'authentification
- **OpenAI API** pour les features AI
- **Archiver** pour l'export ZIP

## 📦 Installation

### Prérequis
- Node.js >= 18.0.0
- MongoDB >= 5.0
- npm ou yarn

### Installation rapide

1. Cloner le repository
```bash
git clone <repo-url>
cd website-builder
```

2. Installer les dépendances
```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

3. Configuration
```bash
cd backend
cp .env.example .env
# Éditer .env avec vos configurations
```

4. Démarrer MongoDB
```bash
# Local
sudo systemctl start mongod

# Ou avec Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

5. Lancer l'application
```bash
# Depuis la racine du projet
./start.sh

# Ou manuellement
npm run dev
```

L'application sera accessible sur :
- Frontend : http://localhost:3000
- Backend API : http://localhost:5000/api

## 🔧 Configuration

### Variables d'environnement Backend (.env)

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/website-builder

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d

# OpenAI (pour les features AI)
OPENAI_API_KEY=your-openai-api-key

# Frontend
FRONTEND_URL=http://localhost:3000
```

## 📚 Structure du Projet

```
website-builder/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuration DB
│   │   ├── controllers/    # Logique métier
│   │   ├── middleware/     # Auth, validation
│   │   ├── models/         # Modèles MongoDB
│   │   ├── routes/         # Routes API
│   │   ├── data/          # Templates par défaut
│   │   └── index.js       # Point d'entrée
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Composants React
│   │   ├── pages/        # Pages de l'app
│   │   ├── contexts/     # Contextes React
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # Services API
│   │   └── App.tsx       # Composant principal
│   └── package.json
│
└── package.json           # Workspace root
```

## 🎯 Utilisation

### 1. Créer un compte
- Accéder à http://localhost:3000
- Cliquer sur "S'inscrire"
- Créer votre compte

### 2. Créer un projet
- Dashboard → "Nouveau Projet"
- Choisir un template ou partir de zéro
- Nommer votre projet

### 3. Builder Visuel
- **Drag & Drop** : Glisser les blocks depuis la sidebar
- **Édition** : Double-clic pour éditer le texte inline
- **Styles** : Panel de droite pour personnaliser
- **Responsive** : Switcher entre les vues Desktop/Tablet/Mobile
- **AI Assistant** : Icône ✨ pour l'aide AI

### 4. Export
- **HTML** : Export du code HTML/CSS optimisé
- **ZIP** : Archive complète avec structure organisée
- **Preview** : Lien de preview temporaire

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur

### Projects
- `GET /api/projects` - Liste des projets
- `POST /api/projects` - Créer un projet
- `PUT /api/projects/:id` - Mettre à jour
- `DELETE /api/projects/:id` - Supprimer
- `POST /api/projects/:id/save` - Sauvegarde auto

### Templates
- `GET /api/templates` - Liste des templates
- `GET /api/templates/:id` - Détails template
- `POST /api/templates/:id/use` - Utiliser template

### AI
- `POST /api/ai/generate-site` - Générer site complet
- `POST /api/ai/generate-section` - Générer section
- `POST /api/ai/rewrite-text` - Réécrire texte

### Export
- `POST /api/export/:id/html` - Export HTML
- `POST /api/export/:id/zip` - Export ZIP
- `POST /api/export/:id/preview` - Générer preview

## 🔐 Sécurité

- Authentification JWT sécurisée
- Validation des entrées avec express-validator
- Rate limiting sur les API
- Sanitization des données
- CORS configuré
- Helmet pour les headers de sécurité

## 📈 Plans de Souscription

### Free (Gratuit)
- 3 projets max
- Templates de base
- Export HTML/CSS

### Pro (29€/mois)
- Projets illimités
- Tous les templates
- Features AI avancées
- Support prioritaire

### Business (99€/mois)
- Tout du Pro
- API Access
- Custom branding
- Support dédié

## 🐛 Troubleshooting

### MongoDB ne démarre pas
```bash
# Vérifier le status
sudo systemctl status mongod

# Démarrer manuellement
sudo mongod --dbpath /data/db
```

### Port déjà utilisé
```bash
# Changer les ports dans .env
PORT=5001  # Backend
# Et dans package.json du frontend
"start": "PORT=3001 react-scripts start"
```

### Erreurs de dépendances
```bash
# Clean install
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json
rm -rf frontend/node_modules frontend/package-lock.json
npm install
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez créer une issue avant de soumettre une PR.

## 📄 License

MIT

## 📞 Support

Pour toute question ou support : support@websitebuilder.pro

---

**Développé avec ❤️ par l'équipe Website Builder Pro**
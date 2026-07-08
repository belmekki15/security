# NetVision - Frontend + Backend Integration

Guide pour intégrer FastAPI backend avec React frontend et déployer sur Render.

## 📁 Structure du projet

```
security/
├── src/                    # React frontend
│   ├── Components/
│   ├── services/
│   │   └── apiService.js   # API communication
│   └── ...
├── backend/                # FastAPI backend
│   ├── main.py            # API endpoints
│   ├── models/            # Your .pkl models
│   ├── requirements.txt    # Dependencies
│   └── README.md          # Deployment guide
└── .env.local             # Local config
```

## 🚀 Démarrage local

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

pip install -r requirements.txt

# Copier vos modèles .pkl dans backend/models/
cp path/to/your/models/*.pkl models/

# Démarrer le serveur
uvicorn main:app --reload
```

API disponible: `http://localhost:8000`

### 2. Frontend (React)

```bash
# Terminal différent
npm install
npm run dev
```

Frontend disponible: `http://localhost:5173`

### 3. Configuration locale

Créer `.env.local` à la racine:

```
VITE_API_URL=http://localhost:8000
```

Utiliser dans React:

```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
```

## 📦 Ajouter vos modèles

1. **Entraîner votre modèle en Python**

```python
import joblib
from sklearn.ensemble import RandomForestClassifier

# Train your model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Save it
joblib.dump(model, "classifier.pkl")
joblib.dump(scaler, "scaler.pkl")
```

2. **Copier les fichiers .pkl**

```bash
cp classifier.pkl security/backend/models/
cp scaler.pkl security/backend/models/
```

3. **Mettre à jour `backend/main.py`**

```python
model_classifier = joblib.load(MODEL_DIR / "classifier.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
```

## 🌐 Déploiement sur Render

### Étape 1: Préparer le repository

```bash
# À la racine du projet
git add backend/
git add src/services/apiService.js
git commit -m "Add backend API and integration"
git push
```

### Étape 2: Déployer le backend sur Render

1. Aller sur [render.com](https://render.com)
2. **New Web Service**
3. Connecter GitHub
4. Configuration:
   - **Name**: `netvision-api`
   - **Environment**: Python 3.11
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
5. **Create Web Service**

Attendre le déploiement → copier l'URL: `https://netvision-api.onrender.com`

### Étape 3: Déployer le frontend

Options:

#### Option A: Vercel (recommandé pour React/Vite)

```bash
npm install -g vercel
vercel
```

Lors du déploiement, ajouter variable d'environnement:
```
VITE_API_URL=https://netvision-api.onrender.com
```

#### Option B: Render (pour frontend aussi)

1. **New Static Site** sur Render
2. Connecter GitHub
3. **Build Command**: `npm run build`
4. **Publish Directory**: `dist`
5. Ajouter **Environment Variable**:
   - `VITE_API_URL=https://netvision-api.onrender.com`

#### Option C: GitHub Pages

```bash
npm run build
git add dist/
git commit -m "Build frontend"
git push
```

## 🔗 Utiliser l'API depuis React

### Service API

Fichier: `src/services/apiService.js` (déjà créé)

```javascript
import apiService from '../services/apiService';

// Faire une prédiction
const result = await apiService.predict([1.5, 2.3, 0.8, ...]);
console.log(result); // { prediction: "normal", confidence: 0.95, ... }

// Upload PCAP
const result = await apiService.analyzePcap(file);

// Vérifier status
const health = await apiService.healthCheck();
```

### Composant React

Fichier: `src/Components/BetaApp.jsx` (déjà créé)

Importer et utiliser:

```jsx
import BetaApp from './Components/BetaApp';

export default function App() {
  return <BetaApp />;
}
```

## 🧪 Tester l'API

### Interface interactive Swagger
```
http://localhost:8000/docs
```

### cURL

```bash
# Health check
curl http://localhost:8000/health

# Prédiction
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"features": [1.5, 2.3, 0.8], "description": "test"}'

# Upload PCAP
curl -X POST http://localhost:8000/analyze-pcap \
  -F "file=@capture.pcap"
```

## 🔒 Sécurité en production

### 1. Variables d'environnement

Créer `.env` dans `backend/`:

```
DATABASE_URL=...
API_KEY=...
ALLOWED_ORIGINS=https://yourdomain.com
```

### 2. CORS en production

Mettre à jour `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://yourdomain.com",
        "https://www.yourdomain.com"
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

### 3. Rate limiting

```bash
pip install slowapi
```

```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter

@app.post("/predict")
@limiter.limit("10/minute")
async def predict(request: PredictionRequest):
    ...
```

## 📊 Monitoring

### Logs Render
Dashboard → Logs

### Health endpoint
```bash
curl https://netvision-api.onrender.com/health
```

## 🐛 Troubleshooting

| Problème | Solution |
|----------|----------|
| CORS error | Vérifier `allow_origins` dans `main.py` |
| Model not found | Vérifier models dans `backend/models/` |
| 503 Service Unavailable | Vérifier si model_classifier chargé |
| Slow response | Optimiser model ou ajouter caching |

## 📚 Références

- [FastAPI Docs](https://fastapi.tiangolo.com)
- [Render Deployment](https://render.com/docs)
- [Vite React Setup](https://vitejs.dev)
- [scikit-learn](https://scikit-learn.org)


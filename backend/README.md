# NetVision API Backend

FastAPI backend for ML-powered network anomaly detection.

## Structure

```
backend/
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
├── models/              # ML models directory (.pkl files)
├── render.yaml          # Render deployment config
├── Procfile             # Process file for deployment
└── .env.example         # Example environment variables
```

## Setup Local Development

### 1. Install Dependencies

```bash
cd backend
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
```

### 2. Add Your Models

Place your `.pkl` files in `backend/models/`:

```bash
backend/models/
├── classifier.pkl    # Your trained classifier model
├── scaler.pkl        # Your feature scaler (optional)
└── anomaly_model.pkl # Additional models (optional)
```

**Update `main.py`** to load your actual models:

```python
model_classifier = joblib.load(MODEL_DIR / "your_model_name.pkl")
```

### 3. Run Locally

```bash
uvicorn main:app --reload
```

API will be available at: `http://localhost:8000`
- Docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Deployment on Render

### 1. Prepare Your Repository

```bash
git add backend/
git commit -m "Add FastAPI backend"
git push
```

### 2. Create Render Service

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `netvision-api`
   - **Environment**: `Python 3.11`
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`

### 3. Add Models to Render (3 Options)

#### Option A: Store models in repository (if < 100MB)
```bash
git add backend/models/
git push
```

#### Option B: Download models at runtime
Modify `main.py` to download models from a cloud storage (S3, etc):

```python
import boto3

s3 = boto3.client('s3')
s3.download_file('your-bucket', 'classifier.pkl', 'models/classifier.pkl')
model = joblib.load('models/classifier.pkl')
```

#### Option C: Use Render Disk (Paid feature)
1. Add disk to your service in Render dashboard
2. Store models in `/var/data/` directory

### 4. Set Environment Variables in Render

Dashboard → Environment:
```
PYTHONUNBUFFERED=1
```

### 5. Deploy

Push to GitHub → Render auto-deploys

Your API URL will be: `https://netvision-api.onrender.com`

## API Endpoints

### Health Check
```bash
GET /health
```

### Single Prediction
```bash
POST /predict
{
  "features": [1.5, 2.3, 0.8, ...],
  "description": "Network traffic"
}
```

### Batch Prediction
```bash
POST /batch-predict
[
  {"features": [...], "description": "..."},
  {"features": [...], "description": "..."}
]
```

### Analyze PCAP
```bash
POST /analyze-pcap
(multipart/form-data with file)
```

## Connect React Frontend

In `src/services/apiService.js`, update `API_URL`:

```javascript
const API_URL = process.env.REACT_APP_API_URL || "https://netvision-api.onrender.com";
```

In `.env` (React):
```
REACT_APP_API_URL=https://netvision-api.onrender.com
```

## Adding PCAP Parsing

For `/analyze-pcap` endpoint, install PCAP libraries:

```bash
pip install scapy dpkt
```

Then implement feature extraction:

```python
import scapy.all as scapy

def extract_pcap_features(pcap_data):
    packets = scapy.rdpcap(pcap_data)
    # Extract features from packets
    # Return features array
    pass
```

## Monitoring

- **Logs**: View in Render dashboard
- **Health**: `curl https://netvision-api.onrender.com/health`
- **Docs**: `https://netvision-api.onrender.com/docs`

## Troubleshooting

### Model not loading
- Check model file exists in `models/` directory
- Verify joblib version compatibility
- Check model was saved with correct format

### CORS errors
- Frontend URL must be in `allow_origins` in `main.py`
- In production: Set specific allowed origins instead of `["*"]`

### Deployment fails
- Check Python version (3.11+ recommended)
- Verify all dependencies in `requirements.txt`
- Check Render logs for errors

## Next Steps

1. Add your trained `.pkl` models to `models/`
2. Update `main.py` to load your specific models
3. Test locally with `/docs` interface
4. Deploy to Render
5. Update React `API_URL` to your Render URL

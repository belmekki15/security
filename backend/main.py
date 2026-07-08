from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd
import tensorflow as tf
import csv
import io
from pathlib import Path
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

# Initialize FastAPI app
app = FastAPI(
    title="NetVision API",
    description="ML-powered network anomaly detection API",
    version="0.1.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (restrict in production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models at startup
MODEL_DIR = Path(__file__).parent / "models"

rf_model = None
model_classifier = None
nn_model = None
model_columns = None
scaler = None

try:
    rf_model = joblib.load(MODEL_DIR / "rf_model.pkl")
    model_classifier = rf_model
    print("✓ Random Forest model loaded")
except FileNotFoundError:
    print("⚠ rf_model.pkl not found")

try:
    nn_model = tf.keras.models.load_model(str(MODEL_DIR / "nn_model.keras"))
    print("✓ Neural network model loaded")
except (FileNotFoundError, OSError) as e:
    print(f"⚠ nn_model.keras not found or failed to load: {e}")
    nn_model = None

try:
    model_columns = joblib.load(MODEL_DIR / "model_columns.pkl")
    print("✓ Model columns loaded")
except FileNotFoundError:
    print("⚠ model_columns.pkl not found")
    model_columns = None

try:
    scaler = joblib.load(MODEL_DIR / "scaler.pkl")
    print("✓ Scaler loaded")
except FileNotFoundError:
    print("⚠ Scaler not found - using raw features")
    scaler = None

rf_feature_names = getattr(rf_model, "feature_names_in_", None) if rf_model is not None else None

# Pydantic models for request/response
class PredictionRequest(BaseModel):
    features: list[float]
    description: str = "Network traffic features"

class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    timestamp: str

class HealthResponse(BaseModel):
    status: str
    models_loaded: dict

# Routes

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "models_loaded": {
            "rf_model": rf_model is not None,
            "nn_model": nn_model is not None,
            "scaler": scaler is not None
        }
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    """
    Make a prediction on network traffic features
    
    Expected features: list of 80+ features from network packets
    """
    if rf_model is None:
        raise HTTPException(status_code=503, detail="Random Forest model not loaded")
    
    try:
        # Convert features to numpy array
        X = np.array([request.features])
        
        # Scale if scaler is available
        if scaler is not None:
            X = scaler.transform(X)
        
        # Make prediction
        prediction = rf_model.predict(X)[0]
        confidence = float(rf_model.predict_proba(X).max())
        
        from datetime import datetime
        timestamp = datetime.now().isoformat()
        
        return {
            "prediction": str(prediction),
            "confidence": confidence,
            "timestamp": timestamp
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Prediction error: {str(e)}")

def _safe_float_series(series):
    return series.apply(lambda x: pd.to_numeric(x, errors='coerce')).fillna(0)

async def _parse_csv_file(file: UploadFile) -> pd.DataFrame:
    contents = await file.read()
    text = contents.decode('utf-8', errors='replace')
    sample = text[:2048]
    delimiter = ','
    try:
        dialect = csv.Sniffer().sniff(sample, delimiters='|,\t')
        delimiter = dialect.delimiter
    except csv.Error:
        delimiter = ','

    df = pd.read_csv(io.StringIO(text), sep=delimiter)
    df.columns = df.columns.str.strip()
    df = df.replace('-', 0)
    return df

def _prepare_dataframe(df: pd.DataFrame) -> tuple[pd.DataFrame, np.ndarray | None]:
    y_true = None
    if 'label' in df.columns:
        y_true = df['label'].apply(
            lambda x: 0 if str(x).strip().lower() == 'benign' else 1
        ).values

    drop_cols = ['ts', 'uid', 'id.orig_h', 'id.resp_h', 'tunnel_parents', 'label', 'detailed-label', 'target']
    df = df.drop(columns=[c for c in drop_cols if c in df.columns])

    for col in df.columns:
        df[col] = pd.to_numeric(df[col], errors='coerce')
    df = df.fillna(0)

    for col in ['proto', 'service', 'conn_state']:
        if col in df.columns:
            df[col] = df[col].astype(str)

    df = pd.get_dummies(df, columns=[c for c in ['proto', 'service', 'conn_state'] if c in df.columns])
    if 'history' in df.columns:
        df = df.drop(columns=['history'])

    return df, y_true

@app.post("/analyze-csv")
async def analyze_csv(file: UploadFile = File(...)):
    """
    Upload a CSV file, preprocess it, and return RF/NN predictions with summary metrics.
    """
    if rf_model is None:
        raise HTTPException(status_code=503, detail="Random Forest model not loaded")
    if nn_model is None:
        raise HTTPException(status_code=503, detail="Neural network model not loaded")
    if model_columns is None:
        raise HTTPException(status_code=503, detail="Model columns not loaded")

    if not file.filename.lower().endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only .csv files are supported")

    try:
        df_raw = await _parse_csv_file(file)
        df, y_true = _prepare_dataframe(df_raw)

        if rf_feature_names is None:
            raise HTTPException(status_code=500, detail="RF feature names unavailable")

        df_for_rf = df.reindex(columns=rf_feature_names, fill_value=0)
        df_for_nn = df.reindex(columns=model_columns, fill_value=0)

        if scaler is not None:
            df_nn_scaled = scaler.transform(df_for_nn)
        else:
            df_nn_scaled = df_for_nn

        rf_preds = rf_model.predict(df_for_rf)
        nn_probs = nn_model.predict(df_nn_scaled).flatten()
        nn_preds = (nn_probs > 0.5).astype(int)

        total = len(rf_preds)
        summary = {
            "total_rows": int(total),
            "rf_attack_rate": float(np.mean(rf_preds)),
            "nn_attack_rate": float(np.mean(nn_preds)),
            "malicious_rf": int(np.sum(rf_preds)),
            "malicious_nn": int(np.sum(nn_preds)),
            "benign_rf": int(total - np.sum(rf_preds)),
            "benign_nn": int(total - np.sum(nn_preds)),
        }

        metrics = None
        if y_true is not None:
            def _metrics(yt, yp):
                return {
                    "accuracy": float(accuracy_score(yt, yp)),
                    "precision": float(precision_score(yt, yp, zero_division=0)),
                    "recall": float(recall_score(yt, yp, zero_division=0)),
                    "f1_score": float(f1_score(yt, yp, zero_division=0)),
                }
            metrics = {
                "rf": _metrics(y_true, rf_preds),
                "nn": _metrics(y_true, nn_preds),
            }

        results = []
        for idx, (rf_pred, nn_prob, nn_pred) in enumerate(zip(rf_preds, nn_probs, nn_preds)):
            row = {
                "row": idx + 1,
                "rf": int(rf_pred),
                "rf_label": "🚨 Malicious" if rf_pred == 1 else "✅ Benign",
                "nn_prob": float(np.round(nn_prob, 4)),
                "nn": int(nn_pred),
                "nn_label": "🚨 Malicious" if nn_pred == 1 else "✅ Benign",
            }
            if y_true is not None:
                row["ground_truth"] = "🚨 Malicious" if int(y_true[idx]) == 1 else "✅ Benign"
            results.append(row)

        from datetime import datetime
        return {
            "summary": summary,
            "metrics": metrics,
            "results": results,
            "timestamp": datetime.now().isoformat(),
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"CSV analysis failed: {str(e)}")

@app.post("/batch-predict")
async def batch_predict(request: list[PredictionRequest]):
    """
    Make predictions on multiple samples
    """
    if rf_model is None:
        raise HTTPException(status_code=503, detail="Random Forest model not loaded")
    
    try:
        features = np.array([r.features for r in request])
        
        if scaler is not None:
            features = scaler.transform(features)
        
        predictions = rf_model.predict(features)
        confidences = rf_model.predict_proba(features).max(axis=1)
        
        from datetime import datetime
        timestamp = datetime.now().isoformat()
        
        results = [
            {
                "prediction": str(pred),
                "confidence": float(conf),
                "timestamp": timestamp
            }
            for pred, conf in zip(predictions, confidences)
        ]
        
        return {"results": results, "count": len(results)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Batch prediction error: {str(e)}")

@app.get("/")
async def root():
    """API documentation"""
    return {
        "name": "NetVision API",
        "version": "0.1.0",
        "docs": "/docs",
        "endpoints": {
            "health": "GET /health",
            "predict": "POST /predict",
            "batch_predict": "POST /batch-predict",
            "analyze_pcap": "POST /analyze-pcap"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

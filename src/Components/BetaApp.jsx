import { useState, useEffect } from 'react';
import apiService from '../services/apiService';

export default function BetaApp({ onBack }) {
  const [apiStatus, setApiStatus] = useState('checking');
  const [features, setFeatures] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pcapFile, setPcapFile] = useState(null);
  const [csvFile, setCsvFile] = useState(null);

  useEffect(() => {
    checkApiStatus();
  }, []);

  const checkApiStatus = async () => {
    try {
      const status = await apiService.healthCheck();
      setApiStatus(status.status === 'healthy' ? 'connected' : 'disconnected');
    } catch (err) {
      setApiStatus('disconnected');
    }
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const featureArray = features
        .split(',')
        .map((f) => parseFloat(f.trim()))
        .filter((f) => !isNaN(f));

      if (featureArray.length === 0) {
        throw new Error('Please enter valid features (comma-separated numbers)');
      }

      const predictionResult = await apiService.predict(featureArray, 'User input');
      setResult(predictionResult);
    } catch (err) {
      setError(err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPcapFile(file);
    setCsvFile(null);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await apiService.analyzePcap(file);
      setResult(response);
    } catch (err) {
      setError(err.message || 'PCAP analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCsvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvFile(file);
    setPcapFile(null);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await apiService.analyzeCsv(file);
      setResult(response);
    } catch (err) {
      setError(err.message || 'CSV analysis failed');
    } finally {
      setLoading(false);
    }
  };

  const renderSummary = () => {
    if (!result || !result.summary) return null;

    return (
      <div style={{ marginBottom: '1.5rem' }}>
        <h3>Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: '#111d2d', borderRadius: '8px' }}>
            <strong>Total rows</strong>
            <div>{result.summary.total_rows}</div>
          </div>
          <div style={{ padding: '1rem', background: '#111d2d', borderRadius: '8px' }}>
            <strong>RF attack rate</strong>
            <div>{(result.summary.rf_attack_rate * 100).toFixed(2)}%</div>
          </div>
          <div style={{ padding: '1rem', background: '#111d2d', borderRadius: '8px' }}>
            <strong>NN attack rate</strong>
            <div>{(result.summary.nn_attack_rate * 100).toFixed(2)}%</div>
          </div>
        </div>
      </div>
    );
  };

  const renderMetrics = () => {
    if (!result || !result.metrics) return null;

    return (
      <div style={{ marginBottom: '1.5rem' }}>
        <h3>Metrics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {['rf', 'nn'].map((key) => (
            <div key={key} style={{ padding: '1rem', background: '#111d2d', borderRadius: '8px' }}>
              <strong>{key === 'rf' ? 'Random Forest' : 'Neural Network'}</strong>
              <div>Accuracy: {(result.metrics[key].accuracy * 100).toFixed(2)}%</div>
              <div>Precision: {(result.metrics[key].precision * 100).toFixed(2)}%</div>
              <div>Recall: {(result.metrics[key].recall * 100).toFixed(2)}%</div>
              <div>F1 Score: {(result.metrics[key].f1_score * 100).toFixed(2)}%</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '2rem auto', padding: '2rem' }}>
      <h1>NetVision Beta Application</h1>

      <button
        type="button"
        onClick={onBack}
        style={{
          marginBottom: '1.5rem',
          padding: '0.75rem 1rem',
          borderRadius: '8px',
          border: '1px solid #00e5ff',
          background: 'rgba(0, 229, 255, 0.08)',
          color: '#00e5ff',
          cursor: 'pointer'
        }}
      >
        ← Retour à l'accueil
      </button>

      <div
        style={{
          padding: '1rem',
          marginBottom: '2rem',
          borderRadius: '8px',
          backgroundColor: apiStatus === 'connected' ? '#0d472b' : '#472b0d',
          color: apiStatus === 'connected' ? '#00ff88' : '#ffaa00',
          border: `1px solid ${apiStatus === 'connected' ? '#00ff88' : '#ffaa00'}`
        }}
      >
        API Status: <strong>{apiStatus === 'connected' ? '✓ Connected' : '✗ Disconnected'}</strong>
      </div>

      {error && (
        <div
          style={{
            padding: '1rem',
            marginBottom: '2rem',
            backgroundColor: '#472b2b',
            color: '#ff6b6b',
            border: '1px solid #ff6b6b',
            borderRadius: '8px'
          }}
        >
          Error: {error}
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h2>Manual Feature Prediction</h2>
        <form
          onSubmit={handlePredict}
          style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          <textarea
            value={features}
            onChange={(e) => setFeatures(e.target.value)}
            placeholder="Enter features as comma-separated numbers (e.g., 1.5, 2.3, 0.8)"
            style={{
              padding: '1rem',
              backgroundColor: '#1a1a2e',
              color: '#00ff88',
              border: '1px solid #00e5ff',
              borderRadius: '6px',
              fontFamily: 'monospace',
              minHeight: '120px'
            }}
          />
          <button
            type="submit"
            disabled={loading || apiStatus !== 'connected'}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#7b61ff',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: loading || apiStatus !== 'connected' ? 'not-allowed' : 'pointer',
              opacity: loading || apiStatus !== 'connected' ? 0.5 : 1,
              fontSize: '1rem'
            }}
          >
            {loading ? 'Analyzing...' : 'Predict'}
          </button>
        </form>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Upload PCAP File</h2>
        <input
          type="file"
          accept=".pcap,.pcapng"
          onChange={handleFileUpload}
          disabled={loading}
          style={{ marginBottom: '1rem', cursor: 'pointer' }}
        />
        {pcapFile && <p>Selected: {pcapFile.name}</p>}
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Upload CSV File</h2>
        <input
          type="file"
          accept=".csv"
          onChange={handleCsvUpload}
          disabled={loading}
          style={{ marginBottom: '1rem', cursor: 'pointer' }}
        />
        {csvFile && <p>Selected: {csvFile.name}</p>}
      </div>

      {result && (
        <div
          style={{
            padding: '1.5rem',
            backgroundColor: '#0d1f2d',
            border: '1px solid #00e5ff',
            borderRadius: '8px'
          }}
        >
          <h2>Result</h2>
          {renderSummary()}
          {renderMetrics()}
          <div style={{ marginTop: '1rem' }}>
            <h3>Raw response</h3>
            <pre
              style={{
                backgroundColor: '#1a1a2e',
                padding: '1rem',
                borderRadius: '6px',
                overflow: 'auto',
                color: '#00ff88'
              }}
            >
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

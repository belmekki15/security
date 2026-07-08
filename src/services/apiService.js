// API Service for NetVision backend
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const apiService = {
  // Health check
  async healthCheck() {
    try {
      const response = await fetch(`${API_URL}/health`);
      return await response.json();
    } catch (error) {
      console.error("Health check failed:", error);
      return { status: "error", models_loaded: {} };
    }
  },

  // Single prediction
  async predict(features, description = "Network traffic") {
    try {
      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          features,
          description
        })
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Prediction error:", error);
      throw error;
    }
  },

  // Batch predictions
  async batchPredict(requests) {
    try {
      const response = await fetch(`${API_URL}/batch-predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requests)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Batch prediction error:", error);
      throw error;
    }
  },

  // Upload and analyze PCAP file
  async analyzePcap(file) {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_URL}/analyze-pcap`, {
        method: "POST",
        body: formData
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("PCAP analysis error:", error);
      throw error;
    }
  },

  // Upload and analyze CSV file with RF and NN models
  async analyzeCsv(file) {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API_URL}/analyze-csv`, {
        method: "POST",
        body: formData
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("CSV analysis error:", error);
      throw error;
    }
  }
};

export default apiService;

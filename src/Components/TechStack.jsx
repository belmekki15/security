export default function TechStack() {
  return (
    <section id="tech" style={{ paddingTop: 0 }}>
      <div className="reveal">
        <div className="section-tag">Architecture Technique</div>
        <h2 className="section-title">Stack technologique</h2>
        <p className="section-sub">Construit sur des technologies open-source robustes et éprouvées dans des environnements de production.</p>
      </div>

      <div className="arch-grid reveal reveal-delay-1">
        <div className="arch-card">
          <div className="arch-label">COLLECTE</div>
          <div className="arch-name">Capture & Ingestion</div>
          <div className="arch-desc">Capture de trafic réseau en temps réel avec support des interfaces physiques et virtuelles, et import de PCAP historiques.</div>
          <div className="tech-chips">
            <span className="chip">Scapy</span>
            <span className="chip">libpcap</span>
            <span className="chip">CICFlowMeter</span>
            <span className="chip">tshark</span>
          </div>
        </div>
        <div className="arch-card">
          <div className="arch-label">TRAITEMENT</div>
          <div className="arch-name">Analyse & ML</div>
          <div className="arch-desc">Pipeline de machine learning pour la classification de trafic, détection d'anomalies et identification de patterns malveillants.</div>
          <div className="tech-chips">
            <span className="chip">scikit-learn</span>
            <span className="chip">pandas</span>
            <span className="chip">numpy</span>
            <span className="chip">XGBoost</span>
          </div>
        </div>
        <div className="arch-card">
          <div className="arch-label">VISUALISATION</div>
          <div className="arch-name">Interface & Dashboard</div>
          <div className="arch-desc">Dashboard interactif avec graphiques en temps réel, cartes topologiques et tableaux de bord configurables.</div>
          <div className="tech-chips">
            <span className="chip">React</span>
            <span className="chip">Plotly</span>
            <span className="chip">NetworkX</span>
            <span className="chip">Matplotlib</span>
          </div>
        </div>
        <div className="arch-card">
          <div className="arch-label">INFRASTRUCTURE</div>
          <div className="arch-name">Backend & Stockage</div>
          <div className="arch-desc">Architecture légère orientée fichiers pour la portabilité, avec support optionnel de bases de données pour les déploiements à grande échelle.</div>
          <div className="tech-chips">
            <span className="chip">Python 3.10+</span>
            <span className="chip">SQLite</span>
            <span className="chip">CSV/Parquet</span>
            <span className="chip">asyncio</span>
          </div>
        </div>
      </div>

      <div className="terminal reveal reveal-delay-2" style={{ marginTop: '3rem' }}>
        <div className="terminal-bar">
          <div className="dot dot-r"></div>
          <div className="dot dot-y"></div>
          <div className="dot dot-g"></div>
          <div className="terminal-title">netvision — analyse_reseau.py</div>
        </div>
        <div className="terminal-body">
          <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd">python netvision.py --interface eth0 --mode detect</span></div>
          <br />
          <div className="t-line"><span className="t-output">▶  Initialisation du moteur de capture...</span></div>
          <div className="t-line"><span className="t-output">▶  Chargement du modèle ML (RFC v2.3)...</span></div>
          <div className="t-line"><span className="t-success">✓  Interface eth0 détectée — 1Gbps</span></div>
          <div className="t-line"><span className="t-success">✓  Pipeline ML initialisé — 6 classificateurs actifs</span></div>
          <br />
          <div className="t-line"><span className="t-comment"># Capture en cours...</span></div>
          <div className="t-line"><span className="t-output">▶  Flux analysés : 1,247 | Anomalies : 3 | Alertes : 1</span></div>
          <div className="t-line"><span className="t-warn">⚠  [ALERTE] Scan de ports détecté — 192.168.1.45 → 10.0.0.0/24</span></div>
          <div className="t-line"><span className="t-success">✓  Dashboard disponible → http://localhost:8501</span></div>
          <div className="t-line"><span className="t-prompt">$</span><span className="t-cmd"> <span className="t-cursor"></span></span></div>
        </div>
      </div>
    </section>
  );
}
export default function Features() {
  return (
    <section id="features">
      <div>
        <div className="section-tag">Fonctionnalités</div>
        <h2 className="section-title">
          Un outil complet<br />pour votre réseau
        </h2>
        <p className="section-sub">
          De la capture de paquets à la détection d'intrusion, chaque couche de votre réseau analysée.
        </p>
      </div>
      <div className="features-grid reveal reveal-delay-1">
        <div className="feature-card">
          <div className="feature-icon c1">🔍</div>
          <div className="feature-title">Analyse de Trafic</div>
          <div className="feature-desc">Inspection profonde des paquets (DPI) avec classification automatique par protocole, source et comportement.</div>
          <span className="feature-badge badge-core">CORE</span>
        </div>

        <div className="feature-card">
          <div className="feature-icon c2">🧠</div>
          <div className="feature-title">Détection d'Anomalies</div>
          <div className="feature-desc">Modèles d'apprentissage automatique entraînés sur des patterns réseau pour identifier les comportements suspects.</div>
          <span className="feature-badge badge-new">ML</span>
        </div>

        <div className="feature-card">
          <div className="feature-icon c3">🗺️</div>
          <div className="feature-title">Cartographie Topologique</div>
          <div className="feature-desc">Visualisation dynamique de la topologie réseau avec détection automatique des équipements et des relations.</div>
          <span className="feature-badge badge-core">CORE</span>
        </div>

        <div className="feature-card">
          <div className="feature-icon c4">⚡</div>
          <div className="feature-title">Alertes Temps Réel</div>
          <div className="feature-desc">Système d'alertes configurable avec seuils personnalisés, escalades automatiques et notifications multi-canaux.</div>
          <span className="feature-badge badge-core">CORE</span>
        </div>

        <div className="feature-card">
          <div className="feature-icon c5">🛡️</div>
          <div className="feature-title">Détection d'Intrusions</div>
          <div className="feature-desc">Corrélation de signatures et comportements pour identifier scans de ports, tentatives de brute-force, et mouvements latéraux.</div>
          <span className="feature-badge badge-new">IDS</span>
        </div>

        <div className="feature-card">
          <div className="feature-icon c6">📊</div>
          <div className="feature-title">Dashboards Interactifs</div>
          <div className="feature-desc">Tableaux de bord personnalisables avec graphiques en temps réel, métriques agrégées et exports automatisés.</div>
          <span className="feature-badge badge-new">NEW</span>
        </div>
      </div>
    </section>
  );
}
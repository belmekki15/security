export default function Beta({ onLaunchBeta }) {
  return (
    <div className="beta-section" id="beta">
      <div className="beta-inner">
        <div className="reveal">
          <div className="beta-label">
            <div className="live-dot"></div>
            VERSION BETA DISPONIBLE
          </div>
          <h2 className="beta-title">Testez<br /><em>NetVision</em><br />dès maintenant</h2>
          <p className="beta-desc">
            L'interface beta interne vous permet d'accéder directement aux fonctionnalités de détection ML, aux visualisations réseau et aux prédictions en temps réel.
          </p>
          <button
            type="button"
            className="beta-cta"
            onClick={() => {
              if (typeof onLaunchBeta === "function") {
                onLaunchBeta();
              }
            }}
          >
            <span>Lancer la version beta</span>
            <span className="beta-cta-arrow">→</span>
          </button>
        </div>
        <div className="beta-right reveal reveal-delay-1">
          <div className="beta-card">
            <div className="beta-card-icon">⚡</div>
            <div>
              <div className="beta-card-title">Accès instantané</div>
              <div className="beta-card-desc">Aucune installation requise. Lancez l'analyse directement depuis votre navigateur avec l'interface beta intégrée.</div>
            </div>
          </div>
          <div className="beta-card">
            <div className="beta-card-icon">📁</div>
            <div>
              <div className="beta-card-title">Import PCAP</div>
              <div className="beta-card-desc">Téléchargez vos captures réseau existantes pour une analyse immédiate avec les modèles ML.</div>
            </div>
          </div>
          <div className="beta-card">
            <div className="beta-card-icon">🔒</div>
            <div>
              <div className="beta-card-title">Données privées</div>
              <div className="beta-card-desc">Vos fichiers de capture sont traités localement et ne sont jamais stockés sur nos serveurs.</div>
            </div>
          </div>
          <div className="beta-card">
            <div className="beta-card-icon">💬</div>
            <div>
              <div className="beta-card-title">Feedback bienvenu</div>
              <div className="beta-card-desc">Version beta active — remontez vos bugs et suggestions pour améliorer l'outil rapidement.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function HowItWorks() {
  return (
    <section id="how" style={{ paddingTop: 0 }}>
      <div className="reveal">
        <div className="section-tag">Comment ça marche</div>
        <h2 className="section-title">Pipeline de traitement<br />en 4 étapes</h2>
      </div>

      <div className="steps-container reveal reveal-delay-1">
        <div className="steps-list">
          <div className="step">
            <div className="step-num">01</div>
            <div className="step-content">
              <div className="step-title">Capture & Ingestion</div>
              <div className="step-desc">Capture passive du trafic via interfaces réseau ou import de fichiers PCAP. Support libpcap, WinPcap et AF_PACKET.</div>
            </div>
          </div>

          <div className="step">
            <div className="step-num">02</div>
            <div className="step-content">
              <div className="step-title">Extraction de Features</div>
              <div className="step-desc">Extraction automatique de 80+ features par flux : durée, volume, protocoles, TTL, flags TCP, entropie des payloads.</div>
            </div>
          </div>

          <div className="step">
            <div className="step-num">03</div>
            <div className="step-content">
              <div className="step-title">Analyse & Classification</div>
              <div className="step-desc">Pipeline ML avec Random Forest, Isolation Forest et autoencodeurs pour la détection supervisée et non-supervisée.</div>
            </div>
          </div>

          <div className="step">
            <div className="step-num">04</div>
            <div className="step-content">
              <div className="step-title">Visualisation & Rapport</div>
              <div className="step-desc">Résultats affichés en temps réel sur le dashboard web avec export CSV/JSON et rapports PDF automatiques.</div>
            </div>
          </div>
        </div>

        <div className="steps-visual">
          <div className="network-viz">
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }} xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="eg1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00e5ff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#00e5ff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="eg2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7b61ff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#7b61ff" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#7b61ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="140" y1="140" x2="55" y2="40" stroke="url(#eg1)" strokeWidth="1.5" className="edge-anim" />
              <line x1="140" y1="140" x2="195" y2="28" stroke="url(#eg2)" strokeWidth="1.5" className="edge-anim" style={{ animationDelay: '0.3s' }} />
              <line x1="140" y1="140" x2="28" y2="200" stroke="url(#eg1)" strokeWidth="1.5" className="edge-anim" style={{ animationDelay: '0.7s' }} />
              <line x1="140" y1="140" x2="210" y2="225" stroke="url(#eg2)" strokeWidth="1.5" className="edge-anim" style={{ animationDelay: '1s' }} />
              <line x1="140" y1="140" x2="248" y2="100" stroke="url(#eg1)" strokeWidth="1.5" className="edge-anim" style={{ animationDelay: '1.4s' }} />
              <line x1="55" y1="40" x2="195" y2="28" stroke="url(#eg1)" strokeWidth="0.8" opacity="0.2" />
              <line x1="28" y1="200" x2="210" y2="225" stroke="url(#eg2)" strokeWidth="0.8" opacity="0.2" />
            </svg>
            <div className="node node-main">HUB</div>
            <div className="node node-a">SRV-A</div>
            <div className="node node-b">WEB</div>
            <div className="node node-c">DB</div>
            <div className="node node-d">END</div>
            <div className="node node-e">API</div>
          </div>
        </div>
      </div>
    </section>
  );
}
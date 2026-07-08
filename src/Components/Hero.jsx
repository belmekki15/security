export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-tag">⬡ Analyse de Réseau Intelligente</div>

      <h1 className="hero-title">
        Visualisez votre<br />
        <span className="line2">Infrastructure</span>
      </h1>

      <p className="hero-sub">
        Détection d'anomalies, cartographie topologique et analyse de flux en
        temps réel — propulsé par le machine learning et deep learning.
      </p>

      <div className="hero-cta">
        <a href="#beta" className="btn-primary">
          <span>Tester la Beta</span>
          <span>→</span>
        </a>
        <a href="#features" className="btn-ghost">
          <span>En savoir plus</span>
        </a>
      </div>

      <div className="hero-scroll">
        <div className="scroll-line"></div>
      </div>
    </section>
  );
}
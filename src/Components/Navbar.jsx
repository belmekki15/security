export default function Navbar() {
  return (
    <nav>
      <div className="nav-inner">
        <div className="logo">
          <div className="logo-dot"></div>
          Net<span>Vision</span>
        </div>

        <ul>
          <li><a href="#features">Fonctionnalités</a></li>
          <li><a href="#how">Architecture</a></li>
          <li><a href="#tech">Stack</a></li>
          <li><a href="#beta">Beta</a></li>
        </ul>

        <div className="nav-badge">v0.1-beta</div>
      </div>
    </nav>
  );
}
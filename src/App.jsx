import { useState, useEffect } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Stats from "./Components/Stats";
import Features from "./Components/Features";
import HowItWorks from "./Components/HowItWorks";
import TechStack from "./Components/TechStack";
import Beta from "./Components/Beta";
import BetaApp from "./Components/BetaApp";
import Footer from "./Components/Footer";
import Cursor from "./Components/Cursor";
import BackgroundCanvas from "./Components/BackgroundCanvas";

export default function App() {
  const [view, setView] = useState(window.location.hash === "#beta" ? "beta" : "home");

  useEffect(() => {
    const onHashChange = () => {
      setView(window.location.hash === "#beta" ? "beta" : "home");
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleLaunchBeta = () => {
    window.location.hash = "#beta";
  };

  const handleBack = () => {
    window.location.hash = "";
  };

  if (view === "beta") {
    return (
      <>
        <Cursor />
        <BackgroundCanvas />
        <BetaApp onBack={handleBack} />
      </>
    );
  }

  return (
    <>
      {/* Background + Effects */}
      <Cursor />
      <BackgroundCanvas />

      {/* NAV */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <TechStack />
        <Beta onLaunchBeta={handleLaunchBeta} />
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
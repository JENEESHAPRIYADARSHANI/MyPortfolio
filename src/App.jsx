import { useState } from "react";
import ReactGA from "react-ga4";
import "./index.css";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import { Experience } from "./components/sections/Experience";
import { Accademics } from "./components/sections/Accademics";
import { Projects } from "./components/sections/Projects";
import { Certificate } from "./components/sections/Certificate";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/Footer";

// Google Analytics
ReactGA.initialize("G-MWVR9K73RB");
ReactGA.send("pageview");

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
      <div
        className={`relative min-h-screen overflow-x-hidden bg-ink text-gray-200 transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Ambient background */}
        <div className="pointer-events-none fixed inset-0 -z-0">
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]" />
          <div className="absolute top-[60%] -right-40 h-[400px] w-[400px] rounded-full bg-accent-2/10 blur-[120px]" />
        </div>

        <div className="relative z-10">
          <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <main>
            <Home />
            <About />
            <Experience />
            <Accademics />
            <Projects />
            <Certificate />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;

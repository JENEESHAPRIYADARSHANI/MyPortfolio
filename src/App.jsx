import { useState } from "react";
import ReactGA from "react-ga4";
import "./index.css";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Footer } from "./components/Footer";
import { Home } from "./components/sections/Home";
import { Services } from "./components/sections/Services";
import { Experience } from "./components/sections/Experience";
import { Projects } from "./components/sections/Projects";
import { Research } from "./components/sections/Research";
import { Accademics } from "./components/sections/Accademics";
import { About } from "./components/sections/About";
import { Certificate } from "./components/sections/Certificate";
import { Contact } from "./components/sections/Contact";

// Google Analytics
ReactGA.initialize("G-MWVR9K73RB");
ReactGA.send("pageview");

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-fg">
      <div className="page-glow pointer-events-none absolute inset-x-0 top-0 h-[1400px]" />
      <div className="relative">
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <main>
          <Home />
          <Services />
          <Experience />
          <Projects />
          <Research />
          <Accademics />
          <Certificate />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;

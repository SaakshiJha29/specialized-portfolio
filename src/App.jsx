import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Loader from "./components/Loader";
import FloatingElements from "./components/FloatingElements";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Training from "./components/Training";
import Education from "./components/Education";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ScrollProgressBar, CustomCursor } from "./components/InteractiveElements";
import LightRays from "./components/LightRays";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    // ThemeProvider wraps the entire app to provide dark/light mode context globally
    <ThemeProvider>
      {/* Initial loading animation before displaying the portfolio */}
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          {/* Main Features & Interactive global UI elements */}
          <CustomCursor />
          <ScrollProgressBar />

          {/* LightRays Global Background */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <LightRays
              raysColor="#8b5cf6"
              className="w-full h-full pointer-events-auto"
            />
          </div>

          <FloatingElements />
          
          {/* Navigation Bar */}
          <Navbar />

          {/* Core Portfolio Content Sections */}
          {/* Note: The 'relative z-10' class ensures main content sits above background floating elements */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certifications />
            <Achievements />
            <Training />
            <Education />
            <Contact />
          </main>

          {/* Footer containing social links and quick links */}
          <Footer />
        </>
      )}
    </ThemeProvider>
  );
}

export default App;

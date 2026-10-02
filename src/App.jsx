import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Certificates from "./components/sections/Certificates";
import Education from "./components/sections/Education";
import GitHubSection from "./components/sections/GitHubSection";
import Contact from "./components/sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-base-950">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Education />
        <GitHubSection />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

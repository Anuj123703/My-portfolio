import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutEducation from "./components/AboutEducation";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Extras from "./components/Extras";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <div className="bg-primary">
      <Navbar />
      <Hero />
      <AboutEducation />
      <Experience />
      <Skills />
      <Projects />
      <Extras />
      <Footer />
    </div>
  );
}

export default App;
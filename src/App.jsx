import { Routes, Route } from 'react-router-dom';
import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import ShowcaseSection from "./sections/ShowcaseSection";
import FeatureCards from "./sections/FeatureCards";
import Navbar from "./components/NavBar";
import AiChatbot from "./components/AiChatbot";
import Skills from "./components/Skills";
import ProjectDetail from "./ProjectDetail";

const Home = () => (
  <>
    <Navbar />
    <Hero />
    <ShowcaseSection />
    <FeatureCards />
    <AiChatbot/>
    <Skills/>
    <Contact />
    <Footer />
  </>
);

const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/project/:projectId" element={<ProjectDetail />} />
  </Routes>
);

export default App;

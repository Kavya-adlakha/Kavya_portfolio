import Navbar from "./components/Navbar";

import Home from "./sections/Home";
import Projects from "./sections/Projects";
import Certificates from "./sections/Certificates";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 min-h-screen">
      <Navbar />
      <main className="pt-20 font-sans">
        <Home />
        <Projects />
        <Certificates />
        <Skills />
        <About />
        <Contact />
      </main>
    </div>
  );
}

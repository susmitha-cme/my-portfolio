import Navbar from './components/Navbar';
import Hero from './components/Hero';

import {
  About,
  Skills,
  Projects,
  Education,
  Certifications,
  Contact
} from './components/Sections';

import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Susmitha Bojanapu.
          Built with React.
        </p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
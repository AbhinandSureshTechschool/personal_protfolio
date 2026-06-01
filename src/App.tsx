import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingBlobs from './components/ui/FloatingBlobs';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Training from './components/sections/Training';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030508] noise">
      <FloatingBlobs />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Training />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

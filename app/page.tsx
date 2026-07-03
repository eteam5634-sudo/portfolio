import AnimatedCursor from "@/components/AnimatedCursor";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Experience from "@/sections/Experience";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import Services from "@/sections/Services";
import TechStack from "@/sections/TechStack";
import Testimonials from "@/sections/Testimonials";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <AnimatedCursor />
      <ParticleBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Services />
        <Projects />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

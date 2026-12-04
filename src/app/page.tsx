import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import CodingProfiles from "@/components/CodingProfiles";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TechStack />
        <CodingProfiles />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-line py-6 text-center text-sm text-mute">
        © 2026 Sabbir Hossain. Built with Next.js &amp; Redis.
      </footer>
    </>
  );
}

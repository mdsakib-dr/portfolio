import CursorTrail from "@/components/CursorTrail";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Research from "@/components/Research";
import Work from "@/components/Work";
import Gallery from "@/components/Gallery";
import Skills from "@/components/Skills";
import Credentials from "@/components/Credentials";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <main id="main">
      <Nav />
      <Hero />
      <Research />
      <Work />
      <Gallery />
      <Skills />
      <Credentials />
      <About />
      <Contact />
      <CursorTrail />
    </main>
  );
}

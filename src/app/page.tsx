import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import DigitalTwinChat from "@/components/DigitalTwinChat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Portfolio />
      </main>
      <Footer />
      <DigitalTwinChat />
    </>
  );
}

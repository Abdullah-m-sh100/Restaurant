import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Pricing from "./components/Pricing/Pricing";
import Beer from "./components/Beer/Beer";
import Menu from "./components/Menu/Menu";
import BeerSection from "./components/Beer_section/Beer_section";
import Bread from "./components/Bread/Bread";
import BreadSection from "./components/Bread_section/Bread_section";
import Featured from "./components/Featured/Featured";
import FeaturedSection from "./components/Featured_section/Featured_section";
import Reservati from "./components/Reservati/Reservati";
import ReservatiSection from "./components/Reservati_section/Reservati_section";
import Contact from "./components/Contact/Contact";
import ContactForm from "./components/Contact_form/Contact_form";
import Footer from "./components/Footer/Footer";

// Fades elements in once as they scroll into view (see [data-reveal] in index.css)
function useScrollReveal() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function App() {
  useScrollReveal();
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pricing />
        <Menu />
        <Beer />
        <BeerSection />
        <Bread />
        <BreadSection />
        <Featured />
        <FeaturedSection />
        <Reservati />
        <ReservatiSection />
        <Contact />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;

import "./App.css";
import Navbar from "./components/navbar/navbar";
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

function App() {
  return (
    <>
      <Navbar />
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
      <Footer />
    </>
  );
}

export default App;

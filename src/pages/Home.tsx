import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import Features from "../components/sections/Features";
import Benefits from "../components/sections/Benefits";
import UseCases from "../components/sections/UseCases";
import CTA from "../components/sections/CTA";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Benefits />
      <UseCases />
      <CTA />
      <Footer />
    </>
  );
};

export default Home;

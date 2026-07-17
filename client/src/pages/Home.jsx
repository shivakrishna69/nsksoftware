import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import ServicesAccordion from "../components/ServicesAccordion";
import ProjectsCarousel from "../components/ProjectsCarousel";
import Faq from "../components/Faq";
import CtaBanner from "../components/CtaBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="container">
        <Stats />
      </div>
      <WhyChooseUs />
      <Testimonials />
      <ServicesAccordion />
      <ProjectsCarousel />
      <Faq />
      <CtaBanner />
    </>
  );
}

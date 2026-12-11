import Hero from "../components/Home/Hero";
import About from "../components/Home/About";
import Services from "../components/Home/Services";
import PreviousJobs from "../components/Home/PreviousJobs";
import Testimonials from "../components/Home/Testimionials";
import Partners from "../components/Home/Partners";

export default function Home() {
  return (
    <section>
      <Hero />
      <About />
      <Services />
      <PreviousJobs />
      <Testimonials />
      <Partners />
    </section>
  );
}

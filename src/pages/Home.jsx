import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import Story from '../components/home/Story';
import Timeline from '../components/home/Timeline';
import Services from '../components/home/Services';
import Fleet from '../components/home/Fleet';
import Pilgrimage from '../components/home/Pilgrimage';
import Testimonials from '../components/home/Testimonials';
import CTA from '../components/home/CTA';

// Home — assembles homepage sections in scroll order
const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Timeline />
        <Services />
        <Fleet />
        <Pilgrimage />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default Home;

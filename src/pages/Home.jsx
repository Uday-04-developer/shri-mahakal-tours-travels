import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/home/Hero';
import Journey from '../components/home/Journey';
import Stats from '../components/home/Stats';
import Experiences from '../components/home/Experiences';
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
        <Journey />
        <Stats />
        <Experiences />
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

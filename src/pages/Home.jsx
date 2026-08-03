import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollCar from '../components/layout/ScrollCar';
import Hero from '../components/home/Hero';
import Journey from '../components/home/Journey';
import Stats from '../components/home/Stats';
import Trust from '../components/home/Trust';
import Stories from '../components/home/Stories';
import Destinations from '../components/home/Destinations';
import Testimonials from '../components/home/Testimonials';
import Services from '../components/home/Services';
import Fleet from '../components/home/Fleet';
import Pilgrimage from '../components/home/Pilgrimage';
import CTA from '../components/home/CTA';

// Home — assembles homepage sections in scroll order
const Home = () => {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <ScrollCar />
      <main id="main-content">
        <Hero />
        <Journey />
        <Stats />
        <Trust />
        <Stories />
        <Destinations />
        <Testimonials />
        <Services />
        <Fleet />
        <Pilgrimage />
        <CTA />
      </main>
      <Footer />
    </>
  );
};

export default Home;

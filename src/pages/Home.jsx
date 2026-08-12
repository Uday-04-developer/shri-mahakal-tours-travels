import ScrollCar from '../components/layout/ScrollCar';
import Hero from '../components/home/Hero';
import Journey from '../components/home/Journey';
import Stats from '../components/home/Stats';
import Trust from '../components/home/Trust';
import LocalIntro from '../components/home/LocalIntro';
import Stories from '../components/home/Stories';
import Destinations from '../components/home/Destinations';
import Testimonials from '../components/home/Testimonials';
import Services from '../components/home/Services';
import Fleet from '../components/home/Fleet';
import Pilgrimage from '../components/home/Pilgrimage';
import CTA from '../components/home/CTA';
import Seo from '../components/seo/Seo';
import JsonLd from '../components/seo/JsonLd';
import { DEFAULT_DESCRIPTION } from '../config/site';
import { buildPageGraph } from '../seo/jsonLd';

const homeJsonLd = buildPageGraph({
  breadcrumbs: [{ name: 'Home', path: '/' }],
});

const Home = () => {
  return (
    <>
      <Seo
        title="Taxi & Cab Service in Sehore"
        description={DEFAULT_DESCRIPTION}
        path="/"
      />
      <JsonLd data={homeJsonLd} />
      <ScrollCar />
      <main id="main-content">
        <Hero />
        <Journey />
        <Stats />
        <Trust />
        <LocalIntro />
        <Stories />
        <Destinations />
        <Testimonials />
        <Services />
        <Fleet />
        <Pilgrimage />
        <CTA />
      </main>
    </>
  );
};

export default Home;

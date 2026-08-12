import { Link } from 'react-router-dom';
import './LocalIntro.css';

const journeys = [
  {
    to: '/locations/sehore',
    label: 'Taxi in Sehore',
    detail: 'Local pickups from the bus stand and homes across town.',
  },
  {
    to: '/routes',
    label: 'Outstation routes',
    detail: 'Bhopal, Indore, Ujjain, and Omkareshwar — planned as real road days.',
  },
  {
    to: '/destinations',
    label: 'Destinations',
    detail: 'Pilgrimage towns and city journeys we actually drive.',
  },
  {
    to: '/contact',
    label: 'Book a cab',
    detail: 'Share the date, pin, and group size. We confirm the vehicle.',
  },
];

const LocalIntro = () => (
  <section className="localIntro" aria-labelledby="local-intro-heading">
    <div className="localIntro__layout">
      <div className="localIntro__intro">
        <p className="localIntro__eyebrow">From Sehore</p>
        <h2 id="local-intro-heading">The road, looked after.</h2>
        <p className="localIntro__lead">
          Chauffeur-driven cars for local trips, outstation travel, airport and railway
          transfers, and pilgrimage days. One office opposite Sehore Bus Stand — not a
          chain of city counters.
        </p>
      </div>

      <ul className="localIntro__list">
        {journeys.map((item) => (
          <li key={item.to}>
            <Link className="localIntro__item" to={item.to}>
              <span className="localIntro__itemLabel">{item.label}</span>
              <span className="localIntro__itemDetail">{item.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default LocalIntro;

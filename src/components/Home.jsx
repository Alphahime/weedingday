// src/components/Home.jsx
import './Home.css';

import Hero from './Hero';
import Countdown from './Countdown';
import Details from './Details';
import Location from './Location';
import RSVP from './RSVP';
import Footer from './Footer';

export default function Home() {
  return (
    <main className="home">
      <Hero />
      <Countdown />
      <Details />
      <Location />
      <RSVP />
      <Footer />
    </main>
  );
}
import './App.css';
import Hero from './components/Hero';
import Countdown from './components/Countdown';
import Details from './components/Details';
import Location from './components/Location';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Hero />
      <Countdown />
      <Details />
      <Location />
      <RSVP />
      <Footer />
    </>
  );
}
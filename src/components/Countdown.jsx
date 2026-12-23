import { useState, useEffect } from 'react';
import './Countdown.css';
import { FaClock } from 'react-icons/fa';
import { GiRing } from 'react-icons/gi';
import backgroundImage from '../assets/images/imagedefond.avif';

// Date cible : 02 janvier 2027 à 19h00 (heure de Dakar)
const TARGET_DATE = new Date('2027-01-02T19:00:00');

function getTimeLeft() {
  const now = new Date();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Jours', value: timeLeft.days },
    { label: 'Heures', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Secondes', value: timeLeft.seconds },
  ];

  return (
    <section
      className="countdown"
      id="countdown"
      style={{ '--countdown-bg': `url(${backgroundImage})` }}
    >
      {/* Overlay pour lisibilité */}
      <div className="countdown__overlay" aria-hidden="true"></div>

      {/* Ornements décoratifs */}
      <div className="countdown__ornament countdown__ornament--left" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="countdown__ornament countdown__ornament--right" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="countdown__container">
        {/* En-tête */}
        <div className="countdown__header">
          <div className="countdown__icon-wrapper">
            <GiRing className="countdown__icon" />
          </div>
          <p className="countdown__eyebrow">Plus que</p>
          <h2 className="countdown__title">
            {timeLeft.isPast
              ? 'Le grand jour est arrivé !'
              : 'avant le grand jour'}
          </h2>
          <div className="countdown__divider">
            <span></span>
            <span className="countdown__divider-dot"></span>
            <span></span>
          </div>
        </div>

        {/* Compteur */}
        {!timeLeft.isPast && (
          <div className="countdown__grid">
            {units.map((unit, index) => (
              <div
                className="countdown__card"
                key={unit.label}
                style={{ '--delay': `${index * 0.12}s` }}
              >
                <div className="countdown__card-shine" aria-hidden="true"></div>
                <span className="countdown__value">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="countdown__label">{unit.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Date cible */}
        <div className="countdown__footer">
          <FaClock className="countdown__footer-icon" />
          <p className="countdown__date">02 Janvier 2027 — 19h00</p>
        </div>
      </div>
    </section>
  );
}
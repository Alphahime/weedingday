import './Details.css';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { GiRing, GiChampagneCork } from 'react-icons/gi';
import backgroundImage from '../assets/images/imagedefond.avif';

const details = [
  {
    icon: <FaCalendarAlt />,
    label: 'Date',
    value: '02 Janvier 2027',
    sub: 'Samedi',
  },
  {
    icon: <FaClock />,
    label: 'Heure',
    value: '19h00',
    sub: 'Réception',
  },
  {
    icon: <FaMapMarkerAlt />,
    label: 'Lieu',
    value: 'Salle Niki Nanka',
    sub: 'Bima, Hann Bel-Air',
  },
];

export default function Details() {
  return (
    <section
      className="details"
      id="details"
      style={{ '--details-bg': `url(${backgroundImage})` }}
    >
      {/* Overlay pour lisibilité */}
      <div className="details__overlay" aria-hidden="true"></div>

      {/* Ornements décoratifs */}
      <div className="details__ornament details__ornament--left" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="details__ornament details__ornament--right" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="details__container">
        {/* En-tête */}
        <div className="details__header">
          <div className="details__icon-wrapper">
            <GiRing className="details__header-icon" />
          </div>
          <p className="details__eyebrow">Les détails</p>
          <h2 className="details__title">Le grand jour</h2>
          <div className="details__divider">
            <span></span>
            <span className="details__divider-dot"></span>
            <span></span>
          </div>
        </div>

        {/* Cartes */}
        <div className="details__grid">
          {details.map((item, index) => (
            <article
              className="details__card"
              key={item.label}
              style={{ '--delay': `${index * 0.15}s` }}
            >
              <div className="details__card-shine" aria-hidden="true"></div>
              <div className="details__card-icon">{item.icon}</div>
              <p className="details__card-label">{item.label}</p>
              <h3 className="details__card-value">{item.value}</h3>
              <p className="details__card-sub">{item.sub}</p>
            </article>
          ))}
        </div>

        {/* Note de bas de section */}
        <div className="details__note-wrapper">
          <GiChampagneCork className="details__note-icon" />
          <p className="details__note">
            Nous serions honorés de votre présence pour célébrer ce moment
            inoubliable à nos côtés.
          </p>
        </div>
      </div>
    </section>
  );
}
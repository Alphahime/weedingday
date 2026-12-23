import './Hero.css';
import { FaHeart, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { GiRing } from 'react-icons/gi';
import heroImage from '../assets/images/mariagebadarafatou.jfif';
import Flowers from './Flowers';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* 🌸 Pluie de pétales — limitée au Hero */}
      <Flowers />

      {/* Image de fond avec overlay */}
      <div className="hero__background">
        <img
          src={heroImage}
          alt="Alioune Badara et Fatou"
          className="hero__image"
        />
        <div className="hero__overlay"></div>
      </div>

      {/* Contenu principal */}
      <div className="hero__content">
        <p className="hero__eyebrow">
          <GiRing className="hero__icon" />
          Nous nous marions
          <GiRing className="hero__icon" />
        </p>

        <h1 className="hero__names">
          <span className="hero__name script-title">Alioune Badara</span>
          <span className="hero__ampersand">&</span>
          <span className="hero__name script-title">Fatou</span>
        </h1>

        <div className="hero__divider">
          <span></span>
          <FaHeart className="hero__heart" />
          <span></span>
        </div>

        <div className="hero__meta">
          <div className="hero__meta-item">
            <FaCalendarAlt className="hero__meta-icon" />
            <span>02 Janvier 2027</span>
          </div>
          <div className="hero__meta-separator">•</div>
          <div className="hero__meta-item">
            <FaMapMarkerAlt className="hero__meta-icon" />
            <span>Salle Niki Nanka, Bima</span>
          </div>
        </div>

        <a href="#details" className="hero__cta">
          Découvrir les détails
        </a>
      </div>

      {/* Indicateur de scroll */}
      <div className="hero__scroll">
        <span className="hero__scroll-text">Défiler</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}
import './Footer.css';
import { FaHeart, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { GiRing, GiChampagneCork } from 'react-icons/gi';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      {/* Motif décoratif en haut */}
      <div className="footer__top">
        <div className="footer__ornament">
          <span></span>
          <GiRing className="footer__ornament-icon" />
          <span></span>
        </div>
      </div>

      <div className="footer__container">
        {/* Noms */}
        <div className="footer__names">
          <span className="footer__name script-title">Alioune Badara</span>
          <span className="footer__ampersand">&</span>
          <span className="footer__name script-title">Fatou</span>
        </div>

        {/* Date + Lieu */}
        <div className="footer__meta">
          <div className="footer__meta-item">
            <FaCalendarAlt className="footer__meta-icon" />
            <span>02 Janvier 2027</span>
          </div>
          <span className="footer__meta-dot">•</span>
          <div className="footer__meta-item">
            <FaMapMarkerAlt className="footer__meta-icon" />
            <span>Bima, Dakar</span>
          </div>
        </div>

        {/* Message de remerciement */}
        <p className="footer__message">
          Merci de partager avec nous ce moment inoubliable.
          <br />
          Votre présence est notre plus beau cadeau.
        </p>

        {/* Cœur battant */}
        <div className="footer__heart-wrapper">
          <FaHeart className="footer__heart" />
        </div>

        {/* Coupe de champagne */}
        <GiChampagneCork className="footer__champagne" />

        {/* Copyright */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {year} — Alioune Badara & Fatou
          </p>
          <p className="footer__credit">
            Fait avec <FaHeart className="footer__credit-heart" /> pour notre
            grand jour
          </p>
        </div>
      </div>
    </footer>
  );
}
import './Location.css';
import { FaMapMarkerAlt, FaDirections, FaExternalLinkAlt } from 'react-icons/fa';
import { GiPositionMarker } from 'react-icons/gi';
import backgroundImage from '../assets/images/imagedefond.avif';

// Coordonnées GPS de la salle (Bima, Hann Bel-Air, Dakar)
const LAT = 14.702742576599121;
const LNG = -17.42108726501465;

// URLs
const MAPS_LINK = `https://maps.google.com/maps/search/Bima/@${LAT},${LNG},17z?hl=fr`;
const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`;

// URL d'intégration (iframe) — sans clé API
const EMBED_URL = `https://www.google.com/maps?q=${LAT},${LNG}&z=17&hl=fr&output=embed`;

export default function Location() {
  return (
    <section
      className="location"
      id="location"
      style={{ '--location-bg': `url(${backgroundImage})` }}
    >
      {/* Overlay pour lisibilité */}
      <div className="location__overlay" aria-hidden="true"></div>

      {/* Ornements décoratifs */}
      <div className="location__ornament location__ornament--left" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="location__ornament location__ornament--right" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="location__container">
        {/* En-tête */}
        <div className="location__header">
          <div className="location__icon-wrapper">
            <GiPositionMarker className="location__header-icon" />
          </div>
          <p className="location__eyebrow">Comment nous trouver</p>
          <h2 className="location__title">Lieu de la réception</h2>
          <div className="location__divider">
            <span></span>
            <span className="location__divider-dot"></span>
            <span></span>
          </div>
        </div>

        {/* Contenu : carte + infos */}
        <div className="location__content">
          {/* Carte Google Maps */}
          <div className="location__map-wrapper">
            <div className="location__map-frame">
              <iframe
                title="Localisation Salle Niki Nanka - Bima, Dakar"
                src={EMBED_URL}
                className="location__map"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Infos + boutons */}
          <div className="location__info">
            <div className="location__info-card">
              <div className="location__info-card-shine" aria-hidden="true"></div>
              <div className="location__info-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="location__info-text">
                <p className="location__info-label">Adresse</p>
                <h3 className="location__info-title">Salle Niki Nanka</h3>
                <p className="location__info-address">
                  Chemin de l'Hydrobase, Commune de Hann Bel-Air,
                  <br />
                  2084, Région de Dakar, Sénégal
                </p>
                <p className="location__info-place">Bima — Dakar</p>
              </div>
            </div>

            {/* Boutons */}
            <div className="location__actions">
              <a
                href={DIRECTIONS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="location__btn location__btn--primary"
              >
                <FaDirections className="location__btn-icon" />
                Obtenir l'itinéraire
              </a>

              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="location__btn location__btn--secondary"
              >
                <FaExternalLinkAlt className="location__btn-icon" />
                Ouvrir dans Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
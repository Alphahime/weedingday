import { useState } from 'react';
import './RSVP.css';
import {
  FaUser,
  FaUsers,
  FaEnvelope,
  FaPaperPlane,
  FaCheckCircle,
  FaHeart,
  FaWhatsapp,
} from 'react-icons/fa';
import { GiEnvelope, GiChampagneCork } from 'react-icons/gi';

// 📱 Numéro WhatsApp du gestionnaire (format international, sans + ni espaces)
const WHATSAPP_NUMBER = '41779225600';

export default function RSVP() {
  const [form, setForm] = useState({
    name: '',
    guests: '1',
    attending: 'yes',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  // Construit le message WhatsApp
  const buildWhatsAppMessage = () => {
    const presence =
      form.attending === 'yes' ? '✅ Oui, avec joie' : '❌ Non, malheureusement';
    const guestsLabel =
      form.guests === '1' ? '1 personne' : `${form.guests} personnes`;

    return (
      `💌 *Nouvelle réponse RSVP — Mariage Alioune Badara & Fatou*\n\n` +
      `👤 *Nom :* ${form.name}\n` +
      `👥 *Personnes :* ${guestsLabel}\n` +
      `🎯 *Présence :* ${presence}\n` +
      (form.message ? `\n💬 *Message :*\n${form.message}` : '')
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError('Merci de renseigner votre nom.');
      return;
    }

    // 📱 Ouvre WhatsApp avec le message pré-rempli
    const message = buildWhatsAppMessage();
    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', guests: '1', attending: 'yes', message: '' });
    setSubmitted(false);
  };

  return (
    <section className="rsvp" id="rsvp">
      {/* Ornements décoratifs en fond */}
      <div className="rsvp__ornament rsvp__ornament--left" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div className="rsvp__ornament rsvp__ornament--right" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className="rsvp__container">
        {/* En-tête */}
        <div className="rsvp__header">
          <div className="rsvp__icon-wrapper">
            <GiEnvelope className="rsvp__header-icon" />
          </div>
          <p className="rsvp__eyebrow">Confirmation</p>
          <h2 className="rsvp__title">Serez-vous présent ?</h2>
          <div className="rsvp__divider">
            <span></span>
            <span className="rsvp__divider-dot"></span>
            <span></span>
          </div>
          <p className="rsvp__subtitle">
            Merci de nous confirmer votre présence avant le 20 décembre 2026.
          </p>
        </div>

        {/* Formulaire ou message de succès */}
        <div className="rsvp__card">
          {!submitted ? (
            <form className="rsvp__form" onSubmit={handleSubmit} noValidate>
              {/* Nom */}
              <div className="rsvp__field">
                <label htmlFor="name" className="rsvp__label">
                  <FaUser className="rsvp__label-icon" />
                  Nom complet
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="rsvp__input"
                  placeholder="Ex : Aminata Diallo"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>

              {/* Nombre d'invités */}
              <div className="rsvp__field">
                <label htmlFor="guests" className="rsvp__label">
                  <FaUsers className="rsvp__label-icon" />
                  Nombre de personnes
                </label>
                <select
                  id="guests"
                  name="guests"
                  className="rsvp__input rsvp__select"
                  value={form.guests}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'personne' : 'personnes'}
                    </option>
                  ))}
                  <option value="6+">6 ou plus</option>
                </select>
              </div>

              {/* Présence */}
              <div className="rsvp__field rsvp__field--full">
                <span className="rsvp__label">
                  <FaEnvelope className="rsvp__label-icon" />
                  Présence
                </span>
                <div className="rsvp__radio-group">
                  <label
                    className={`rsvp__radio ${
                      form.attending === 'yes' ? 'rsvp__radio--active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={form.attending === 'yes'}
                      onChange={handleChange}
                    />
                    <span>Oui, avec joie</span>
                  </label>
                  <label
                    className={`rsvp__radio ${
                      form.attending === 'no' ? 'rsvp__radio--active' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={form.attending === 'no'}
                      onChange={handleChange}
                    />
                    <span>Non, malheureusement</span>
                  </label>
                </div>
              </div>

              {/* Message */}
              <div className="rsvp__field rsvp__field--full">
                <label htmlFor="message" className="rsvp__label">
                  <FaEnvelope className="rsvp__label-icon" />
                  Un mot pour les mariés (optionnel)
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="rsvp__input rsvp__textarea"
                  placeholder="Votre message..."
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Erreur */}
              {error && (
                <p className="rsvp__error" role="alert">
                  {error}
                </p>
              )}

              {/* Bouton */}
              <div className="rsvp__submit-wrapper">
                <button type="submit" className="rsvp__submit">
                  <FaWhatsapp className="rsvp__submit-icon" />
                  Envoyer via WhatsApp
                </button>
              </div>
            </form>
          ) : (
            <div className="rsvp__success">
              <FaCheckCircle className="rsvp__success-icon" />
              <h3 className="rsvp__success-title">Merci {form.name} !</h3>
              <p className="rsvp__success-text">
                {form.attending === 'yes'
                  ? `Votre présence est bien notée pour ${form.guests} ${
                      form.guests === '1' ? 'personne' : 'personnes'
                    }. Nous avons hâte de vous voir !`
                  : "Merci de nous avoir prévenus. Vous nous manquerez !"}
              </p>
              <p className="rsvp__success-whatsapp">
                <FaWhatsapp className="rsvp__success-whatsapp-icon" />
                Si WhatsApp ne s'est pas ouvert, cliquez à nouveau sur le
                bouton d'envoi.
              </p>
              <GiChampagneCork className="rsvp__success-champagne" />
              <button
                type="button"
                className="rsvp__reset"
                onClick={handleReset}
              >
                Envoyer une autre réponse
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
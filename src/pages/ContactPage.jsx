import { useState } from 'react';
import { BUSINESS_INFO } from '../data/content';
import { useStore } from '../context/StoreContext';
import './Pages.css';

export default function ContactPage() {
  const { t } = useStore();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page container-pad">
      <div className="contact-card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h1 className="pdp__title">{t.contact.title}</h1>
          <p className="pdp__desc">{t.contact.desc}</p>
          <div style={{ fontSize: 13, lineHeight: 1.9 }}>
            <div>
              <strong>{t.contact.locationLabel}</strong>{' '}
              {t.contact.locationVal}
            </div>
            <div>
              <strong>{t.contact.phoneLabel}</strong>{' '}
              {BUSINESS_INFO.primaryPhone} | {BUSINESS_INFO.secondaryPhone}
            </div>
            <div>
              <strong>{t.contact.directoryLabel}</strong>{' '}
              {BUSINESS_INFO.directoryPhone}
            </div>
            <div>
              <strong>INSTAGRAM:</strong> {BUSINESS_INFO.handle}
            </div>
            <div>
              <strong>{t.contact.paymentLabel}</strong> {t.contact.paymentVal}
            </div>
          </div>
        </div>

        {submitted ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <h2 className="philosophy__title">{t.contact.sentTitle}</h2>
            <p className="pdp__desc">{t.contact.sentDesc}</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">{t.contact.nameLabel}</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="Arta Krasniqi"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">{t.contact.emailLabel}</label>
              <input
                id="contact-email"
                name="email"
                type="text"
                required
                placeholder="+355 67 ... / email@example.com"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-reason">{t.contact.reasonLabel}</label>
              <select
                id="contact-reason"
                name="reason"
                defaultValue={t.contact.reasons[0]}
              >
                {t.contact.reasons.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">{t.contact.messageLabel}</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder={t.contact.messagePlaceholder}
              />
            </div>

            <button type="submit" className="btn-solid-black">
              {t.contact.submit}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

import { useState } from 'react';
import './Pages.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page container-pad">
      <div className="contact-card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h1 className="pdp__title">CONTACT US</h1>
          <p className="pdp__desc">
            Whether you have a question about sizing, leather care, custom
            monogramming, or an existing order, our studio team is here to help.
          </p>
          <div style={{ fontSize: 13, lineHeight: 1.8 }}>
            <div>
              <strong>CUSTOMER CARE:</strong> M–F, 9AM – 5PM CET
            </div>
            <div>
              <strong>PHONE:</strong> +49 123128790432
            </div>
            <div>
              <strong>EMAIL:</strong> SUPPORT@VALLERIA.COM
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
            <h2 className="philosophy__title">MESSAGE RECEIVED</h2>
            <p className="pdp__desc">
              Thank you for reaching out. Our Barcelona studio team will reply
              within one business day.
            </p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-field">
              <label htmlFor="contact-name">FIRST AND LAST NAME</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Jane Doe"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">EMAIL</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="jane@gmail.com"
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-reason">LOCATION / REASON</label>
              <select id="contact-reason" defaultValue="Order Inquiry">
                <option>Order Inquiry</option>
                <option>Studio Appointment (Barcelona)</option>
                <option>Repairs &amp; Care</option>
                <option>Press &amp; Wholesale</option>
              </select>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="How can we help?"
              />
            </div>

            <button type="submit" className="btn-solid-black">
              SUBMIT
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

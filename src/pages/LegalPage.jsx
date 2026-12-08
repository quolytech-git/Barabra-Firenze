import './Pages.css';

const LEGAL_CONTENT = {
  shipping: {
    title: 'SHIPPING',
    paragraphs: [
      'Every Valleria piece is prepared by hand in our Barcelona studio before dispatch. Most orders ship within 2–3 business days.',
      'Complimentary shipping is included across Europe and on all orders over $75. Domestic orders typically arrive within 5–7 business days; international orders arrive in 10–14 business days.',
      'Once your parcel leaves our atelier, you will receive a tracking link by email.',
    ],
  },
  returns: {
    title: 'RETURNS & REPAIRS',
    paragraphs: [
      'You have 30 days from delivery to return any unused piece in its original dust bag for a full refund or exchange.',
      'We cover return shipping on your first order, no questions asked.',
      'Beyond 30 days, our Barcelona studio offers lifetime repair care for stitching, hardware, and edge burnishing.',
    ],
  },
  'privacy-policy': {
    title: 'PRIVACY POLICY',
    paragraphs: [
      'Valleria respects your privacy. We collect only the information needed to fulfill your order, answer studio inquiries, and send occasional studio notes if you choose to subscribe.',
      'We never sell, rent, or trade your personal details with third parties.',
    ],
  },
  'terms-and-conditions': {
    title: 'TERMS & CONDITIONS',
    paragraphs: [
      'All leather goods are crafted from natural vegetable-tanned hides; subtle variations in grain and tone are hallmarks of authentic handmade craftsmanship.',
      'Prices are displayed in your selected currency and include applicable studio packaging. For questions regarding these terms, contact support@valleria.com.',
    ],
  },
};

export default function LegalPage({ type }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT['privacy-policy'];

  return (
    <main className="legal-page container-pad">
      <h1>{doc.title}</h1>
      {doc.paragraphs.map((text, idx) => (
        <p key={idx}>{text}</p>
      ))}
    </main>
  );
}

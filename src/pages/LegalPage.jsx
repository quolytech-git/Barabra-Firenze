import { useStore } from '../context/StoreContext';
import './Pages.css';

const LEGAL_CONTENT = {
  en: {
    shipping: {
      title: 'SHIPPING (48H IN ALBANIA)',
      paragraphs: [
        'Barbara Firenze ships nationwide across Albania within 48 hours from our boutique on Rruga Hoxha Tahsim, Tirana.',
        'For Tirana and other cities across Albania, orders are confirmed via Instagram DM (@barbara_firenze), Facebook, or phone/WhatsApp (067 605 3852 / 069 988 9209).',
        'Accepted payment methods: Cash on delivery / in-store and Bank Transfer.',
      ],
    },
    returns: {
      title: 'RETURNS & EXCHANGES',
      paragraphs: [
        'To check size exchanges or return conditions for any item, please contact our team directly on Instagram (@barbara_firenze) or phone at 067 605 3852.',
        'Items may also be exchanged directly at our physical boutique on Rruga Hoxha Tahsim, Tirana.',
      ],
    },
    'privacy-policy': {
      title: 'PRIVACY POLICY',
      paragraphs: [
        'Barbara Firenze respects your privacy. Any contact details shared for order inquiries or studio updates are used strictly to confirm availability, sizing, and 48-hour delivery.',
      ],
    },
    'terms-and-conditions': {
      title: 'TERMS & CONDITIONS',
      paragraphs: [
        'Product availability, sizing, and final pricing in ALL or EUR are confirmed personally via Instagram DM, Facebook, or phone before dispatch.',
      ],
    },
  },
  sq: {
    shipping: {
      title: 'DËRGESA (48 ORË NË SHQIPËRI)',
      paragraphs: [
        'Barbara Firenze kryen dërgesa në të gjithë Shqipërinë brenda 48 orësh nga dyqani ynë në Rrugën Hoxha Tahsim, Tiranë.',
        'Për Tiranën dhe qytetet e tjera, porositë konfirmohen në Instagram DM (@barbara_firenze), Facebook ("Porosit ne Facebook") ose në WhatsApp (067 605 3852 / 069 988 9209).',
        'Mënyrat e pagesës: Cash në dorëzim / në dyqan dhe Transfertë Bankare.',
      ],
    },
    returns: {
      title: 'KTHIME & NDËRRIME',
      paragraphs: [
        'Për ndërrim mase ose informacion mbi kthimet, ju lutem kontaktoni direkt në Instagram (@barbara_firenze) ose në numrin 067 605 3852.',
        'Artikujt mund të ndërrohen gjithashtu direkt në dyqanin fizik në Rrugën Hoxha Tahsim, Tiranë.',
      ],
    },
    'privacy-policy': {
      title: 'POLITIKA E PRIVATËSISË',
      paragraphs: [
        'Barbara Firenze respekton privatësinë tuaj. Të dhënat e kontaktit përdoren vetëm për konfirmimin e porosive dhe dërgesën 48-orëshe.',
      ],
    },
    'terms-and-conditions': {
      title: 'KUSHTET E PËRDORIMIT',
      paragraphs: [
        'Gjendja në stok, masat dhe çmimi përfundimtar në ALL ose EUR konfirmohen personalisht në Instagram DM, Facebook ose telefon para nisjes së porosisë.',
      ],
    },
  },
};

export default function LegalPage({ type }) {
  const { lang } = useStore();
  const dict = LEGAL_CONTENT[lang] || LEGAL_CONTENT.en;
  const doc = dict[type] || dict['privacy-policy'];

  return (
    <main className="legal-page container-pad">
      <h1>{doc.title}</h1>
      {doc.paragraphs.map((text, idx) => (
        <p key={idx}>{text}</p>
      ))}
    </main>
  );
}

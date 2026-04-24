import EnquiryForm from '../components/EnquiryForm';
import { businessName, location, phoneDisplay, tel, whatsapp } from '../components/data';

export const metadata = {
  title: 'Contact Waterproofing Experts Chennai',
  description:
    'Contact Chennai waterproofing experts for terrace leakage repair, bathroom leakage control, and tank waterproofing.'
};

export default function ContactPage() {
  return (
    <section className="container-pad py-14">
      <h1 className="section-title">Contact Us</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="card space-y-4">
          <h2 className="text-xl font-bold text-brandBlue">{businessName}</h2>
          <p>Phone: <a href={tel} className="font-bold text-brandOrange">{phoneDisplay}</a></p>
          <p>Location: {location}</p>
          <div className="flex flex-wrap gap-3">
            <a href={tel} className="rounded-lg bg-brandOrange px-5 py-3 font-semibold text-white">Click to Call</a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-lg border border-brandBlue px-5 py-3 font-semibold text-brandBlue">WhatsApp</a>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}

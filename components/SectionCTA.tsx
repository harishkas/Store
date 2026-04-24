import { business } from '@/lib/constants';

export function SectionCTA({ title }: { title: string }) {
  return (
    <section className="container-layout mt-14">
      <div className="rounded-3xl bg-brandBlue p-8 text-center text-white shadow-soft md:p-12">
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        <p className="mt-3 text-blue-100">
          Book your free site inspection in Chennai and get a customized leakage solution.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={business.telLink} className="rounded-full bg-brandOrange px-6 py-3 font-semibold text-white">
            Call {business.phoneDisplay}
          </a>
          <a
            href={business.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white px-6 py-3 font-semibold text-white"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}

import { faqs } from '@/lib/constants';

export function FaqSection() {
  return (
    <section className="container-layout mt-16">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <div className="mt-6 space-y-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-xl border border-slate-200 p-4">
            <summary className="cursor-pointer font-semibold text-brandBlue">{faq.question}</summary>
            <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

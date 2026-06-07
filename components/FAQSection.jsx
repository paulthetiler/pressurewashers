import { faqs } from './siteData';
import { Reveal, RevealStagger, RevealItem } from './Reveal';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function FAQSection() {
  return (
    <section className="py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container-pad">
        <Reveal>
          <h2 className="text-3xl font-black tracking-tight">Pressure washer repair questions</h2>
        </Reveal>
        <RevealStagger className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map(([q, a]) => (
            <RevealItem key={q}>
              <div className="card p-6">
                <h3 className="font-black">{q}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{a}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

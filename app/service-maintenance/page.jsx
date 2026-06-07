import CTASection from '@/components/CTASection';
import { Reveal, RevealStagger, RevealItem } from '@/components/Reveal';
import { business, serviceChecks } from '@/components/siteData';

export const metadata = {
  title: 'Pressure Washer Servicing Liverpool',
  description: 'Pressure washer servicing and maintenance in Liverpool for domestic and commercial machines.',
};

export default function Page() {
  return (
    <main>
      <section className="bg-ink py-20 text-white">
        <div className="container-pad">
          <Reveal>
            <p className="text-sm font-black uppercase tracking-[.18em] text-yellow-300">Service & maintenance</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight">
              Pressure Washer Servicing Liverpool
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Practical servicing and checks to keep your pressure washer reliable.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <a href={business.phoneHref} className="btn-primary mt-8">
              Call {business.phone}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-pad">
          <Reveal>
            <h2 className="text-3xl font-black">What servicing can include</h2>
          </Reveal>
          <RevealStagger className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {serviceChecks.map((item) => (
              <RevealItem key={item}>
                <div className="card p-5 font-black">{item}</div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <CTASection
        title="Keep the washer working properly"
        text="Book a service or fault check before a small issue becomes a dead machine."
      />
    </main>
  );
}

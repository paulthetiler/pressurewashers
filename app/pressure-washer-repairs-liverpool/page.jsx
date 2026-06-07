import CTASection from '@/components/CTASection';
import FAQSection from '@/components/FAQSection';
import { Reveal, RevealStagger, RevealItem } from '@/components/Reveal';
import { business, faults } from '@/components/siteData';

export const metadata = {
  title: 'Pressure Washer Repairs Liverpool',
  description: 'Pressure washer repairs in Liverpool for no pressure, leaks, pump faults, motor issues, pulsing and cutting out.',
};

export default function Page() {
  return (
    <main>
      <section className="bg-ink py-20 text-white">
        <div className="container-pad">
          <Reveal>
            <p className="text-sm font-black uppercase tracking-[.18em] text-yellow-300">Liverpool repair specialist</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight">
              Pressure Washer Repairs Liverpool
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Local fault diagnosis, repair and servicing for domestic and commercial pressure washers.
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
            <h2 className="text-3xl font-black">Common pressure washer faults</h2>
          </Reveal>
          <RevealStagger className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {faults.map((f) => (
              <RevealItem key={f}>
                <div className="card p-5 font-black">{f}</div>
              </RevealItem>
            ))}
          </RevealStagger>
          <Reveal delay={0.1}>
            <div className="mt-10 max-w-3xl leading-8 text-slate-600">
              <p>
                Whether the washer has lost pressure, started leaking, stopped running or keeps cutting
                out, the first step is a proper diagnosis. Some repairs are simple. Some machines are not
                worth spending on. You will get honest advice before parts are fitted.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQSection />
      <CTASection />
    </main>
  );
}

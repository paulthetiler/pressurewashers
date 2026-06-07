import CTASection from '@/components/CTASection';
import { Reveal, RevealStagger, RevealItem } from '@/components/Reveal';
import { business, karcherFaults } from '@/components/siteData';

export const metadata = {
  title: 'Karcher Pressure Washer Repairs Liverpool',
  description: 'Karcher pressure washer repairs in Liverpool. Diagnosis for no pressure, leaks, pulsing, motor faults and damaged hoses.',
};

export default function Page() {
  return (
    <main>
      <section className="bg-ink py-20 text-white">
        <div className="container-pad">
          <Reveal>
            <p className="text-sm font-black uppercase tracking-[.18em] text-yellow-300">Karcher repairs</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-tight">
              Karcher Pressure Washer Repairs in Liverpool
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Karcher faults diagnosed properly with clear advice on whether repair is worth it.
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
        <div className="container-pad grid gap-10 lg:grid-cols-2">
          <Reveal variant="slide-left">
            <h2 className="text-3xl font-black">Common Karcher problems</h2>
            <p className="mt-4 leading-8 text-slate-600">
              Karcher machines are common, but not every fault is the same. Before replacing the
              machine, get the pump, hose, lance, water supply and electrical symptoms checked.
            </p>
          </Reveal>
          <RevealStagger className="grid gap-3">
            {karcherFaults.map((item) => (
              <RevealItem key={item}>
                <div className="rounded-2xl bg-white p-5 font-black shadow-soft">{item}</div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <CTASection
        title="Got a faulty Karcher?"
        text="Call with the model and fault. You will get straight advice before spending money."
      />
    </main>
  );
}

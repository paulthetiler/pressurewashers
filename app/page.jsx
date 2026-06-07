import Image from 'next/image';
import { Phone, ShieldCheck, Timer, Wrench, MapPin } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import AreaList from '@/components/AreaList';
import FAQSection from '@/components/FAQSection';
import WorkGallery from '@/components/WorkGallery';
import { Reveal, RevealStagger, RevealItem } from '@/components/Reveal';
import { business, faults, services } from '@/components/siteData';

const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Rapid Pressure Washer Repairs Liverpool',
  telephone: '+447904144915',
  address: { '@type': 'PostalAddress', streetAddress: '61 Bligh St', addressLocality: 'Liverpool', postalCode: 'L15 0HE', addressCountry: 'GB' },
  areaServed: ['Liverpool', 'Merseyside'],
  url: 'https://rapidpressurewasherrepairs.co.uk',
  description: 'Pressure washer repairs and servicing in Liverpool and Merseyside.',
};

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Image
          src="/images/hero.webp"
          alt="Karcher pressure washers ready for repair"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/55" />
        <div className="absolute inset-0 opacity-15 [background:radial-gradient(circle_at_20%_20%,#facc15,transparent_26%),radial-gradient(circle_at_80%_0%,#3b82f6,transparent_28%)]" />

        <div className="container-pad relative grid min-h-[680px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-yellow-300">
                <MapPin size={15} /> Liverpool & Merseyside
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <h1 className="h1-shimmer mt-7 max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
                Pressure Washer Repairs in Liverpool
              </h1>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
                Fast, reliable repairs and servicing for domestic and commercial pressure washers across Liverpool and Merseyside.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a className="btn-primary gap-2" href={business.phoneHref}><Phone size={19} /> Call {business.phone}</a>
                <a className="btn-outline" href="/contact">Get a Repair Quote</a>
              </div>
            </Reveal>
          </div>

          <Reveal variant="slide-right" delay={0.18}>
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 shadow-soft backdrop-blur">
              <div className="rounded-[1.5rem] bg-white p-6 text-ink">
                <p className="text-sm font-black uppercase tracking-[.18em] text-steel">Common faults fixed</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {faults.map((fault) => (
                    <div key={fault} className="rounded-2xl bg-mist p-4 text-sm font-bold">{fault}</div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl bg-ink p-5 text-white">
                  <p className="text-xl font-black">Straight repair advice</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    No nonsense. If it is not worth fixing, you will be told before throwing money at parts.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Feature cards */}
      <section className="-mt-10 relative z-10">
        <RevealStagger className="container-pad grid gap-4 md:grid-cols-3">
          {[['Local specialist', ShieldCheck], ['Fast diagnosis', Timer], ['Repairs & servicing', Wrench]].map(([label, Icon]) => (
            <RevealItem key={label}>
              <div className="card flex items-center gap-4 p-5">
                <Icon className="text-steel" />
                <p className="font-black">{label}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container-pad">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[.18em] text-steel">Repair services</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">
                Get the machine diagnosed properly before replacing it
              </h2>
              <p className="mt-4 text-slate-600">
                Pressure washers fail for simple reasons as well as expensive ones. The job is to find the real fault, price it clearly, and only repair it when it makes sense.
              </p>
            </div>
          </Reveal>
          <RevealStagger className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <RevealItem key={service.title}>
                <ServiceCard {...service} />
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-white py-20">
        <div className="container-pad grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal variant="slide-left">
            <p className="text-sm font-black uppercase tracking-[.18em] text-steel">Why choose Rapid?</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">
              A practical Liverpool repair service, not a call-centre runaround
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              You want the washer fixed, or you want to know it is dead. That is the whole point of the site: quick contact, clear fault description, honest repair advice.
            </p>
          </Reveal>
          <RevealStagger className="grid gap-4">
            {['Clear pricing before repair work', 'Domestic and commercial machines', 'Karcher and other common brands', 'Local Liverpool-based support'].map((item) => (
              <RevealItem key={item}>
                <div className="rounded-2xl border border-slate-200 bg-mist p-5 font-black">{item}</div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <WorkGallery />
      <AreaList />
      <FAQSection />
      <CTASection />
    </main>
  );
}

import { Phone, MapPin } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { business } from '@/components/siteData';

export const metadata = {
  title: 'Contact',
  description: 'Contact Rapid Pressure Washer Repairs Liverpool for repair enquiries and pressure washer servicing.',
};

const fields = [
  { label: 'Name', name: 'name', type: 'text' },
  { label: 'Phone', name: 'phone', type: 'tel' },
  { label: 'Machine make / model', name: 'machine', type: 'text' },
];

export default function Page() {
  return (
    <main>
      <section className="bg-ink py-20 text-white">
        <div className="container-pad">
          <Reveal>
            <p className="text-sm font-black uppercase tracking-[.18em] text-yellow-300">Contact</p>
            <h1 className="mt-4 text-5xl font-black tracking-tight">Get a repair quote</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">
              Call with the make, model and fault. Photos help if there is obvious damage or a leak.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container-pad grid gap-8 lg:grid-cols-2">
          <Reveal variant="slide-left">
            <div className="card p-8">
              <h2 className="text-2xl font-black">Rapid Pressure Washer Repairs</h2>
              <a href={business.phoneHref} className="mt-6 flex items-center gap-3 text-2xl font-black text-steel">
                <Phone /> {business.phone}
              </a>
              <p className="mt-5 flex items-center gap-3 text-slate-600">
                <MapPin /> {business.address}
              </p>
            </div>
          </Reveal>

          <Reveal variant="slide-right">
            <form action="https://formspree.io/f/placeholder" method="POST" className="card p-8">
              <h2 className="text-2xl font-black">Repair enquiry</h2>
              <p className="mt-2 text-sm text-slate-600">
                Describe the fault and we will get back to you with advice.
              </p>
              {fields.map(({ label, name, type }) => (
                <label key={name} className="mt-5 block text-sm font-black">
                  {label}
                  <input
                    type={type}
                    name={name}
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-200 p-4 font-normal outline-none focus:border-steel"
                  />
                </label>
              ))}
              <label className="mt-5 block text-sm font-black">
                Fault description
                <textarea
                  name="fault"
                  rows={5}
                  required
                  className="mt-2 w-full rounded-2xl border border-slate-200 p-4 font-normal outline-none focus:border-steel"
                />
              </label>
              <button type="submit" className="btn-dark mt-6 w-full">
                Submit enquiry
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

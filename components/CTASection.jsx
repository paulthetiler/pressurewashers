import { Phone } from 'lucide-react';
import { business } from './siteData';
import { Reveal } from './Reveal';

export default function CTASection({
  title = 'Need your pressure washer fixed?',
  text = 'Call today and describe the fault. You will get straight advice on whether it is worth repairing.',
}) {
  return (
    <section className="bg-steel py-16 text-white">
      <Reveal variant="scale-up" duration={0.58}>
        <div className="container-pad text-center">
          <p className="text-3xl font-black tracking-tight sm:text-4xl">{title}</p>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">{text}</p>
          <a href={business.phoneHref} className="btn-primary mt-8 gap-2">
            <Phone size={18} /> Call {business.phone}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

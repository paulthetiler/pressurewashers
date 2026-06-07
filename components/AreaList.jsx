import { areas } from './siteData';
import { Reveal, RevealStagger, RevealItem } from './Reveal';

export default function AreaList() {
  return (
    <section className="bg-mist py-16">
      <div className="container-pad">
        <Reveal>
          <h2 className="text-3xl font-black tracking-tight">Areas covered</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Based in Liverpool and covering surrounding Merseyside areas.</p>
        </Reveal>
        <RevealStagger className="mt-8 flex flex-wrap gap-3">
          {areas.map((area) => (
            <RevealItem key={area}>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-steel shadow-sm">{area}</span>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { Reveal, RevealStagger, RevealItem } from './Reveal';

const photos = [
  { src: '/images/hero.webp', alt: 'Karcher K4 machines queued for repair', caption: 'Multiple K4s in for service' },
  { src: '/images/pump-brass.webp', alt: 'Brass pump head stripped for inspection', caption: 'Pump strip and inspect' },
  { src: '/images/disassembly.webp', alt: 'Karcher motor and pump stripped down', caption: 'Full motor strip-down' },
  { src: '/images/pump-commercial.webp', alt: 'Commercial pump head on the workbench', caption: 'Commercial pump rebuild' },
  { src: '/images/karcher-k5.webp', alt: 'Karcher K5.140 in for repair', caption: 'Karcher K5.140 repair' },
];

export default function WorkGallery() {
  return (
    <section className="py-20 bg-mist">
      <div className="container-pad">
        <Reveal>
          <p className="text-sm font-black uppercase tracking-[.18em] text-steel">The work</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Real repairs, straight off the bench</h2>
          <p className="mt-4 max-w-2xl text-slate-600">
            Every job photographed. Domestic machines, commercial pumps, Karcher strip-downs — all diagnosed properly before a penny is spent on parts.
          </p>
        </Reveal>
        <RevealStagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <RevealItem className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className="relative overflow-hidden rounded-3xl bg-slate-200 aspect-[4/3] lg:aspect-auto lg:min-h-[480px] h-full">
              <Image
                src={photos[0].src}
                alt={photos[0].alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 66vw, 100vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/70 to-transparent p-4">
                <p className="text-sm font-black text-white">{photos[0].caption}</p>
              </div>
            </div>
          </RevealItem>
          {photos.slice(1).map((photo) => (
            <RevealItem key={photo.src}>
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-200">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/70 to-transparent p-4">
                  <p className="text-sm font-black text-white">{photo.caption}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

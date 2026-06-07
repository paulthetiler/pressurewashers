import Link from 'next/link';
import { business, nav } from './siteData';

export default function Footer() {
  return (
    <footer className="bg-ink py-12 text-white">
      <div className="container-pad grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-black">Rapid Pressure Washer Repairs</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
            Local pressure washer repairs and servicing across Liverpool and Merseyside.
          </p>
        </div>
        <div>
          <p className="font-black">Contact</p>
          <p className="mt-3 text-sm text-white/70">{business.address}</p>
          <a className="mt-2 block text-sm font-bold text-yellow-300 hover:text-yellow-200" href={business.phoneHref}>
            {business.phone}
          </a>
        </div>
        <div className="flex flex-col gap-2 text-sm text-white/70">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-white">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

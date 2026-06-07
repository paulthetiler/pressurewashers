import Link from 'next/link';
import { Phone, Wrench } from 'lucide-react';
import { business, nav } from './siteData';
import MobileNav from './MobileNav';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur">
      <div className="container-pad flex h-20 items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-bolt text-ink shadow-soft">
            <Wrench size={23} strokeWidth={3} />
          </div>
          <div className="leading-tight">
            <p className="text-base font-black tracking-tight sm:text-lg">Rapid Pressure Washer</p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-yellow-300">Repairs Liverpool</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-bold text-white/80 hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={business.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-bolt px-5 py-3 text-sm font-black text-ink shadow-soft transition hover:-translate-y-0.5 sm:inline-flex"
          >
            <Phone size={18} /> {business.phone}
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

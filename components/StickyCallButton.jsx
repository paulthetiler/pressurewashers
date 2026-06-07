import { Phone } from 'lucide-react';
import { business } from './siteData';

export default function StickyCallButton() {
  return (
    <a href={business.phoneHref} className="fixed bottom-4 left-4 right-4 z-50 flex items-center justify-center gap-2 rounded-full bg-bolt px-5 py-4 text-sm font-black text-ink shadow-soft sm:hidden">
      <Phone size={18} /> Call {business.phone}
    </a>
  );
}

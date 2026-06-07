import { CheckCircle2 } from 'lucide-react';
export default function ServiceCard({ title, text }) {
  return (
    <article className="card p-6">
      <CheckCircle2 className="text-steel" size={26} />
      <h3 className="mt-4 text-xl font-black tracking-tight">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
    </article>
  );
}

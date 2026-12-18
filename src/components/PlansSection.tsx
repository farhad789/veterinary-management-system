import type { Lang } from '@/types';
import { ExternalLink } from 'lucide-react';

/* Payment links (NOWPayments). Order: monthly, 3 months, 6 months, yearly.
   Prices are not shown on purpose: the owner has not given them. Add `price` to a plan to show it. */
const PLANS: { id: string; url: string; price?: string; label: Record<'fa' | 'en' | 'ar', string> }[] = [
  { id: 'monthly', url: 'https://nowpayments.io/payment/?iid=5501451831', label: { fa: 'ماهانه', en: 'Monthly', ar: 'شهري' } },
  { id: 'quarterly', url: 'https://nowpayments.io/payment/?iid=4885095562', label: { fa: 'سه‌ماهه', en: '3 months', ar: '3 أشهر' } },
  { id: 'semiannual', url: 'https://nowpayments.io/payment/?iid=5434868041', label: { fa: 'شش‌ماهه', en: '6 months', ar: '6 أشهر' } },
  { id: 'yearly', url: 'https://nowpayments.io/payment/?iid=4754149057', label: { fa: 'یک‌ساله', en: 'Yearly', ar: 'سنوي' } },
];

export function PlansSection({ lang, light = false }: { lang: Lang; light?: boolean }) {
  const l: 'fa' | 'en' | 'ar' = lang === 'fa' ? 'fa' : lang === 'ar' ? 'ar' : 'en';
  const title = { fa: 'اشتراک VetRay', en: 'VetRay subscription', ar: 'اشتراك VetRay' }[l];
  const note = {
    fa: 'پرداخت با ارز دیجیتال، از طریق درگاه NOWPayments.',
    en: 'Pay with crypto through NOWPayments.',
    ar: 'الدفع بالعملات الرقمية عبر NOWPayments.',
  }[l];
  const pay = { fa: 'پرداخت', en: 'Pay', ar: 'ادفع' }[l];

  const box = light ? 'bg-white border-slate-200' : 'bg-white/5 border-white/10';
  const head = light ? 'text-slate-800' : 'text-white';
  const sub = light ? 'text-slate-500' : 'text-slate-400';
  const row = light
    ? 'bg-slate-50 hover:bg-white border-slate-200 hover:border-teal-300 text-slate-800'
    : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-teal-500/40 text-white';
  const accent = light ? 'text-teal-600' : 'text-teal-400';
  const priceCls = light ? 'text-slate-600' : 'text-slate-300';

  return (
    <section className={light ? '' : 'max-w-5xl mx-auto px-4 py-8'} id="plans">
      <div className={`${box} border rounded-2xl p-6 max-w-xl mx-auto`}>
        <h3 className={`text-lg font-bold ${head} text-center mb-1`}>{title}</h3>
        <p className={`${sub} text-sm text-center mb-5`}>{note}</p>
        <ul className="flex flex-col gap-3">
          {PLANS.map(p => (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-between gap-3 ${row} border rounded-xl px-4 py-3 transition`}
              >
                <span className="font-medium">{p.label[l]}</span>
                <span className={`inline-flex items-center gap-2 ${accent} text-sm`}>
                  {p.price && <span className={priceCls}>{p.price}</span>}
                  {pay}
                  <ExternalLink className="w-4 h-4" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

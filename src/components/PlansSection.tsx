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

export function PlansSection({ lang }: { lang: Lang }) {
  const l: 'fa' | 'en' | 'ar' = lang === 'fa' ? 'fa' : lang === 'ar' ? 'ar' : 'en';
  const title = { fa: 'اشتراک VetRay', en: 'VetRay subscription', ar: 'اشتراك VetRay' }[l];
  const note = {
    fa: 'پرداخت با ارز دیجیتال، از طریق درگاه NOWPayments.',
    en: 'Pay with crypto through NOWPayments.',
    ar: 'الدفع بالعملات الرقمية عبر NOWPayments.',
  }[l];
  const pay = { fa: 'پرداخت', en: 'Pay', ar: 'ادفع' }[l];

  return (
    <section className="max-w-5xl mx-auto px-4 py-8" id="plans">
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-xl mx-auto">
        <h3 className="text-lg font-bold text-white text-center mb-1">{title}</h3>
        <p className="text-slate-400 text-sm text-center mb-5">{note}</p>
        <ul className="flex flex-col gap-3">
          {PLANS.map(p => (
            <li key={p.id}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-xl px-4 py-3 text-white transition"
              >
                <span className="font-medium">{p.label[l]}</span>
                <span className="inline-flex items-center gap-2 text-teal-400 text-sm">
                  {p.price && <span className="text-slate-300">{p.price}</span>}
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

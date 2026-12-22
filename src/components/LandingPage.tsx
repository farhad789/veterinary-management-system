import type { Lang } from '@/types';
import { LANG_LABELS } from '@/types';
import { isRTL } from '@/types';
import { tr } from '@/lib/i18n';
import { DairyFarmerSection } from '@/components/DairyFarmerSection';
import { PlansSection } from '@/components/PlansSection';
import {
  Brain, Sparkles, Shield, Stethoscope, ClipboardList,
  Lightbulb, FileText, Syringe, FlaskConical,
  AlertTriangle, ChevronLeft, ChevronRight, Microscope, BookOpen,
  CheckCircle2, Clock, Globe, Layers, ArrowRight, Users,
} from 'lucide-react';

const QUIZ_TEXT: Record<Lang, { title: string; desc: string; start: string; prep: string }> = {
  fa: { title: 'کوییز بالینی کوچک‌دامی و بزرگ‌دامی', desc: '۷ کیس کوتاه برای هر مسیر. پاسخ و توضیح را همان لحظه ببینید.', start: 'شروع کوییز', prep: 'بانک سؤال و آمادگی آزمون' },
  en: { title: 'Small and large animal clinical quiz', desc: '7 short cases per track. See the answer and explanation right away.', start: 'Start the quiz', prep: 'Question bank and exam prep' },
  ar: { title: 'اختبار سريري للحيوانات الصغيرة والكبيرة', desc: '7 حالات قصيرة لكل مسار. شاهد الإجابة والشرح فورًا.', start: 'ابدأ الاختبار', prep: 'بنك الأسئلة والاستعداد للامتحان' },
  tr: { title: 'Küçük ve büyük hayvan klinik sınavı', desc: 'Her parkur için 7 kısa vaka. Cevabı ve açıklamayı hemen görün.', start: 'Sınava başla', prep: 'Soru bankası ve sınav hazırlığı' },
  fr: { title: 'Quiz clinique petits et grands animaux', desc: '7 cas courts par parcours. Voyez la réponse et l’explication tout de suite.', start: 'Commencer le quiz', prep: 'Banque de questions et préparation aux examens' },
  es: { title: 'Cuestionario clínico de animales pequeños y grandes', desc: '7 casos cortos por ruta. Vea la respuesta y la explicación al instante.', start: 'Empezar el cuestionario', prep: 'Banco de preguntas y preparación de exámenes' },
  de: { title: 'Klinisches Quiz für Klein- und Großtiere', desc: '7 kurze Fälle pro Bereich. Antwort und Erklärung sofort sehen.', start: 'Quiz starten', prep: 'Fragenbank und Prüfungsvorbereitung' },
};

export function LandingPage({ lang, onLanguageChange, onLogin, onTrial }: { lang: Lang; onLanguageChange: (lang: Lang) => void; onLogin: () => void; onTrial: () => void }) {
  const dir = isRTL(lang) ? 'rtl' : 'ltr';
  const ForwardIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  const stats = [
    { value: '50+', label: lang === 'fa' ? 'بیماری پوشش‌داده‌شده' : lang === 'ar' ? 'مرض مغطى' : 'Diseases covered' },
    { value: '100+', label: lang === 'fa' ? 'قانون بالینی' : lang === 'ar' ? 'قاعدة سريرية' : 'Clinical rules' },
    { value: '7', label: lang === 'fa' ? 'زبان' : lang === 'ar' ? 'لغات' : 'Languages' },
    { value: '24/7', label: lang === 'fa' ? 'دسترسی' : lang === 'ar' ? 'وصول' : 'Access' },
  ];

  const steps = [
    {
      num: '1',
      title: lang === 'fa' ? 'ورود داده بالینی' : 'Enter Clinical Data',
      desc: lang === 'fa' ? 'اطلاعات بیمار و علائم بالینی را وارد کنید' : 'Enter patient info and clinical signs',
      icon: Stethoscope,
    },
    {
      num: '2',
      title: lang === 'fa' ? 'استخراج حقایق' : 'Fact Extraction',
      desc: lang === 'fa' ? 'سیستم داده‌ها را به حقایق ساختاریافته تبدیل می‌کند' : 'System converts data to structured facts',
      icon: Layers,
    },
    {
      num: '3',
      title: lang === 'fa' ? 'ارزیابی قوانین' : 'Rule Evaluation',
      desc: lang === 'fa' ? 'موتور قوانین منطقی را اعمال می‌کند' : 'Rule engine applies logical rules',
      icon: ClipboardList,
    },
    {
      num: '4',
      title: lang === 'fa' ? 'تولید فرضیه' : 'Hypothesis Generation',
      desc: lang === 'fa' ? 'فرضیه‌های افتراقی تولید و رتبه‌بندی می‌شوند' : 'Differential hypotheses are generated and ranked',
      icon: Lightbulb,
    },
  ];

  const benefits = [
    {
      icon: CheckCircle2,
      title: lang === 'fa' ? 'استدلال قابل توضیح' : 'Explainable reasoning',
      text: lang === 'fa'
        ? 'هر فرضیه با مسیر استدلال کامل، قوانین فعال‌شده و شواهد پشتیبان نمایش داده می‌شود.'
        : 'Every hypothesis shows the full reasoning path, fired rules, and supporting evidence.',
    },
    {
      icon: Clock,
      title: lang === 'fa' ? 'صرفه‌جویی در زمان' : 'Save time under pressure',
      text: lang === 'fa'
        ? 'در چند ثانیه لیست افتراقی رتبه‌بندی‌شده و پیشنهاد اقدام بعدی دریافت کنید.'
        : 'Get a ranked differential list and next-best-action suggestions in seconds.',
    },
    {
      icon: Globe,
      title: lang === 'fa' ? 'چندزبانه' : 'Built for global use',
      text: lang === 'fa'
        ? 'پشتیبانی از فارسی، عربی، ترکی، انگلیسی، فرانسوی، اسپانیایی و آلمانی.'
        : 'Persian, Arabic, Turkish, English, French, Spanish, and German supported.',
    },
    {
      icon: Users,
      title: lang === 'fa' ? 'برای همه نقش‌ها' : 'For every role',
      text: lang === 'fa'
        ? 'دامپزشک، دانشجو، تکنسین، دامدار و صاحب حیوان — هر کدام مسیر مناسب خود را دارند.'
        : 'Vets, students, technicians, farmers, and pet owners each get a tailored entry path.',
    },
  ];

  return (
    <div dir={dir} className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      {/* Purpose banner (always English) */}
      <div dir="ltr" lang="en" className="bg-teal-600/20 border-b border-teal-500/30 px-4 py-2 text-center text-sm text-teal-100">
        This site is designed for novel exams and to help livestock farmers make critical decisions in crisis situations.
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-teal-500/20 rounded-xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <span className="text-white font-bold block leading-tight">VetRay</span>
              <span className="text-slate-500 text-xs hidden sm:block">{tr('tagline', lang)}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="landing-language">{tr('language', lang)}</label>
            <select
              id="landing-language"
              value={lang}
              onChange={(event) => onLanguageChange(event.target.value as Lang)}
              className="max-w-[8rem] rounded-lg border border-white/20 bg-slate-800 px-2 py-2 text-sm text-white"
              aria-label={tr('language', lang)}
            >
              {(Object.keys(LANG_LABELS) as Lang[]).map(code => (
                <option key={code} value={code} className="text-slate-900">{LANG_LABELS[code].native}</option>
              ))}
            </select>
            <a
              href={`/media/?lang=${lang}`}
              className="px-3 py-2 text-teal-300 hover:text-white text-sm font-medium transition"
            >
              {lang === 'fa' ? 'مجله و مقالات' : 'Insights & Media'}
            </a>
            <button
              onClick={onLogin}
              className="px-4 py-2 text-slate-300 hover:text-white text-sm font-medium transition"
            >
              {tr('login', lang)}
            </button>
            <button
              onClick={onTrial}
              className="hidden sm:inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              {tr('startFreeTrial', lang)}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-16 lg:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-teal-500/20 rounded-full text-sm text-teal-300 mb-6">
            <Sparkles className="w-4 h-4" />
            {tr('poweredBy', lang)}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight tracking-tight">
            {lang === 'fa'
              ? 'کمک‌تصمیم‌گیری بالینی دامپزشکی با استدلال قابل توضیح'
              : 'AI-Powered Veterinary Clinical Decision Support'}
          </h1>
          <p className="text-slate-400 text-base lg:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            {lang === 'fa'
              ? 'ترکیب هوش مصنوعی، استدلال منطقی و منابع علمی دامپزشکی برای تصمیم‌گیری هوشمندتر — با مسیر استدلال کامل برای هر فرضیه.'
              : 'Combining AI, clinical reasoning, and veterinary scientific sources for smarter decision-making — with a full explainable path for every hypothesis.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={onTrial}
              className="bg-teal-600 hover:bg-teal-500 text-white px-8 py-4 rounded-xl font-semibold transition inline-flex items-center justify-center gap-2 shadow-lg shadow-teal-600/30 text-base"
            >
              {tr('startFreeTrial', lang)}
              <ForwardIcon className="w-5 h-5" />
            </button>
            <button
              onClick={onLogin}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-medium transition border border-white/10"
            >
              {tr('login', lang)}
            </button>
          </div>
          <p className="text-slate-500 text-sm mt-4">{tr('noPaymentRequired', lang)}</p>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {stats.map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl px-4 py-4">
                <div className="text-2xl font-bold text-teal-400">{s.value}</div>
                <div className="text-slate-400 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center mb-4">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">{tr('theProblem', lang) || (lang === 'fa' ? 'مشکل' : 'The Problem')}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {lang === 'fa'
                ? 'اطلاعات دامپزشکی در کتاب‌ها، مقالات، دستورالعمل‌ها و وب‌سایت‌ها پراکنده است. حرفه‌ای‌ها باید تحت فشار زمانی منابع متعدد را یکپارچه کنند.'
                : 'Veterinary information is fragmented across textbooks, papers, guidelines, drug references, and websites. Professionals must integrate many sources under time pressure.'}
            </p>
          </div>
          <div className="bg-teal-500/10 rounded-2xl p-6 border border-teal-500/20">
            <div className="w-10 h-10 bg-teal-500/20 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5 text-teal-400" />
            </div>
            <h3 className="text-lg font-bold text-teal-300 mb-3">{tr('theSolution', lang) || (lang === 'fa' ? 'راه‌حل' : 'The Solution')}</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {lang === 'fa'
                ? 'یک پلتفرم هوشمند کمک‌تصمیم‌گیری بالینی که دانش دامپزشکی را حول گردش‌کار بالینی سازمان‌دهی می‌کند و استدلال را شفاف نشان می‌دهد.'
                : 'An intelligent veterinary clinical decision-support platform that organizes veterinary knowledge around clinical workflow and makes every step of reasoning transparent.'}
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h3 className="text-xl font-bold text-white text-center mb-2">
          {lang === 'fa' ? 'چگونه کار می‌کند' : 'How It Works'}
        </h3>
        <p className="text-slate-400 text-center text-sm mb-8 max-w-xl mx-auto">
          {lang === 'fa'
            ? 'از داده بالینی تا فرضیه رتبه‌بندی‌شده در چهار مرحله شفاف'
            : 'From clinical data to ranked hypotheses in four transparent steps'}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative bg-white/5 rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center text-sm font-bold">
                    {step.num}
                  </div>
                  <Icon className="w-5 h-5 text-slate-400" />
                </div>
                <h4 className="text-white font-semibold text-sm mb-1">{step.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h3 className="text-xl font-bold text-white text-center mb-8">
          {lang === 'fa' ? 'چرا VetRay؟' : 'Why VetRay?'}
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {benefits.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={i} className="flex gap-4 bg-white/5 rounded-2xl p-5 border border-white/10">
                <div className="w-11 h-11 rounded-xl bg-teal-500/15 text-teal-400 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">{b.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{b.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clinical Tools */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h3 className="text-xl font-bold text-white text-center mb-8">{tr('clinicalTools', lang)}</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Stethoscope, label: tr('reasoning', lang), color: 'bg-teal-500/20 text-teal-400' },
            { icon: ClipboardList, label: tr('hypotheses', lang), color: 'bg-blue-500/20 text-blue-400' },
            { icon: Lightbulb, label: tr('decisionSupport', lang), color: 'bg-amber-500/20 text-amber-400' },
            { icon: Syringe, label: tr('vaccination', lang), color: 'bg-green-500/20 text-green-400' },
            { icon: FlaskConical, label: tr('pharmacology', lang), color: 'bg-purple-500/20 text-purple-400' },
            { icon: Microscope, label: tr('diagnostics', lang), color: 'bg-cyan-500/20 text-cyan-400' },
            { icon: AlertTriangle, label: tr('emergency', lang), color: 'bg-red-500/20 text-red-400' },
            { icon: FileText, label: tr('caseSummary', lang), color: 'bg-indigo-500/20 text-indigo-400' },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/10 text-center hover:bg-white/10 transition">
                <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-slate-300 text-sm font-medium">{f.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Who we serve */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h3 className="text-xl font-bold text-white text-center mb-8">{tr('whoWeServe', lang) || (lang === 'fa' ? 'ما به چه کسانی خدمت می‌کنیم' : 'Who We Serve')}</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {['small_animal_vet', 'large_animal_vet', 'equine_vet', 'poultry_vet', 'vet_student', 'vet_technician', 'vaccinator', 'farmer', 'pet_owner', 'horse_owner', 'breeder'].map(role => (
            <span key={role} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-300 text-sm hover:border-teal-500/40 transition">
              {tr(`role_${role}`, lang)}
            </span>
          ))}
        </div>
      </section>

      {/* Clinical quiz and exam-prep question bank */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white mb-1">{QUIZ_TEXT[lang].title}</h3>
            <p className="text-slate-400 text-sm">{QUIZ_TEXT[lang].desc}</p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <a
              href="/quiz/index.html"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-xl font-medium transition"
            >
              <BookOpen className="w-5 h-5" />
              {QUIZ_TEXT[lang].start}
            </a>
            <a href={`/prep/index.html?lang=${lang}`} className="text-teal-400 hover:text-teal-300 text-sm underline underline-offset-4">
              {QUIZ_TEXT[lang].prep}
            </a>
          </div>
        </div>
      </section>

      {/* Dairy farmers (Persian only) */}
      <DairyFarmerSection lang={lang} />

      {/* Free for students note */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-teal-500/10 to-blue-500/10 border border-teal-500/20 rounded-2xl p-6 text-center">
          <h3 className="text-lg font-bold text-white mb-2">
            {lang === 'fa' ? 'دانشجویان دامپزشکی' : 'Veterinary students'}
          </h3>
          <p className="text-slate-300 text-sm mb-4 max-w-xl mx-auto">
            {lang === 'fa'
              ? 'آزمایش رایگان ۷ روزه را شروع کنید. برای دسترسی آموزشی بلندمدت با ما در تماس باشید.'
              : 'Start the 7-day free trial. Contact us for longer educational access for your class or faculty.'}
          </p>
          <button
            onClick={onTrial}
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-xl font-medium transition"
          >
            {tr('startFreeTrial', lang)}
            <ForwardIcon className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Subscription plans (payment links) */}
      <PlansSection lang={lang} />

      {/* Disclaimer */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-5 flex items-start gap-3">
          <Shield className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-amber-300 mb-1">{tr('importantDisclaimer', lang)}</p>
            <p className="text-sm text-amber-200/80">{tr('disclaimer', lang)}</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
          {lang === 'fa' ? 'همین حالا آزمایش کنید' : 'Try it free today'}
        </h2>
        <p className="text-slate-400 mb-6 max-w-md mx-auto">
          {tr('noPaymentRequired', lang)}
        </p>
        <button
          onClick={onTrial}
          className="bg-teal-600 hover:bg-teal-500 text-white px-10 py-4 rounded-xl font-semibold transition inline-flex items-center gap-2 shadow-lg shadow-teal-600/30 text-base"
        >
          {tr('startFreeTrial', lang)}
          <ForwardIcon className="w-5 h-5" />
        </button>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm">
        <p className="mb-2">VetRay — {tr('tagline', lang)}</p>
        <p className="text-slate-600 text-xs">
          {lang === 'fa'
            ? 'ابزار کمک‌تصمیم‌گیری بالینی · جایگزین تشخیص دامپزشکی نیست'
            : 'Clinical decision-support tool · Does not replace veterinary diagnosis'}
        </p>
      </footer>
    </div>
  );
}

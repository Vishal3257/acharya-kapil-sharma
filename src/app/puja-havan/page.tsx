"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Sparkles,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Phone,
  ArrowRight,
  MessageCircle,
  Eye,
  X,
  Sun,
  Compass,
  HeartHandshake,
  Flower2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  havanPackages,
  poojaServices,
  siteConfig,
  PoojaService,
} from "@/data/siteData";
import SafeImage from "@/components/SafeImage";

const benefitsList = [
  {
    icon: Sun,
    title: { hi: "वातावरण व मन की शुद्धि", en: "Purification of Mind & Space" },
    desc: {
      hi: "वैदिक मंत्रोच्चार और शुद्ध घी-समिधा की आहुति से मानसिक तनाव घटता है और एकाग्रता बढ़ती है।",
      en: "Vedic chanting and pure ghee-samidha ahuti calm mental stress and sharpen focus.",
    },
  },
  {
    icon: ShieldCheck,
    title: { hi: "बाधा व नकारात्मकता शमन", en: "Relief from Obstacles" },
    desc: {
      hi: "संकल्पित पूजा व कवच पाठ से कार्य, व्यापार और पारिवारिक निर्णयों में स्थिरता आती है।",
      en: "Focused sankalp and kavach recitation bring steadiness to career and family choices.",
    },
  },
  {
    icon: Compass,
    title: { hi: "ग्रह व वास्तु संतुलन", en: "Planetary & Vastu Balance" },
    desc: {
      hi: "नवग्रह और वास्तु से जुड़े अनुष्ठान जीवन की दिशा को अनुकूल बनाने में सहायक होते हैं।",
      en: "Graha and vastu rituals help align daily life with auspicious rhythms.",
    },
  },
  {
    icon: HeartHandshake,
    title: { hi: "संकल्पित आशीर्वाद", en: "Aligned Sankalp Blessings" },
    desc: {
      hi: "गोत्र और उद्देश्य के अनुसार किया गया कर्मकांड परिवार में सौहार्द व कृतज्ञता लाता है।",
      en: "Rituals performed with gotra and clear intent foster harmony and gratitude.",
    },
  },
];

const havanDurationOverrides: Record<string, { hi: string; en: string }> = {
  "samanya-havan": { hi: "45 मिनट", en: "45 Minutes" },
  "vishesh-havan": { hi: "1 घंटा 30 मिनट", en: "1 Hour 30 Minutes" },
  "mahavishesh-havan": { hi: "2 घंटे", en: "2 Hours" },
  "vishesh-lal-mirch-havan": { hi: "3 घंटे", en: "3 Hours" },
};

const poojaExtras: Record<
  string,
  { samagri: { hi: string; en: string }; bestFor: { hi: string; en: string } }
> = {
  "baglamukhi-puja": {
    samagri: { hi: "पीले पुष्प, हल्दी, कवच पाठ", en: "Yellow flowers, haldi, kavach" },
    bestFor: { hi: "विजय व रक्षा संकल्प", en: "Victory & protection" },
  },
  "rudrabhishek-puja": {
    samagri: { hi: "दूध, जल, बेलपत्र, रुद्री", en: "Milk, jal, belpatra, rudri" },
    bestFor: { hi: "आरोग्य व शांति", en: "Health & peace" },
  },
  "navagraha-puja": {
    samagri: { hi: "नवधान्य, समिधा, ग्रह शांति", en: "Navdhanya, samidha, graha" },
    bestFor: { hi: "ग्रह अनुकूलता", en: "Graha harmony" },
  },
  "griha-pravesh-puja": {
    samagri: { hi: "कलश, स्वास्तिक, वास्तु पाठ", en: "Kalash, swastik, vastu path" },
    bestFor: { hi: "नए घर की बरकत", en: "New home blessings" },
  },
  "vastu-shanti-puja": {
    samagri: { hi: "पंचगव्य, दिशा पूजन, हवन", en: "Panchgavya, dish puja, havan" },
    bestFor: { hi: "ऊर्जा संतुलन", en: "Energy balance" },
  },
  "mangal-dosh-puja": {
    samagri: { hi: "लाल पुष्प, मसूर, मंगल मंत्र", en: "Red flowers, masoor, mantra" },
    bestFor: { hi: "दाम्पत्य सुख", en: "Marital harmony" },
  },
};

export default function PujaHavanPage() {
  const { lang } = useLanguage();
  const [selectedPooja, setSelectedPooja] = useState<PoojaService | null>(null);

  return (
    <main className="w-full max-w-full overflow-x-clip min-h-screen bg-[#FFF8E7] text-[#2b1810] pb-24 lg:pb-10">
      {/* 1. Hero Banner (Alternate Maa Baglamukhi Darshan Photo) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#5D1013] via-[#45070a] to-[#380205] text-[#FFF8E7] border-b-4 border-[#C59B27]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed border-[#F3C653]/25 animate-slow-spin" />

        <div className="mx-auto max-w-7xl px-4 py-7 sm:py-12 relative z-10 min-w-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left space-y-3 min-w-0">
              <p className="text-xs sm:text-sm font-bold tracking-widest text-[#F3C653]">
                {lang === "hi"
                  ? "|| जय माँ बगलामुखी • नलखेड़ा ||"
                  : "|| JAI MAA BAGLAMUKHI • NALKHEDA ||"}
              </p>
              <h1 className="text-2xl sm:text-5xl font-extrabold text-[#F3C653] leading-tight">
                {lang === "hi" ? "हवन एवं पूजा सेवाएं" : "Havan & Pooja Services"}
              </h1>
              <p className="max-w-xl mx-auto lg:mx-0 text-xs sm:text-base text-[#f5e7cb] leading-relaxed">
                {lang === "hi"
                  ? "आचार्य कपिल शर्मा जी के मार्गदर्शन में शुद्ध संकल्प, कवच पाठ और शास्त्रोक्त हवन-पूजा अनुष्ठान।"
                  : "Scriptural sankalp, kavach recitation, and Vedic havans guided by Acharya Kapil Sharma Ji."}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="#havan-section"
                  className="card-sheen inline-flex items-center gap-2 rounded-full bg-[#F3C653] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold text-[#380205] hover:bg-white hover:-translate-y-0.5 active:scale-[0.98] transition shadow-lg"
                >
                  {lang === "hi" ? "हवन विवरण देखें" : "View Havans"}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`tel:+91${siteConfig.phone}`}
                  aria-label="Call Now"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] hover:-translate-y-0.5 active:scale-[0.98] transition shadow-lg"
                >
                  <Phone className="h-4 w-4" />
                  {lang === "hi" ? "कॉल करें" : "Call Now"}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0">
              <div className="card-sheen group relative rounded-3xl overflow-hidden border-2 border-[#F3C653] bg-[#260204] shadow-2xl hover:shadow-[0_18px_40px_rgba(243,198,83,0.22)] transition-all duration-300">
                <div className="relative h-72 sm:h-[430px] w-full overflow-hidden bg-[#260204]">
                  <SafeImage
                    src="/images/mata-darshan1.jpg"
                    alt=""
                    fallbackLabel=""
                    className="h-full w-full object-cover scale-125 blur-2xl opacity-45"
                  />
                  <div className="absolute inset-0 p-2 sm:p-3 flex items-center justify-center">
                    <SafeImage
                      src="/images/mata-darshan1.jpg"
                      alt={
                        lang === "hi"
                          ? "माँ बगलामुखी दिव्य दर्शन"
                          : "Maa Baglamukhi Divine Darshan"
                      }
                      fallbackLabel="|| जय माँ बगलामुखी ||"
                      className="h-full w-full object-contain drop-shadow-xl group-hover:scale-[1.03] transition duration-500"
                    />
                  </div>
                </div>
                <div className="relative z-10 bg-[#260204]/95 border-t border-[#C59B27]/50 px-4 py-3 text-left">
                  <p className="text-sm sm:text-base font-extrabold text-[#F3C653]">
                    {lang === "hi"
                      ? "माँ बगलामुखी दिव्य दर्शन"
                      : "Maa Baglamukhi Divine Darshan"}
                  </p>
                  <p className="text-xs text-[#f5e7cb]">
                    {lang === "hi"
                      ? "नलखेड़ा शक्तिपीठ — शास्त्रोक्त संकल्प व सेवा"
                      : "Nalkheda Shaktipeeth — Vedic Sankalp & Seva"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:py-11 space-y-8 sm:space-y-11">
        {/* 2. Benefits */}
        <section className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md">
          <span className="text-xs font-bold uppercase tracking-wider text-[#8c5319]">
            {lang === "hi" ? "वैदिक महत्व" : "Vedic Significance"}
          </span>
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#5D1013] mb-5">
            {lang === "hi"
              ? "पूजा एवं हवन क्यों कराए जाते हैं? इसके लाभ"
              : "Why Perform Puja & Havan? Key Benefits"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefitsList.map((b, i) => {
              const Icon = b.icon;
              return (
                <div
                  key={i}
                  className="card-sheen rounded-2xl bg-[#FFF8E7] p-4 sm:p-5 border border-[#C59B27]/60 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#5D1013] active:scale-[0.99] transition-all duration-300"
                >
                  <div className="inline-flex rounded-xl bg-[#5D1013] p-2.5 text-[#F3C653] mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#5D1013]">
                    {b.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4a2e1f] leading-relaxed">
                    {b.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Havan Section (Updated Timings + Details Only) */}
        <section id="havan-section">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#5D1013] inline-flex items-center gap-2">
              <Flame className="h-6 w-6 sm:h-7 sm:w-7 text-[#C59B27]" />
              {lang === "hi" ? "हवन अनुष्ठान (संपूर्ण विवरण)" : "Havan Anushthan (Full Details)"}
            </h2>
            <span className="text-xs sm:text-sm font-semibold text-[#6d3d1e]">
              {lang === "hi" ? "वैदिक संकल्प सहित" : "With Vedic Sankalp"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {havanPackages.map((pkg, idx) => {
              const durationText =
                havanDurationOverrides[pkg.id]?.[lang] ?? pkg.duration[lang];

              return (
                <article
                  key={pkg.id}
                  className="card-sheen rounded-2xl bg-white p-5 sm:p-6 gold-border shadow-md hover:-translate-y-1.5 hover:shadow-xl hover:border-[#5D1013] active:scale-[0.99] transition-all duration-300 flex flex-col justify-between min-w-0"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#C59B27]/30">
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c5319]">
                          {lang === "hi" ? `हवन #0${idx + 1}` : `HAVAN #0${idx + 1}`}
                        </span>
                        <h3 className="text-base sm:text-xl font-extrabold text-[#5D1013]">
                          {pkg.title[lang]}
                        </h3>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#5D1013] px-3.5 py-1.5 text-sm sm:text-base font-extrabold text-[#F3C653]">
                        {pkg.price}
                      </span>
                    </div>

                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#3a2216]">
                      {pkg.desc[lang]}
                    </p>

                    <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5D1013]">
                      <div className="flex items-center gap-2 rounded-xl bg-[#FFF8E7] px-3 py-2 border border-[#C59B27]/40">
                        <Clock className="h-4 w-4 text-[#C59B27] shrink-0" />
                        <span>{durationText}</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl bg-[#FFF8E7] px-3 py-2 border border-[#C59B27]/40">
                        <ShieldCheck className="h-4 w-4 text-[#C59B27] shrink-0" />
                        <span>{pkg.vidhi[lang]}</span>
                      </div>
                    </div>

                    <ul className="mt-3.5 space-y-1.5">
                      {pkg.highlights[lang].map((point, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 text-xs sm:text-sm text-[#4a2e1f]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#5D1013] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#C59B27]/30 flex items-center justify-between gap-3">
                    <a
                      href={`tel:+91${siteConfig.phone}`}
                      aria-label="Call Now"
                      className="inline-flex items-center justify-center rounded-full border border-[#5D1013] p-2.5 text-[#5D1013] hover:bg-[#5D1013] hover:text-[#F3C653] active:scale-95 transition"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <Link
                      href={`/contact?puja=${encodeURIComponent(pkg.title.en)}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#5D1013] px-5 py-2 text-xs sm:text-sm font-bold text-[#F3C653] hover:bg-[#380205] active:scale-95 transition"
                    >
                      {lang === "hi" ? "हवन बुक करें" : "Book Havan"}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Pooja Section (No Duration/Time on Cards) */}
        <section className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#5D1013] inline-flex items-center gap-2">
              <Sparkles className="h-6 w-6 sm:h-7 sm:w-7 text-[#C59B27]" />
              {lang === "hi" ? "पूजा सेवाएं (विस्तृत विवरण)" : "Pooja Services (Detailed Guide)"}
            </h2>
            <span className="text-xs sm:text-sm font-semibold text-[#6d3d1e]">
              {lang === "hi" ? "पूरे विवरण के लिए क्लिक करें" : "Click for full details"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {poojaServices.map((pooja) => {
              const extra = poojaExtras[pooja.id];
              return (
                <button
                  key={pooja.id}
                  type="button"
                  onClick={() => setSelectedPooja(pooja)}
                  className="card-sheen group rounded-2xl overflow-hidden border-2 border-[#C59B27] bg-[#FFF8E7] shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:ring-2 hover:ring-[#F3C653] hover:border-[#5D1013] active:scale-[0.98] transition-all duration-300 text-left flex flex-col justify-between"
                >
                  <div className="h-52 w-full overflow-hidden">
                    <SafeImage
                      src={pooja.image}
                      alt={pooja.title[lang]}
                      fallbackLabel={pooja.title[lang]}
                      className="h-full w-full object-cover object-top group-hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm sm:text-base font-extrabold text-[#5D1013]">
                          {pooja.title[lang]}
                        </p>
                        {extra && (
                          <span className="shrink-0 rounded-full bg-[#5D1013]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#5D1013]">
                            {extra.bestFor[lang]}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4a2e1f] leading-relaxed">
                        {pooja.benefit[lang]}
                      </p>
                      {extra && (
                        <p className="text-[11px] text-[#6d3d1e] flex items-center gap-1.5">
                          <Flower2 className="h-3.5 w-3.5 text-[#C59B27] shrink-0" />
                          <span>{extra.samagri[lang]}</span>
                        </p>
                      )}
                    </div>
                    <div className="pt-2 border-t border-[#C59B27]/30 flex items-center justify-end text-[11px] font-bold text-[#5D1013]">
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                        {lang === "hi" ? "विवरण" : "Details"}
                        <Eye className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. Quick Contact Strip */}
        <section className="rounded-3xl bg-gradient-to-r from-[#5D1013] to-[#380205] p-5 sm:p-8 text-[#FFF8E7] border-2 border-[#C59B27] shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#F3C653]">
              {lang === "hi" ? "मुहूर्त एवं संकल्प परामर्श" : "Muhurat & Sankalp Guidance"}
            </h2>
            <p className="text-xs sm:text-sm text-[#e8d9bd] mt-1">
              {siteConfig.name[lang]} • {siteConfig.temple[lang]}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:+91${siteConfig.phone}`}
              aria-label="Call Now"
              className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] active:scale-[0.98] transition"
            >
              <Phone className="h-4 w-4" />
              {lang === "hi" ? "कॉल करें" : "Call Now"}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F3C653] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#380205] hover:bg-white active:scale-[0.98] transition"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </section>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#380205] border-t-2 border-[#C59B27] p-2.5 grid grid-cols-2 gap-2">
        <a
          href={`tel:+91${siteConfig.phone}`}
          aria-label="Call Now"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#16A34A] py-2.5 text-xs font-bold text-white active:scale-95 transition"
        >
          <Phone className="h-4 w-4" />
          {lang === "hi" ? "कॉल करें" : "Call Now"}
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F3C653] py-2.5 text-xs font-bold text-[#380205] active:scale-95 transition"
        >
          <ArrowRight className="h-4 w-4" />
          {lang === "hi" ? "बुक करें" : "Book Now"}
        </Link>
      </div>

      {/* Separate Pooja Detail Modal (No Duration/Time) */}
      {selectedPooja && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setSelectedPooja(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-[#FFF8E7] gold-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPooja(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/75 p-2 text-white hover:bg-[#5D1013]"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative h-64 w-full overflow-hidden bg-[#260204]">
              <SafeImage
                src={selectedPooja.image}
                alt=""
                fallbackLabel=""
                className="h-full w-full object-cover scale-125 blur-2xl opacity-45"
              />
              <div className="absolute inset-0 p-2 flex items-center justify-center">
                <SafeImage
                  src={selectedPooja.image}
                  alt={selectedPooja.title[lang]}
                  fallbackLabel={selectedPooja.title[lang]}
                  className="h-full w-full object-contain drop-shadow-xl"
                />
              </div>
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-extrabold text-[#5D1013]">
                {selectedPooja.title[lang]}
              </h3>
              <p className="text-sm text-[#3a2216] leading-relaxed">
                {selectedPooja.benefit[lang]}
              </p>
              {poojaExtras[selectedPooja.id] && (
                <p className="text-xs font-semibold text-[#5D1013] flex items-center gap-1.5">
                  <Flower2 className="h-4 w-4 text-[#C59B27]" />
                  {lang === "hi" ? "संकल्प सामग्री:" : "Samagri:"}{" "}
                  {poojaExtras[selectedPooja.id].samagri[lang]}
                </p>
              )}
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href={`/contact?puja=${encodeURIComponent(selectedPooja.title.en)}`}
                  onClick={() => setSelectedPooja(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#5D1013] px-5 py-2.5 text-sm font-bold text-[#F3C653]"
                >
                  {lang === "hi" ? "पूजा बुक करें" : "Book Puja"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:+91${siteConfig.phone}`}
                  aria-label="Call Now"
                  className="inline-flex items-center justify-center rounded-full bg-[#16A34A] p-2.5 text-white"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
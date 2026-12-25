"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Quote,
  Star,
  Phone,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  MapPin,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { testimonialsData, siteConfig } from "@/data/siteData";

interface DevoteeStory {
  id: number;
  type: "havan" | "puja";
  name: { hi: string; en: string };
  city: { hi: string; en: string };
  ritual: { hi: string; en: string };
  quote: { hi: string; en: string };
  outcome: { hi: string; en: string };
}

const devoteeStories: DevoteeStory[] = [
  {
    id: 101,
    type: "havan",
    name: { hi: "नरेश शर्मा", en: "Naresh Sharma" },
    city: { hi: "नलखेड़ा", en: "Nalkheda" },
    ritual: { hi: "महाविशेष हवन", en: "Mahavishesh Havan" },
    quote: {
      hi: "आचार्य कपिल शर्मा जी की पूजा से हमारे घर में सुख-शांति और सकारात्मकता आई है।",
      en: "With Acharya Kapil Sharma Ji's puja, peace and positivity came into our home.",
    },
    outcome: {
      hi: "पारिवारिक शांति व संकल्प पूर्णता",
      en: "Family harmony & sankalp completion",
    },
  },
  {
    id: 102,
    type: "havan",
    name: { hi: "महेश गुप्ता", en: "Mahesh Gupta" },
    city: { hi: "आगर मालवा", en: "Agar Malwa" },
    ritual: { hi: "विशेष हवन", en: "Vishesh Havan" },
    quote: {
      hi: "इनके द्वारा कराए गए हवन से मेरे व्यापार में अद्भुत वृद्धि हुई है।",
      en: "The havan performed by him brought remarkable growth to my business.",
    },
    outcome: {
      hi: "व्यापार में स्थिरता व आत्मविश्वास",
      en: "Business steadiness & clarity",
    },
  },
  {
    id: 103,
    type: "puja",
    name: { hi: "पूजा जैन", en: "Pooja Jain" },
    city: { hi: "उज्जैन", en: "Ujjain" },
    ritual: { hi: "माँ बगलामुखी पूजा", en: "Maa Baglamukhi Puja" },
    quote: {
      hi: "बहुत ही सरल और भक्तिभाव से पूजा करवाते हैं, धन्यवाद आचार्य जी।",
      en: "He performs the puja with great simplicity and devotion. Thank you Acharya Ji.",
    },
    outcome: {
      hi: "दर्शन व कवच पाठ का सुगम अनुभव",
      en: "Smooth darshan & kavach experience",
    },
  },
  {
    id: 104,
    type: "puja",
    name: { hi: "राहुल पाटीदार", en: "Rahul Patidar" },
    city: { hi: "इंदौर", en: "Indore" },
    ritual: { hi: "रुद्राभिषेक पूजा", en: "Rudrabhishek Puja" },
    quote: {
      hi: "संकल्प से लेकर समापन तक हर विधि स्पष्ट और व्यवस्थित रही।",
      en: "From sankalp to completion, every ritual step was clear and well organized.",
    },
    outcome: {
      hi: "मानसिक शांति व अनुशासन",
      en: "Mental calm & disciplined vidhi",
    },
  },
  {
    id: 105,
    type: "puja",
    name: { hi: "संदीप जोशी", en: "Sandeep Joshi" },
    city: { hi: "कोटा", en: "Kota" },
    ritual: { hi: "गृह प्रवेश पूजा", en: "Griha Pravesh Puja" },
    quote: {
      hi: "नए घर के अनुष्ठान के बाद परिवार में शांति और विश्वास का अनुभव हुआ।",
      en: "After the new home ritual, our family felt calm and reassured.",
    },
    outcome: {
      hi: "नए निवास में शुभ ऊर्जा",
      en: "Auspicious start for new home",
    },
  },
  {
    id: 106,
    type: "puja",
    name: { hi: "अनीता वर्मा", en: "Anita Verma" },
    city: { hi: "भोपाल", en: "Bhopal" },
    ritual: { hi: "नवग्रह शांति पूजा", en: "Navagraha Shanti Puja" },
    quote: {
      hi: "यात्रा और मुहूर्त का मार्गदर्शन समय पर मिला, जिससे पूरा अनुष्ठान सुगम रहा।",
      en: "Timely travel and muhurat guidance made the entire ritual smooth.",
    },
    outcome: {
      hi: "समय पर मुहूर्त व पूर्ण मार्गदर्शन",
      en: "Timely muhurat coordination",
    },
  },
];

const filters = [
  { key: "all", label: { hi: "सभी अनुभव", en: "All Stories" } },
  { key: "havan", label: { hi: "हवन", en: "Havan" } },
  { key: "puja", label: { hi: "पूजा", en: "Pooja" } },
] as const;

export default function TestimonialsPage() {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<"all" | "havan" | "puja">("all");

  const visibleStories = useMemo(() => {
    if (activeFilter === "all") return devoteeStories;
    return devoteeStories.filter((s) => s.type === activeFilter);
  }, [activeFilter]);

  return (
    <main className="w-full max-w-full overflow-x-clip min-h-screen bg-[#FFF8E7] text-[#2b1810] pb-24 lg:pb-10">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#5D1013] via-[#45070a] to-[#380205] text-[#FFF8E7] border-b-4 border-[#C59B27]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed border-[#F3C653]/25 animate-slow-spin" />
        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 text-center space-y-2.5 relative z-10">
          <p className="text-xs sm:text-sm font-bold tracking-widest text-[#F3C653]">
            {lang === "hi"
              ? "|| जय माँ बगलामुखी • नलखेड़ा ||"
              : "|| JAI MAA BAGLAMUKHI • NALKHEDA ||"}
          </p>
          <h1 className="text-2xl sm:text-5xl font-extrabold text-[#F3C653]">
            {lang === "hi" ? "अनुभव" : "Testimonial"}
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-base text-[#f5e7cb]">
            {lang === "hi"
              ? "नलखेड़ा शक्तिपीठ में हवन एवं पूजा संपन्न कराने वाले श्रद्धालुओं के अनुभव।"
              : "Experiences shared by devotees after completing havans and pujas in Nalkheda."}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:py-11 space-y-8 sm:space-y-10">
        {/* Trust Metrics Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white p-4 gold-border shadow-sm flex items-center gap-3">
            <div className="rounded-xl bg-[#5D1013] p-2.5 text-[#F3C653]">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-[#5D1013]">4.9 / 5.0</p>
              <p className="text-xs text-[#6d3d1e]">
                {lang === "hi" ? "श्रद्धालु रेटिंग" : "Devotee Rating"}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-4 gold-border shadow-sm flex items-center gap-3">
            <div className="rounded-xl bg-[#5D1013] p-2.5 text-[#F3C653]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-[#5D1013]">100%</p>
              <p className="text-xs text-[#6d3d1e]">
                {lang === "hi" ? "वैदिक संकल्प व पारदर्शिता" : "Vedic Sankalp Clarity"}
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-4 gold-border shadow-sm flex items-center gap-3">
            <div className="rounded-xl bg-[#5D1013] p-2.5 text-[#F3C653]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold text-[#5D1013]">5,000+</p>
              <p className="text-xs text-[#6d3d1e]">
                {lang === "hi" ? "संपन्न हवन व पूजा" : "Completed Rituals"}
              </p>
            </div>
          </div>
        </section>

        {/* Top Highlight Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonialsData.map((item, idx) => (
            <article
              key={`top-review-${idx}`}
              className="card-sheen rounded-2xl bg-gradient-to-br from-[#5D1013] to-[#380205] text-[#FFF8E7] p-5 border-2 border-[#C59B27] shadow-lg hover:-translate-y-1 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Quote className="h-6 w-6 text-[#F3C653]" />
                  <div className="flex gap-0.5 text-[#F3C653]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-white leading-relaxed">
                  “{item.text[lang]}”
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-[#C59B27]/35 text-xs sm:text-sm font-bold text-[#F3C653] flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {item.name[lang]} • {item.city[lang]}
              </p>
            </article>
          ))}
        </section>

        {/* Photo-Free Editorial Story Cards */}
        <section className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#5D1013]">
                {lang === "hi" ? "श्रद्धालुओं के अनुभव" : "Devotee Experiences"}
              </h2>
              <p className="text-xs sm:text-sm text-[#7a4b2a] mt-0.5">
                {lang === "hi"
                  ? "हवन और पूजा के बाद साझा किए गए विचार"
                  : "Reflections shared after havans and pujas"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const active = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setActiveFilter(f.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold transition ${
                      active
                        ? "bg-[#5D1013] text-[#F3C653] shadow"
                        : "bg-[#FFF8E7] text-[#5D1013] border border-[#C59B27] hover:bg-[#5D1013]/10"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {f.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleStories.map((story) => {
              const initial = story.name[lang].trim().charAt(0);
              return (
                <article
                  key={`story-${story.id}`}
                  className="card-sheen rounded-2xl border-2 border-[#C59B27]/75 bg-[#FFF8E7] p-5 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-[#5D1013] transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5D1013] text-sm font-extrabold text-[#F3C653] border border-[#C59B27]">
                          {initial}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-extrabold text-[#5D1013] truncate inline-flex items-center gap-1">
                            <span>{story.name[lang]}</span>
                            <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0" />
                          </p>
                          <p className="text-xs text-[#7a4b2a] flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#C59B27] shrink-0" />
                            <span>{story.city[lang]}</span>
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#5D1013] px-2.5 py-0.5 text-[10px] font-bold text-[#F3C653] shrink-0">
                        {story.ritual[lang]}
                      </span>
                    </div>

                    <div className="flex gap-0.5 text-[#C59B27]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-[#3a2216] leading-relaxed">
                      “{story.quote[lang]}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#C59B27]/40 flex items-center justify-between gap-2 text-[11px] font-bold text-[#5D1013]">
                    <span className="text-[#7a4b2a]">{story.outcome[lang]}</span>
                    <Link
                      href={`/contact?puja=${encodeURIComponent(story.ritual.en)}`}
                      className="inline-flex items-center gap-1 shrink-0 hover:underline"
                    >
                      {lang === "hi" ? "बुक करें" : "Book"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* CTA Strip */}
        <section className="rounded-3xl bg-gradient-to-r from-[#5D1013] to-[#380205] p-5 sm:p-8 text-[#FFF8E7] border-2 border-[#C59B27] shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#F3C653]">
              {lang === "hi" ? "अपने संकल्प के लिए संपर्क करें" : "Connect for Your Sankalp"}
            </h2>
            <p className="text-xs sm:text-sm text-[#e8d9bd] mt-1">
              {siteConfig.name[lang]} • {siteConfig.temple[lang]}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:+91${siteConfig.phone}`}
              aria-label="Call Now"
              className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] transition"
            >
              <Phone className="h-4 w-4" />
              {lang === "hi" ? "कॉल करें" : "Call Now"}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F3C653] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#380205] hover:bg-white transition"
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
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#16A34A] py-2.5 text-xs font-bold text-white"
        >
          <Phone className="h-4 w-4" />
          {lang === "hi" ? "कॉल करें" : "Call Now"}
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F3C653] py-2.5 text-xs font-bold text-[#380205]"
        >
          <ArrowRight className="h-4 w-4" />
          {lang === "hi" ? "बुक करें" : "Book Now"}
        </Link>
      </div>
    </main>
  );
}
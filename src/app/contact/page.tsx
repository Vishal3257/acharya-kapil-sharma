"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  ArrowRight,
  Navigation,
  Train,
  Plane,
  Car,
  Clock,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { havanPackages, poojaServices, siteConfig } from "@/data/siteData";

const routeGuides = [
  {
    icon: Car,
    title: { hi: "सड़क मार्ग (सबसे आसान)", en: "By Road (Most Convenient)" },
    points: {
      hi: [
        "उज्जैन से लगभग 85–95 किमी (आगर मालवा होकर सीधा मार्ग)।",
        "इंदौर से लगभग 145–160 किमी (राज्य राजमार्ग / NH कनेक्टिविटी)।",
        "कोटा / झालावाड़ की ओर से सुसनेर-नलखेड़ा मार्ग से पहुँचा जा सकता है।",
      ],
      en: [
        "Around 85–95 km from Ujjain (direct route via Agar Malwa).",
        "Around 145–160 km from Indore with highway connectivity.",
        "Accessible from Kota / Jhalawar side via Susner–Nalkheda road.",
      ],
    },
  },
  {
    icon: Train,
    title: { hi: "रेल मार्ग", en: "By Train" },
    points: {
      hi: [
        "निकटतम प्रमुख जंक्शन: उज्जैन जंक्शन व नागदा / कोटा मार्ग के स्टेशन।",
        "स्टेशन से टैक्सी, बस या निजी वाहन से नलखेड़ा मंदिर पहुँचे।",
      ],
      en: [
        "Nearest major hubs: Ujjain Junction and regional rail corridors.",
        "Continue to Nalkheda by taxi, bus, or private cab.",
      ],
    },
  },
  {
    icon: Plane,
    title: { hi: "हवाई मार्ग", en: "By Air" },
    points: {
      hi: [
        "निकटतम एयरपोर्ट: देवी अहिल्याबाई होल्कर एयरपोर्ट, इंदौर।",
        "एयरपोर्ट से प्री-बुक कैब लेकर नलखेड़ा शक्तिपीठ आ सकते हैं।",
      ],
      en: [
        "Nearest airport: Devi Ahilya Bai Holkar Airport, Indore.",
        "Hire a cab from the airport for direct transfer to Nalkheda.",
      ],
    },
  },
];

function ContactContent() {
  const { lang } = useLanguage();
  const searchParams = useSearchParams();
  const preselectedPuja = searchParams.get("puja");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotra, setGotra] = useState("");
  const [cityState, setCityState] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState(
    `${havanPackages[0].title.en} (${havanPackages[0].price})`
  );
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedPuja) return;
    const matchedHavan = havanPackages.find(
      (h) => h.title.en.toLowerCase() === preselectedPuja.toLowerCase()
    );
    if (matchedHavan) {
      setService(`${matchedHavan.title.en} (${matchedHavan.price})`);
      return;
    }
    const matchedPooja = poojaServices.find(
      (p) => p.title.en.toLowerCase() === preselectedPuja.toLowerCase()
    );
    if (matchedPooja) {
      setService(matchedPooja.title.en);
      return;
    }
    setService(preselectedPuja);
  }, [preselectedPuja]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines =
      lang === "hi"
        ? [
            "नमस्ते आचार्य कपिल शर्मा जी,",
            `नाम: ${name}`,
            `मोबाइल: ${phone}`,
            gotra ? `गोत्र: ${gotra}` : "",
            cityState ? `शहर / राज्य: ${cityState}` : "",
            date ? `संभावित तिथि: ${date}` : "",
            `सेवा: ${service}`,
            notes ? `विशेष विवरण: ${notes}` : "",
          ]
        : [
            "Namaste Acharya Kapil Sharma Ji,",
            `Name: ${name}`,
            `Mobile: ${phone}`,
            gotra ? `Gotra: ${gotra}` : "",
            cityState ? `City / State: ${cityState}` : "",
            date ? `Preferred Date: ${date}` : "",
            `Service: ${service}`,
            notes ? `Notes: ${notes}` : "",
          ];

    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
        lines.filter(Boolean).join("\n")
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  };

  const mapsQueryUrl =
    "https://www.google.com/maps/search/?api=1&query=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh";

  return (
    <main className="w-full max-w-full overflow-x-clip min-h-screen bg-[#FFF8E7] text-[#2b1810] pb-24 lg:pb-12">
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
            {lang === "hi" ? "संपर्क एवं मंदिर मार्ग" : "Contact & Temple Directions"}
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-base text-[#f5e7cb]">
            {lang === "hi"
              ? "हवन-पूजा बुकिंग, संकल्प परामर्श, लाइव लोकेशन मैप और नलखेड़ा शक्तिपीठ पहुँचने की संपूर्ण जानकारी।"
              : "Havan & puja booking, sankalp guidance, live map, and travel directions to Nalkheda."}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:py-11 space-y-8 sm:space-y-10">
        {/* Direct Contact Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a
            href={`tel:+91${siteConfig.phone}`}
            className="card-sheen rounded-2xl bg-white p-5 gold-border shadow-sm hover:-translate-y-1 transition flex items-start gap-3.5"
          >
            <div className="rounded-xl bg-[#16A34A] p-2.5 text-white shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase text-[#7a4b2a]">
                {lang === "hi" ? "सीधा कॉल" : "Direct Call"}
              </p>
              <p className="text-base sm:text-lg font-extrabold text-[#5D1013]">
                +91 {siteConfig.phone}
              </p>
              <p className="text-xs text-[#4a2e1f] mt-0.5">
                {lang === "hi" ? "मुहूर्त व संकल्प हेतु संपर्क" : "For muhurat & sankalp"}
              </p>
            </div>
          </a>

          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="card-sheen rounded-2xl bg-white p-5 gold-border shadow-sm hover:-translate-y-1 transition flex items-start gap-3.5"
          >
            <div className="rounded-xl bg-[#5D1013] p-2.5 text-[#F3C653] shrink-0">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase text-[#7a4b2a]">WhatsApp</p>
              <p className="text-base sm:text-lg font-extrabold text-[#5D1013]">
                {lang === "hi" ? "तुरंत बुकिंग चैट" : "Instant Booking Chat"}
              </p>
              <p className="text-xs text-[#4a2e1f] mt-0.5">
                {lang === "hi" ? "गोत्र व तिथि भेजें" : "Share gotra & date"}
              </p>
            </div>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="card-sheen rounded-2xl bg-white p-5 gold-border shadow-sm hover:-translate-y-1 transition flex items-start gap-3.5"
          >
            <div className="rounded-xl bg-[#5D1013] p-2.5 text-[#F3C653] shrink-0">
              <Mail className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase text-[#7a4b2a]">Email</p>
              <p className="text-sm sm:text-base font-extrabold text-[#5D1013] truncate">
                {siteConfig.email}
              </p>
              <p className="text-xs text-[#4a2e1f] mt-0.5">
                {lang === "hi" ? "विस्तृत अनुष्ठान पूछताछ" : "Detailed ritual inquiry"}
              </p>
            </div>
          </a>
        </section>

        {/* Booking Form + Interactive Map */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md space-y-4 min-w-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#5D1013]">
                {lang === "hi" ? "हवन / पूजा बुकिंग फॉर्म" : "Havan / Pooja Booking Form"}
              </h2>
              {preselectedPuja && (
                <span className="rounded-full bg-[#FFF8E7] border border-[#C59B27] px-3 py-1 text-xs font-bold text-[#5D1013]">
                  {preselectedPuja}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder={lang === "hi" ? "आपका पूरा नाम *" : "Your Full Name *"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder={lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder={lang === "hi" ? "गोत्र (संकल्प हेतु)" : "Gotra (for Sankalp)"}
                value={gotra}
                onChange={(e) => setGotra(e.target.value)}
                className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder={lang === "hi" ? "शहर / राज्य" : "City / State"}
                value={cityState}
                onChange={(e) => setCityState(e.target.value)}
                className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
              >
                {havanPackages.map((pkg) => (
                  <option key={pkg.id} value={`${pkg.title.en} (${pkg.price})`}>
                    {pkg.title[lang]} — {pkg.price}
                  </option>
                ))}
                {poojaServices.map((p) => (
                  <option key={p.id} value={p.title.en}>
                    {p.title[lang]}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
              />
            </div>

            <textarea
              rows={3}
              placeholder={
                lang === "hi"
                  ? "उद्देश्य या यात्रा से जुड़ा कोई प्रश्न (वैकल्पिक)"
                  : "Purpose or travel note (optional)"
              }
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-[#C59B27]/70 bg-[#FFF8E7]/50 px-4 py-2.5 text-sm"
            />

            <button
              type="submit"
              className="card-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5D1013] py-3 text-sm font-bold text-[#F3C653] hover:bg-[#380205] transition"
            >
              <Send className="h-4 w-4" />
              {lang === "hi" ? "WhatsApp पर संकल्प भेजें" : "Send Sankalp on WhatsApp"}
            </button>

            {submitted && (
              <p className="text-xs font-semibold text-[#15803D] flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {lang === "hi"
                  ? "WhatsApp चैट तैयार हो गई है। यदि विंडो न खुले तो ऊपर दिए WhatsApp बटन से संपर्क करें।"
                  : "WhatsApp message prepared. Use the WhatsApp card above if it did not open."}
              </p>
            )}
          </form>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-white gold-border shadow-md flex flex-col min-w-0">
            <div className="px-4 sm:px-5 py-3.5 bg-[#5D1013] text-[#FFF8E7] flex items-center justify-between gap-2">
              <span className="font-bold text-xs sm:text-sm text-[#F3C653] flex items-center gap-2 truncate">
                <MapPin className="h-4 w-4 shrink-0" />
                {siteConfig.temple[lang]}
              </span>
              <a
                href={mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#F3C653] px-3 py-1 text-[11px] font-extrabold text-[#380205] shrink-0 hover:bg-white transition"
              >
                <Navigation className="h-3 w-3" />
                {lang === "hi" ? "दिशा देखें" : "Directions"}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <iframe
              title="Maa Baglamukhi Mandir Nalkheda Live Map"
              src="https://www.google.com/maps?q=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh&output=embed"
              className="w-full flex-1 min-h-[300px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* How to Reach Mandir Guide */}
        <section className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c5319]">
                {lang === "hi" ? "यात्रा मार्गदर्शिका" : "Travel Guide"}
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#5D1013]">
                {lang === "hi"
                  ? "माँ बगलामुखी मंदिर, नलखेड़ा कैसे पहुँचें?"
                  : "How to Reach Baglamukhi Mandir, Nalkheda"}
              </h2>
            </div>
            <a
              href={mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#5D1013] px-4 py-2 text-xs sm:text-sm font-bold text-[#F3C653] hover:bg-[#380205] transition"
            >
              <Navigation className="h-4 w-4" />
              {lang === "hi" ? "Google Maps खोलें" : "Open Google Maps"}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {routeGuides.map((route, idx) => {
              const Icon = route.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FFF8E7] p-5 border border-[#C59B27]/60 space-y-2.5"
                >
                  <div className="inline-flex items-center gap-2 rounded-xl bg-[#5D1013] px-3 py-2 text-[#F3C653]">
                    <Icon className="h-4 w-4" />
                    <span className="text-xs sm:text-sm font-extrabold">
                      {route.title[lang]}
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#3a2216] leading-relaxed">
                    {route.points[lang].map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#5D1013] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-[#380205] text-[#FFF8E7] p-4 sm:p-5 border border-[#C59B27] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-start sm:items-center gap-2.5">
              <Clock className="h-5 w-5 text-[#F3C653] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                {lang === "hi"
                  ? "सुझाव: हवन या विशेष अनुष्ठान के लिए 1–2 दिन पहले समय व गोत्र की पुष्टि कर लें।"
                  : "Tip: Confirm your muhurat and gotra 1–2 days prior for havans or special rituals."}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[#F3C653] font-bold shrink-0">
              <ShieldCheck className="h-4 w-4" />
              {siteConfig.experienceYears[lang]}
            </span>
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
        <a
          href={`https://wa.me/${siteConfig.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F3C653] py-2.5 text-xs font-bold text-[#380205]"
        >
          <ArrowRight className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#FFF8E7] flex items-center justify-center p-6 text-[#5D1013] font-bold">
          Loading...
        </main>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
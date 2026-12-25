"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Phone,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Quote,
  Star,
  Eye,
  Send,
  Calendar,
  Award,
  Users,
  HeartHandshake,
  ChevronDown,
  BookOpen,
  X,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  siteConfig,
  havanPackages,
  poojaServices,
  galleryItems,
  testimonialsData,
  PoojaService,
} from "@/data/siteData";
import SafeImage from "@/components/SafeImage";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

function RevealBox({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-section ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

const mataSlides = [
  {
    src: "/images/baglamukhi3.jpg",
    title: { hi: "माँ पीताम्बरा बगलामुखी दर्शन", en: "Maa Pitambara Baglamukhi Darshan" },
    sub: {
      hi: "नलखेड़ा शक्तिपीठ — शत्रु बाधा शांति व विजय संकल्प",
      en: "Nalkheda Shaktipeeth — Peace, protection & sankalp",
    },
  },
  {
    src: "/images/mata-darshan1.jpg",
    title: { hi: "माँ बगलामुखी दिव्य श्रृंगार", en: "Maa Baglamukhi Divine Shringar" },
    sub: {
      hi: "पावन आरती दर्शन एवं मनोकामना पूर्ति आशीर्वाद",
      en: "Sacred aarti darshan and blessings",
    },
  },
  {
    src: "/images/mandir-nalkheda.jpg",
    title: { hi: "प्राचीन बगलामुखी मंदिर परिसर", en: "Sacred Baglamukhi Temple Complex" },
    sub: {
      hi: "लखुंदर नदी के तट पर स्थित आध्यात्मिक ऊर्जा केंद्र",
      en: "Spiritual heritage site on Lakhundar riverbanks",
    },
  },
];

const ritualPillars = [
  {
    title: { hi: "गोत्र संकल्प", en: "Gotra Sankalp" },
    desc: { hi: "हर यजमान के नाम व गोत्र से व्यक्तिगत संकल्प", en: "Personalized sankalp with gotra" },
  },
  {
    title: { hi: "108 औषधि हवन", en: "108 Herb Havan" },
    desc: { hi: "दुर्लभ जड़ी-बूटियों एवं शुद्ध घी से आहुति", en: "Sacred herbs & pure ghee ahuti" },
  },
  {
    title: { hi: "कवच एवं पाठ", en: "Kavach & Path" },
    desc: { hi: "बगलामुखी कवच, स्तोत्र एवं शांति पाठ", en: "Baglamukhi Kavach & shanti path" },
  },
  {
    title: { hi: "मुहूर्त मार्गदर्शन", en: "Muhurat Guidance" },
    desc: { hi: "तिथि, नक्षत्र व यात्रा का सटीक परामर्श", en: "Accurate tithi & travel guidance" },
  },
];

const faqs = [
  {
    q: {
      hi: "हवन या पूजा बुक करने के लिए क्या जानकारी चाहिए?",
      en: "What details are required to book a havan or puja?",
    },
    a: {
      hi: "संकल्प के लिए आपका पूरा नाम, गोत्र, शहर और संभावित तिथि आवश्यक है। कॉल आइकन या WhatsApp से तुरंत संपर्क करें।",
      en: "Full name, gotra for sankalp, city, and preferred date are required. Use the call button or WhatsApp.",
    },
  },
  {
    q: {
      hi: "हवन और पूजा कार्ड में क्या अंतर है?",
      en: "How are Havan and Pooja cards different?",
    },
    a: {
      hi: "हवन कार्ड्स में अवधि, विधि, शुल्क और मुख्य बिंदु हैं; पूजा कार्ड्स पर क्लिक करके अलग से पूरा विवरण व बुकिंग खोली जा सकती है।",
      en: "Havan cards show duration, vidhi, and fee; Pooja cards open a separate detail modal with booking.",
    },
  },
  {
    q: {
      hi: "क्या हिंदी और इंग्लिश दोनों भाषाओं में पढ़ा जा सकता है?",
      en: "Does the website support both Hindi and English?",
    },
    a: {
      hi: "हाँ, ऊपर दिए गए EN / हिंदी बटन से तुरंत भाषा बदली जा सकती है।",
      en: "Yes, switch instantly using the EN / हिंदी button in the top bar.",
    },
  },
];

export default function HomePage() {
  const { lang } = useLanguage();

  const [mataIdx, setMataIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [selectedPooja, setSelectedPooja] = useState<PoojaService | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotra, setGotra] = useState("");
  const [cityState, setCityState] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState(
    `${havanPackages[0].title.en} (${havanPackages[0].price})`
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setMataIdx((prev) => (prev + 1) % mataSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleBooking = (e: React.FormEvent) => {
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
          ]
        : [
            "Namaste Acharya Kapil Sharma Ji,",
            `Name: ${name}`,
            `Mobile: ${phone}`,
            gotra ? `Gotra: ${gotra}` : "",
            cityState ? `City / State: ${cityState}` : "",
            date ? `Preferred Date: ${date}` : "",
            `Service: ${service}`,
          ];
    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
        lines.filter(Boolean).join("\n")
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const currentMata = mataSlides[mataIdx];
  const currentReview = testimonialsData[reviewIdx % testimonialsData.length];

  return (
    <main className="w-full max-w-full overflow-x-clip bg-[#FFF8E7] text-[#2b1810] pb-20 lg:pb-0">
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#5D1013] via-[#45070a] to-[#380205] text-[#FFF8E7] border-b-4 border-[#C59B27]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed border-[#F3C653]/25 animate-slow-spin" />

        <div className="mx-auto max-w-7xl px-4 py-9 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center relative z-10 min-w-0">
          <div className="lg:col-span-7 text-center lg:text-left space-y-3.5 min-w-0">
            <p className="text-[11px] sm:text-sm font-bold tracking-wider sm:tracking-widest text-[#F3C653]">
              {lang === "hi"
                ? "|| जय माँ बगलामुखी • नलखेड़ा ||"
                : "|| JAI MAA BAGLAMUKHI • NALKHEDA ||"}
            </p>

            <h1 className="text-2xl sm:text-5xl font-extrabold text-[#F3C653] leading-tight break-words">
              {lang === "hi"
                ? "माँ बगलामुखी दिव्य दर्शन एवं वैदिक हवन"
                : "Maa Baglamukhi Darshan & Vedic Havan"}
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-xs sm:text-base text-[#f5e7cb] leading-relaxed">
              {lang === "hi"
                ? "शत्रु बाधा शांति, ग्रह अनुकूलता, गृह शांति और मनोकामना पूर्ति के लिए शास्त्रोक्त संकल्प व अनुष्ठान।"
                : "Scriptural sankalp, obstacle relief, planetary harmony, and sacred havans in Nalkheda."}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#booking-form"
                className="card-sheen inline-flex items-center gap-2 rounded-full bg-[#F3C653] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold text-[#380205] hover:bg-white transition shadow-lg"
              >
                {lang === "hi" ? "अनुष्ठान बुक करें" : "Book Anushthan"}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:+91${siteConfig.phone}`}
                aria-label="Call Now"
                className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#15803D] transition shadow-lg"
              >
                <Phone className="h-4 w-4" />
                {lang === "hi" ? "कॉल करें" : "Call Now"}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#F3C653] bg-[#260204] shadow-2xl">
              <div className="relative h-80 sm:h-[420px] w-full overflow-hidden bg-[#260204]">
                <SafeImage
                  src={currentMata.src}
                  alt=""
                  fallbackLabel=""
                  className="h-full w-full object-cover scale-125 blur-2xl opacity-45"
                />
                <div className="absolute inset-0 p-2 sm:p-3 flex items-center justify-center">
                  <SafeImage
                    src={currentMata.src}
                    alt={currentMata.title[lang]}
                    fallbackLabel={currentMata.title[lang]}
                    className="h-full w-full object-contain drop-shadow-2xl transition duration-500"
                  />
                </div>
              </div>
              <div className="relative z-10 bg-[#260204]/95 border-t border-[#C59B27]/50 p-3.5 sm:p-4 text-left">
                <p className="text-sm sm:text-lg font-extrabold text-[#F3C653]">
                  {currentMata.title[lang]}
                </p>
                <p className="text-[11px] sm:text-xs text-[#f5e7cb]">{currentMata.sub[lang]}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setMataIdx((prev) => (prev - 1 + mataSlides.length) % mataSlides.length)
                }
                aria-label="Previous"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/65 p-2 text-[#F3C653] hover:bg-[#5D1013]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMataIdx((prev) => (prev + 1) % mataSlides.length)}
                aria-label="Next"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 rounded-full bg-black/65 p-2 text-[#F3C653] hover:bg-[#5D1013]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex justify-center gap-2">
              {mataSlides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setMataIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === mataIdx ? "w-7 bg-[#F3C653]" : "w-2.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="mx-auto max-w-7xl px-4 -mt-5 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: Award, val: "10-11+ Yrs", lbl: { hi: "आचार्य अनुभव", en: "Experience" } },
            { icon: Users, val: "5,000+", lbl: { hi: "संपन्न अनुष्ठान", en: "Rituals Done" } },
            { icon: ShieldCheck, val: "100%", lbl: { hi: "वैदिक संकल्प", en: "Vedic Sankalp" } },
            { icon: HeartHandshake, val: "4.9 ★", lbl: { hi: "भक्तों का विश्वास", en: "Devotee Trust" } },
          ].map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="card-sheen rounded-2xl bg-white p-3.5 sm:p-4 gold-border shadow-md flex items-center gap-2.5 hover:-translate-y-1 transition min-w-0"
              >
                <div className="rounded-full bg-[#5D1013] p-2 text-[#F3C653] shrink-0">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-xl font-extrabold text-[#5D1013] truncate">{s.val}</p>
                  <p className="text-[11px] sm:text-xs text-[#6d3d1e] truncate">{s.lbl[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Acharya Parichay + Pillars */}
      <RevealBox className="mx-auto max-w-7xl px-4 py-10 sm:py-12 space-y-6">
        <div className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8E7] px-3.5 py-1 text-xs font-bold text-[#5D1013] border border-[#C59B27]/50">
              <BookOpen className="h-3.5 w-3.5 text-[#C59B27]" />
              {lang === "hi" ? "अनुष्ठान संचालक" : "Ritual Acharya"}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5D1013]">
              {siteConfig.name[lang]}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#7a4b2a]">
              {siteConfig.temple[lang]} • {siteConfig.experienceYears[lang]}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#3a2216]">
              {lang === "hi"
                ? "उज्जैन महाकालेश्वर परंपरा से वैदिक अध्ययन प्राप्त आचार्य कपिल शर्मा जी द्वारा शुद्ध मंत्रोच्चार, गोत्र संकल्प और विधि-विधान से हवन एवं पूजा संपन्न कराई जाती है।"
                : "Trained in Vedic traditions, Acharya Kapil Sharma Ji conducts havans and pujas with authentic chants and personal sankalp."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#5D1013] px-5 py-2.5 text-sm font-bold text-[#F3C653] hover:bg-[#380205] transition"
            >
              {lang === "hi" ? "पंडित परिचय" : "Pandit Profile"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:+91${siteConfig.phone}`}
              aria-label="Call Now"
              className="inline-flex items-center justify-center rounded-full border border-[#5D1013] p-2.5 text-[#5D1013] hover:bg-[#5D1013] hover:text-[#F3C653] transition"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ritualPillars.map((p, idx) => (
            <div key={idx} className="rounded-2xl bg-white p-5 gold-border shadow-sm">
              <p className="text-sm font-extrabold text-[#5D1013]">{p.title[lang]}</p>
              <p className="mt-1 text-xs text-[#5a3925] leading-relaxed">{p.desc[lang]}</p>
            </div>
          ))}
        </div>
      </RevealBox>

      {/* 3. Havan Details */}
      <RevealBox className="mx-auto max-w-7xl px-4 pb-10 sm:pb-12">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5D1013] inline-flex items-center gap-2">
            <Flame className="h-7 w-7 text-[#C59B27]" />
            {lang === "hi" ? "हवन सेवाएं" : "Havan Services"}
          </h2>
          <Link href="/puja-havan" className="text-sm font-bold text-[#5D1013] underline">
            {lang === "hi" ? "सभी सेवाएं" : "All Services"}
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {havanPackages.map((pkg, idx) => (
            <article
              key={pkg.id}
              className="card-sheen rounded-2xl bg-white p-5 sm:p-6 gold-border shadow-md hover:-translate-y-1 transition flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#C59B27]/30">
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase text-[#8c5319]">
                      {lang === "hi" ? `हवन #0${idx + 1}` : `HAVAN #0${idx + 1}`}
                    </span>
                    <h3 className="text-base sm:text-xl font-extrabold text-[#5D1013]">
                      {pkg.title[lang]}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#5D1013] px-3.5 py-1 text-sm sm:text-base font-extrabold text-[#F3C653]">
                    {pkg.price}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#3a2216]">{pkg.desc[lang]}</p>
                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5D1013]">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF8E7] px-3 py-2 border border-[#C59B27]/40">
                    <Clock className="h-4 w-4 text-[#C59B27] shrink-0" />
                    {pkg.duration[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF8E7] px-3 py-2 border border-[#C59B27]/40">
                    <ShieldCheck className="h-4 w-4 text-[#C59B27] shrink-0" />
                    {pkg.vidhi[lang]}
                  </span>
                </div>
                <ul className="mt-3.5 space-y-1.5">
                  {pkg.highlights[lang].map((pt, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#4a2e1f]">
                      <CheckCircle2 className="h-4 w-4 text-[#5D1013] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#C59B27]/30 flex items-center justify-between gap-2">
                <a
                  href={`tel:+91${siteConfig.phone}`}
                  aria-label="Call Now"
                  className="inline-flex items-center justify-center rounded-full border border-[#5D1013] p-2.5 text-[#5D1013] hover:bg-[#5D1013] hover:text-[#F3C653] transition"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <Link
                  href={`/contact?puja=${encodeURIComponent(pkg.title.en)}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#5D1013] px-5 py-2 text-xs font-bold text-[#F3C653]"
                >
                  {lang === "hi" ? "बुक करें" : "Book Now"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </RevealBox>

      {/* 4. Pooja Services */}
      <RevealBox className="mx-auto max-w-7xl px-4 pb-10 sm:pb-12">
        <div className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5D1013] inline-flex items-center gap-2">
              <Sparkles className="h-7 w-7 text-[#C59B27]" />
              {lang === "hi" ? "पूजा सेवाएं" : "Pooja Services"}
            </h2>
            <span className="text-xs sm:text-sm text-[#7a4b2a] font-semibold">
              {lang === "hi" ? "विवरण के लिए कार्ड पर क्लिक करें" : "Click card for details"}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {poojaServices.map((pooja) => (
              <button
                key={pooja.id}
                type="button"
                onClick={() => setSelectedPooja(pooja)}
                className="card-sheen group rounded-2xl overflow-hidden border-2 border-[#C59B27] bg-[#FFF8E7] shadow-sm hover:-translate-y-1 transition text-left"
              >
                <div className="h-48 w-full overflow-hidden">
                  <SafeImage
                    src={pooja.image}
                    alt={pooja.title[lang]}
                    fallbackLabel={pooja.title[lang]}
                    className="h-full w-full object-cover object-top group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="bg-[#5D1013] px-4 py-3 text-[#FFF8E7] flex items-center justify-between">
                  <span className="text-sm sm:text-base font-bold text-[#F3C653]">
                    {pooja.title[lang]}
                  </span>
                  <Eye className="h-4 w-4 text-[#F3C653]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </RevealBox>

      {/* 5. Gallery Preview */}
      <RevealBox className="mx-auto max-w-7xl px-4 pb-10 sm:pb-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#5D1013]">
            {lang === "hi" ? "गैलरी" : "Gallery"}
          </h2>
          <Link href="/gallery" className="text-sm font-bold text-[#5D1013] underline">
            {lang === "hi" ? "सभी फोटो" : "All Photos"}
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPhoto(item)}
              className="card-sheen group relative rounded-2xl overflow-hidden border-2 border-[#C59B27] bg-white shadow-md text-left hover:-translate-y-1 transition"
            >
              <div className="h-52 w-full overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.title[lang]}
                  fallbackLabel={item.title[lang]}
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition duration-300"
                />
              </div>
              <span className="absolute right-3 top-3 rounded-full bg-black/75 p-2 text-[#F3C653]">
                <Eye className="h-4 w-4" />
              </span>
              <div className="p-4">
                <p className="font-bold text-[#5D1013]">{item.title[lang]}</p>
                <p className="text-xs text-[#7a4b2a]">{item.location[lang]}</p>
              </div>
            </button>
          ))}
        </div>
      </RevealBox>

      {/* 6. Testimonials Slider */}
      <RevealBox className="mx-auto max-w-7xl px-4 pb-10 sm:pb-12">
        <div className="rounded-3xl bg-gradient-to-br from-[#5D1013] to-[#380205] text-[#FFF8E7] p-5 sm:p-10 border-2 border-[#C59B27] shadow-xl">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F3C653]">
              {lang === "hi" ? "अनुभव" : "Testimonial"}
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((p) => (p - 1 + testimonialsData.length) % testimonialsData.length)
                }
                aria-label="Previous"
                className="rounded-full border border-[#F3C653] p-2 text-[#F3C653] hover:bg-[#F3C653] hover:text-[#380205]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((p) => (p + 1) % testimonialsData.length)}
                aria-label="Next"
                className="rounded-full border border-[#F3C653] p-2 text-[#F3C653] hover:bg-[#F3C653] hover:text-[#380205]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 p-5 sm:p-6 border border-[#C59B27]/40">
            <div className="flex items-center justify-between mb-3">
              <Quote className="h-7 w-7 text-[#F3C653]" />
              <div className="flex gap-1 text-[#F3C653]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-base sm:text-xl text-white">“{currentReview.text[lang]}”</p>
            <p className="mt-4 text-sm font-bold text-[#F3C653]">
              — {currentReview.name[lang]} ({currentReview.city[lang]})
            </p>
          </div>
        </div>
      </RevealBox>

      {/* 7. FAQ */}
      <RevealBox className="mx-auto max-w-5xl px-4 pb-10 sm:pb-12">
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-[#5D1013] mb-6">
          {lang === "hi" ? "अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Questions"}
        </h2>
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="rounded-2xl bg-white gold-border overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-[#5D1013]"
                >
                  <span className="text-sm sm:text-base">{item.q[lang]}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#3a2216] border-t border-[#C59B27]/25 pt-3">
                    {item.a[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </RevealBox>

      {/* 8. Booking Form + Nalkheda Map */}
      <RevealBox className="mx-auto max-w-7xl px-4 pb-6">
        <div id="booking-form" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <form
            onSubmit={handleBooking}
            className="lg:col-span-6 rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md space-y-3.5 min-w-0"
          >
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#5D1013]">
              {lang === "hi" ? "तुरंत बुकिंग करें" : "Instant Booking"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder={lang === "hi" ? "आपका नाम *" : "Your Name *"}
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
                placeholder={lang === "hi" ? "गोत्र" : "Gotra"}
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
            <button
              type="submit"
              className="card-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#5D1013] py-3 text-sm font-bold text-[#F3C653] hover:bg-[#380205]"
            >
              <Send className="h-4 w-4" />
              {lang === "hi" ? "WhatsApp पर बुकिंग भेजें" : "Send Booking on WhatsApp"}
            </button>
          </form>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-white gold-border shadow-md flex flex-col min-w-0">
            <div className="px-4 sm:px-5 py-3.5 bg-[#5D1013] text-[#FFF8E7] flex items-center justify-between gap-2">
              <span className="font-bold text-xs sm:text-sm text-[#F3C653] flex items-center gap-2 truncate">
                <MapPin className="h-4 w-4 shrink-0" />
                {siteConfig.temple[lang]}
              </span>
              <span className="text-xs text-[#e8d9bd] inline-flex items-center gap-1 shrink-0">
                <Calendar className="h-3.5 w-3.5" />
                Nalkheda
              </span>
            </div>
            <iframe
              title="Maa Baglamukhi Mandir Nalkheda Map"
              src="https://www.google.com/maps?q=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh&output=embed"
              className="w-full flex-1 min-h-[260px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </RevealBox>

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
          href="#booking-form"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F3C653] py-2.5 text-xs font-bold text-[#380205]"
        >
          <ArrowRight className="h-4 w-4" />
          {lang === "hi" ? "बुक करें" : "Book Now"}
        </a>
      </div>

      {/* Separate Pooja Detail Modal */}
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
            <div className="relative h-72 sm:h-88 w-full overflow-hidden bg-[#260204]">
              <SafeImage
                src={selectedPooja.image}
                alt=""
                fallbackLabel=""
                className="h-full w-full object-cover scale-125 blur-2xl opacity-40"
              />
              <div className="absolute inset-0 p-3 flex items-center justify-center">
                <SafeImage
                  src={selectedPooja.image}
                  alt={selectedPooja.title[lang]}
                  fallbackLabel={selectedPooja.title[lang]}
                  className="h-full w-full object-contain drop-shadow-2xl"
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

      <GalleryModal item={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </main>
  );
}
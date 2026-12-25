"use client";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  Users,
  Flower2,
  CheckCircle2,
  Quote,
  Phone,
  ArrowRight,
  Sparkles,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Landmark,
  Flame,
  Compass,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteData";
import SafeImage from "@/components/SafeImage";

export default function AboutPage() {
  const { lang } = useLanguage();

  const qualifications = [
    {
      icon: BookOpen,
      title: { hi: "वैदिक अध्ययन", en: "Vedic Education" },
      desc: {
        hi: "उज्जैन महाकालेश्वर परंपरा से शास्त्रोक्त मंत्र, संकल्प एवं कर्मकांड का अध्ययन।",
        en: "Scriptural mantras, sankalp, and ritual training in the Ujjain tradition.",
      },
    },
    {
      icon: Calendar,
      title: { hi: "अनुभव", en: "Experience" },
      desc: {
        hi: siteConfig.experienceYears.hi,
        en: siteConfig.experienceYears.en,
      },
    },
    {
      icon: Users,
      title: { hi: "परंपरा", en: "Family Lineage" },
      desc: {
        hi: "पांचवीं पीढ़ी से निरंतर पूजा-पाठ, हवन एवं धार्मिक सेवा की परंपरा।",
        en: "Five-generation heritage of Vedic rituals, havans, and devotee guidance.",
      },
    },
    {
      icon: Flower2,
      title: { hi: "विशेषता", en: "Specialty" },
      desc: {
        hi: "बगलामुखी पूजा, सामान्य-विशेष-महाहवन, 108 जड़ी-बूटी हवन एवं मुहूर्त परामर्श।",
        en: "Baglamukhi puja, tiered havans, 108-herb havan, and muhurat counsel.",
      },
    },
  ];

  const whyChoosePoints = [
    {
      hi: "संकल्प से पहले गोत्र, तिथि और उद्देश्य का स्पष्ट मार्गदर्शन",
      en: "Clear guidance on gotra, tithi, and ritual intent before sankalp",
    },
    {
      hi: "शुद्ध उच्चारण, वैदिक विधि और अनुशासन के साथ अनुष्ठान",
      en: "Disciplined execution with accurate Vedic chanting and vidhi",
    },
    {
      hi: "नलखेड़ा में बाहर से आने वाले भक्तों के लिए सरल समन्वय",
      en: "Smooth coordination for visiting devotees in Nalkheda",
    },
    {
      hi: "हवन की अवधि, चरण और प्रसाद की पारदर्शी जानकारी",
      en: "Transparent overview of havan duration, stages, and prasad",
    },
    {
      hi: "पूजा के बाद भी सकारात्मक साधना व आध्यात्मिक सुझाव",
      en: "Practical spiritual guidance after completion of the anushthan",
    },
  ];

  const whyFamousCards = [
    {
      title: { hi: "त्रिमुखी दुर्लभ स्वरूप", en: "Rare Trimukhi Form" },
      desc: {
        hi: "यहाँ माँ बगलामुखी का स्वरूप अत्यंत दुर्लभ माना जाता है, जहाँ साधक शत्रु बाधा शांति और आत्मबल के लिए दर्शन करते हैं।",
        en: "Devotees visit for rare darshan seeking relief from hostility, legal stress, and inner resolve.",
      },
    },
    {
      title: { hi: "108 जड़ी-बूटी व हवन परंपरा", en: "108-Herb Havan Tradition" },
      desc: {
        hi: "नलखेड़ा विशेष रूप से तांत्रोक्त-वैदिक हवन, कवच पाठ और अनुष्ठानों के लिए देशभर के श्रद्धालुओं में प्रसिद्ध है।",
        en: "Nalkheda is widely known across India for kavach recitation and specialized fire rituals.",
      },
    },
    {
      title: { hi: "लखुंदर नदी तट का वातावरण", en: "Lakhundar Riverbank Setting" },
      desc: {
        hi: "आगर मालवा जिले में लखुंदर नदी के किनारे बसा यह क्षेत्र साधना, शांति और संकल्प के लिए अनुकूल माना जाता है।",
        en: "Situated along the Lakhundar River in Agar Malwa, the setting supports focused spiritual practice.",
      },
    },
  ];

  const yajmanChecklist = [
    {
      hi: "यजमान का पूरा नाम, पिता/पति का नाम और गोत्र तैयार रखें।",
      en: "Keep full name, parentage, and gotra ready for sankalp.",
    },
    {
      hi: "पीले या हल्के पारंपरिक वस्त्र (मर्यादित पोशाक) को प्राथमिकता दें।",
      en: "Prefer yellow or modest traditional attire suited for temple rituals.",
    },
    {
      hi: "यात्रा और मुहूर्त की पुष्टि के लिए पहले कॉल या WhatsApp करें।",
      en: "Confirm arrival timing and muhurat in advance via call or WhatsApp.",
    },
    {
      hi: "विशेष हवन के लिए स्वास्थ्य या एलर्जी संबंधी जानकारी पहले साझा करें।",
      en: "Share any sensitivity or comfort notes before specialized havans.",
    },
  ];

  return (
    <main className="w-full max-w-full overflow-x-clip min-h-screen bg-[#FFF8E7] text-[#2b1810] pb-16 lg:pb-0">
      {/* 1. Hero Banner (No Breadcrumb, Tight Mobile Spacing) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#5D1013] via-[#43080b] to-[#380205] text-[#FFF8E7] border-b-4 border-[#C59B27]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-dashed border-[#F3C653]/25 animate-slow-spin" />

        <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 relative z-10 min-w-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left space-y-2.5 min-w-0">
              <p className="text-xs sm:text-sm font-bold tracking-widest text-[#F3C653]">
                {lang === "hi"
                  ? "|| जय माँ बगलामुखी • नलखेड़ा ||"
                  : "|| JAI MAA BAGLAMUKHI • NALKHEDA ||"}
              </p>
              <h1 className="text-2xl sm:text-5xl font-extrabold text-[#F3C653] leading-tight">
                {lang === "hi"
                  ? `${siteConfig.name.hi} से परिचय`
                  : `About ${siteConfig.name.en}`}
              </h1>
              <p className="text-xs sm:text-base text-[#f5e7cb]">
                {lang === "hi"
                  ? "|| धर्म, आस्था और सेवा के समर्पित साधक ||"
                  : "|| Dedicated Devotee of Dharma, Faith & Service ||"}
              </p>
              <p className="text-xs sm:text-sm text-[#e8d9bd]">
                {siteConfig.temple[lang]}
              </p>

              <div className="pt-2.5 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href="/puja-havan"
                  className="card-sheen inline-flex items-center gap-2 rounded-full bg-[#F3C653] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-extrabold text-[#380205] hover:bg-white transition shadow-lg"
                >
                  {lang === "hi" ? "पूजा हवन देखें" : "Explore Pooja Havan"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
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
              <div className="rounded-3xl overflow-hidden border-2 border-[#F3C653] bg-[#260204] shadow-2xl h-64 sm:h-96 animate-float-gentle">
                <SafeImage
                  src="/images/pandit-portrait.jpg"
                  alt={siteConfig.name[lang]}
                  fallbackLabel={siteConfig.name[lang]}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Acharya Biography & Sankalp Quote */}
      <section className="mx-auto max-w-7xl px-4 py-7 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#5D1013]/10 px-4 py-1 text-xs font-bold text-[#5D1013] border border-[#C59B27]/50">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B27]" />
              {lang === "hi" ? "पंडित जीवन परिचय" : "Acharya Biography"}
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#5D1013]">
              {siteConfig.name[lang]}
            </h2>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#3a2216]">
              <p>
                {lang === "hi"
                  ? "आचार्य कपिल शर्मा जी, बगलामुखी मंदिर, नलखेड़ा (आगर मालवा, मध्य प्रदेश) के प्रतिष्ठित पंडित एवं धार्मिक आचार्य हैं। इनका जीवन धर्म, भक्ति और सेवा को समर्पित है। उज्जैन महाकालेश्वर नगरी से वैदिक अध्ययन प्राप्त कर, इन्होंने हिंदू धर्म के विभिन्न अनुष्ठानों, पूजा-पाठ और हवन विधियों में गहन ज्ञान अर्जित किया है।"
                  : "Acharya Kapil Sharma Ji is a respected Vedic scholar and priest at Baglamukhi Mandir, Nalkheda (Agar Malwa, MP). Trained in Ujjain, he conducts puja, path, and havan rituals with scriptural accuracy."}
              </p>
              <p>
                {lang === "hi"
                  ? "पंडित जी को पूजा-कर्म करते हुए 10 से 11 वर्षों का अनुभव है, और इनके परिवार की पांचवीं पीढ़ी से यह परंपरा निरंतर चली आ रही है। देश-विदेश से आने वाले श्रद्धालुओं के लिए वे गोत्र संकल्प, शुभ मुहूर्त और अनुष्ठान की चरणबद्ध व्यवस्था करते हैं।"
                  : "With 10 to 11 years of experience in a five-generation ritual lineage, he coordinates sankalp, muhurat timing, and step-by-step havans for devotees."}
              </p>
            </div>

            <blockquote className="card-sheen rounded-2xl bg-white p-4 sm:p-5 gold-border shadow-sm border-l-4 border-l-[#5D1013]">
              <Quote className="h-5 w-5 text-[#C59B27] mb-1.5" />
              <p className="text-sm sm:text-lg font-bold text-[#5D1013]">
                {lang === "hi"
                  ? "“धर्म ही जीवन का आधार है, और सेवा ही सच्चा धर्म है!!”"
                  : "“Dharma is the foundation of life, and service is true dharma!!”"}
              </p>
              <footer className="mt-1.5 text-right text-xs sm:text-sm font-semibold text-[#7a4b2a]">
                — {siteConfig.name[lang]}
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5 space-y-4 min-w-0">
            <div className="rounded-2xl overflow-hidden gold-border bg-white shadow-md h-56 sm:h-64">
              <SafeImage
                src="/images/mandir-nalkheda.jpg"
                alt={siteConfig.temple[lang]}
                fallbackLabel={siteConfig.temple[lang]}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="rounded-2xl bg-white p-4 sm:p-5 gold-border shadow-md space-y-2">
              <p className="text-sm font-extrabold text-[#5D1013] flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#C59B27]" />
                {lang === "hi" ? "सीधा परामर्श एवं बुकिंग" : "Direct Consultation"}
              </p>
              <p className="text-xs sm:text-sm text-[#4a2e1f]">
                {lang === "hi"
                  ? "शुभ मुहूर्त, यात्रा समय व गोत्र संकल्प के लिए संपर्क करें।"
                  : "Reach out for muhurat confirmation, travel timing, and gotra sankalp."}
              </p>
              <div className="pt-1.5 flex flex-wrap gap-2.5">
                <a
                  href={`tel:+91${siteConfig.phone}`}
                  aria-label="Call Now"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5D1013] px-4 py-2 text-xs font-bold text-[#F3C653] hover:bg-[#380205] transition"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {lang === "hi" ? "कॉल करें" : "Call Now"}
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-2 text-xs font-bold text-white hover:bg-[#15803D] transition"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Experience & Qualifications */}
      <section className="mx-auto max-w-7xl px-4 pb-7 sm:pb-10">
        <div className="rounded-3xl bg-gradient-to-r from-[#5D1013] via-[#4a0b0e] to-[#5D1013] p-5 sm:p-8 text-[#FFF8E7] border-2 border-[#C59B27] shadow-xl">
          <h2 className="text-center text-xl sm:text-3xl font-extrabold text-[#F3C653] mb-5 sm:mb-7">
            {lang === "hi" ? "अनुभव एवं योग्यता" : "Experience & Qualifications"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 text-center">
            {qualifications.map((q, idx) => {
              const Icon = q.icon;
              return (
                <div
                  key={idx}
                  className="card-sheen rounded-2xl bg-white/10 p-4 sm:p-5 border border-[#C59B27]/40 flex flex-col items-center hover:-translate-y-1 transition"
                >
                  <div className="rounded-full bg-[#F3C653] p-2.5 text-[#380205] mb-2.5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#F3C653]">{q.title[lang]}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#f5e7cb] leading-relaxed">
                    {q.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Mandir Details: Location, Pauranik Katha & Why Famous */}
      <section className="mx-auto max-w-7xl px-4 pb-7 sm:pb-10">
        <div className="rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C59B27]/30 pb-3.5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8c5319] inline-flex items-center gap-1.5">
                <Landmark className="h-4 w-4 text-[#C59B27]" />
                {lang === "hi" ? "शक्तिपीठ विवरण" : "Temple Heritage"}
              </span>
              <h2 className="mt-1 text-xl sm:text-4xl font-extrabold text-[#5D1013]">
                {lang === "hi"
                  ? "माँ बगलामुखी मंदिर, नलखेड़ा — इतिहास एवं पौराणिक कथा"
                  : "Maa Baglamukhi Mandir, Nalkheda — Location & Legend"}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF8E7] px-3.5 py-1 text-xs font-bold text-[#5D1013] border border-[#C59B27]">
              <MapPin className="h-3.5 w-3.5 text-[#C59B27]" />
              {lang === "hi" ? "आगर मालवा, मध्य प्रदेश" : "Agar Malwa, MP"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            <div className="lg:col-span-6 space-y-3 text-sm sm:text-base leading-relaxed text-[#3a2216]">
              <h3 className="text-base sm:text-lg font-extrabold text-[#5D1013] flex items-center gap-2">
                <Compass className="h-5 w-5 text-[#C59B27]" />
                {lang === "hi" ? "कहाँ स्थित है?" : "Where Is It Located?"}
              </h3>
              <p>
                {lang === "hi"
                  ? "यह मंदिर मध्य प्रदेश के आगर मालवा जिले के नलखेड़ा कस्बे में लखुंदर नदी के तट पर स्थित है। उज्जैन, कोटा, झालावाड़ और इंदौर मार्ग से जुड़े होने के कारण भक्तों के लिए यहाँ पहुँचना सुविधाजनक है।"
                  : "Located along the Lakhundar River in Nalkheda town, Agar Malwa district (Madhya Pradesh), it is accessible from Ujjain, Indore, Kota, and Jhalawar routes."}
              </p>

              <h3 className="text-base sm:text-lg font-extrabold text-[#5D1013] flex items-center gap-2 pt-1">
                <Flame className="h-5 w-5 text-[#C59B27]" />
                {lang === "hi" ? "पौराणिक कथा" : "Pauranik Katha (Legend)"}
              </h3>
              <p>
                {lang === "hi"
                  ? "लोक-मान्यता के अनुसार द्वापर युग में महाभारत के युद्ध से पूर्व भगवान श्रीकृष्ण और पांडवों ने विजय व धर्म की रक्षा के लिए माँ बगलामुखी का स्मरण किया था। इसी परंपरा से जुड़ी मान्यता है कि यहाँ प्रकट शक्तिपीठ पर सच्चे संकल्प से की गई साधना प्रतिकूल परिस्थितियों को शांत करती है।"
                  : "According to local tradition rooted in Mahabharata lore, Lord Krishna and the Pandavas invoked Maa Baglamukhi before battle for dharma and resolution, making this site a focal point for sankalp rituals."}
              </p>
            </div>

            <div className="lg:col-span-6 rounded-2xl overflow-hidden border-2 border-[#C59B27] bg-[#FFF8E7] flex flex-col">
              <div className="bg-[#5D1013] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#F3C653] flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {siteConfig.temple[lang]}
              </div>
              <iframe
                title="Maa Baglamukhi Mandir Nalkheda Map"
                src="https://www.google.com/maps?q=Maa+Baglamukhi+Mandir+Nalkheda+Madhya+Pradesh&output=embed"
                className="w-full flex-1 min-h-[240px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
            {whyFamousCards.map((card, i) => (
              <div
                key={i}
                className="rounded-2xl bg-[#FFF8E7] p-4 border border-[#C59B27]/60 space-y-1"
              >
                <h4 className="text-sm sm:text-base font-extrabold text-[#5D1013]">{card.title[lang]}</h4>
                <p className="text-xs sm:text-sm text-[#4a2e1f] leading-relaxed">
                  {card.desc[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us + Yajman Preparation Checklist */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md">
            <h2 className="text-lg sm:text-2xl font-extrabold text-[#5D1013] mb-4">
              {lang === "hi"
                ? `क्यों चुनें ${siteConfig.name.hi} को ?`
                : `Why Choose ${siteConfig.name.en}?`}
            </h2>
            <ul className="space-y-2.5">
              {whyChoosePoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl bg-[#FFF8E7] px-3.5 py-2.5 border border-[#C59B27]/40"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5D1013] mt-0.5" />
                  <span className="text-xs sm:text-base font-medium text-[#3a2216]">
                    {pt[lang]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white p-5 sm:p-8 gold-border shadow-md flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-[#5D1013] mb-2.5">
                {lang === "hi" ? "दर्शन व संकल्प से पहले तैयारी" : "Before You Visit"}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-[#3a2216]">
                {yajmanChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-[#C59B27] shrink-0" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#5D1013] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#F3C653] hover:bg-[#380205] transition"
              >
                {lang === "hi" ? "संपर्क करें" : "Contact Us"}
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
        </div>

        <div className="mt-6 text-center">
          <p className="inline-block rounded-full bg-[#5D1013] px-6 sm:px-8 py-2 text-sm sm:text-lg font-bold text-[#F3C653] gold-border">
            {lang === "hi" ? "|| जय श्री बगलामुखी माता ||" : "|| JAI SHREE BAGLAMUKHI MATA ||"}
          </p>
        </div>
      </section>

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
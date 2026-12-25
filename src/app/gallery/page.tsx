"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, Phone, ArrowRight, Sparkles, Camera, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { galleryItems, poojaServices, siteConfig } from "@/data/siteData";
import SafeImage from "@/components/SafeImage";
import GalleryModal, { GalleryItem } from "@/components/GalleryModal";

const categories = [
  { key: "all", label: { hi: "सभी", en: "All" } },
  { key: "mandir", label: { hi: "मंदिर दर्शन", en: "Mandir" } },
  { key: "havan", label: { hi: "हवन", en: "Havan" } },
  { key: "special", label: { hi: "अनुष्ठान", en: "Special" } },
];

export default function GalleryPage() {
  const { lang } = useLanguage();
  const [activeCat, setActiveCat] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const allGalleryItems: GalleryItem[] = useMemo(() => {
    const extraRitualItems: GalleryItem[] = [
      {
        id: 101,
        category: "special",
        image: "/images/pandit-portrait.jpg",
        title: {
          hi: "आचार्य कपिल शर्मा जी",
          en: "Acharya Kapil Sharma Ji",
        },
        location: {
          hi: "बगलामुखी मंदिर, नलखेड़ा",
          en: "Baglamukhi Mandir, Nalkheda",
        },
        detail: {
          hi: "वैदिक संकल्प, गोत्र पूजन और शास्त्रोक्त हवन विधियों का मार्गदर्शन।",
          en: "Guidance for Vedic sankalp, gotra rituals, and scriptural havans.",
        },
      },
      ...poojaServices.slice(1).map((service, index) => ({
        id: 201 + index,
        category: "special",
        image: service.image,
        title: service.title,
        location: {
          hi: "नलखेड़ा, मध्य प्रदेश",
          en: "Nalkheda, Madhya Pradesh",
        },
        detail: {
          hi: service.benefit.hi,
          en: service.benefit.en,
        },
      })),
    ];

    const seenImages = new Set<string>();
    const combined: GalleryItem[] = [];

    for (const item of [...galleryItems, ...extraRitualItems]) {
      if (seenImages.has(item.image)) continue;
      seenImages.add(item.image);
      combined.push(item);
    }

    return combined;
  }, [lang]);

  const filteredItems =
    activeCat === "all"
      ? allGalleryItems
      : allGalleryItems.filter((item) => item.category === activeCat);

  const categoryBadge = (category: string) => {
    if (category === "mandir") return lang === "hi" ? "मंदिर दर्शन" : "Mandir";
    if (category === "havan") return lang === "hi" ? "हवन" : "Havan";
    return lang === "hi" ? "अनुष्ठान" : "Special";
  };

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
            {lang === "hi" ? "पावन गैलरी" : "Sacred Gallery"}
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-base text-[#f5e7cb]">
            {lang === "hi"
              ? "माँ बगलामुखी मंदिर, नलखेड़ा के दर्शन, वैदिक हवन और आचार्य कपिल शर्मा जी के अनुष्ठानों का संपूर्ण विवरण।"
              : "Complete visual showcase of darshan, Vedic havans, and rituals at Baglamukhi Mandir, Nalkheda."}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:py-10 space-y-6">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = activeCat === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCat(cat.key)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
                  active
                    ? "bg-[#5D1013] text-[#F3C653] shadow-md"
                    : "bg-white text-[#5D1013] border border-[#C59B27] hover:bg-[#5D1013]/10"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Photo Grid (Uncropped Full View) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={`gallery-${item.category}-${item.id}-${idx}`}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="card-sheen group relative rounded-2xl overflow-hidden border-2 border-[#C59B27] bg-white shadow-md text-left hover:-translate-y-1.5 hover:shadow-xl hover:ring-2 hover:ring-[#F3C653] hover:border-[#5D1013] active:scale-[0.98] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-64 w-full overflow-hidden bg-[#260204]">
                <SafeImage
                  src={item.image}
                  alt=""
                  fallbackLabel=""
                  className="h-full w-full object-cover scale-125 blur-2xl opacity-45"
                />
                <div className="absolute inset-0 p-2 flex items-center justify-center">
                  <SafeImage
                    src={item.image}
                    alt={item.title[lang]}
                    fallbackLabel={item.title[lang]}
                    className="h-full w-full object-contain drop-shadow-lg group-hover:scale-[1.03] transition duration-500"
                  />
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-[#380205]/90 border border-[#F3C653]/60 px-2.5 py-0.5 text-[10px] font-bold text-[#F3C653]">
                  {categoryBadge(item.category)}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-black/75 p-2 text-[#F3C653] group-hover:bg-[#F3C653] group-hover:text-[#380205] transition">
                  <Eye className="h-4 w-4" />
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-2 bg-white border-t border-[#C59B27]/30">
                <div>
                  <p className="text-sm sm:text-base font-extrabold text-[#5D1013]">
                    {item.title[lang]}
                  </p>
                  <p className="text-xs text-[#7a4b2a] mt-0.5 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#C59B27] shrink-0" />
                    <span>{item.location[lang]}</span>
                  </p>
                </div>
                <p className="text-xs text-[#4a2e1f] leading-relaxed">
                  {item.detail[lang]}
                </p>
                <div className="pt-2 border-t border-[#C59B27]/25 flex items-center justify-between text-[11px] font-bold text-[#5D1013]">
                  <span className="inline-flex items-center gap-1 text-[#7a4b2a]">
                    <Camera className="h-3.5 w-3.5 text-[#C59B27]" />
                    {lang === "hi" ? "पूर्ण दर्शन" : "Full View"}
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                    {lang === "hi" ? "विवरण देखें" : "Inspect"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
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

      <GalleryModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </main>
  );
}
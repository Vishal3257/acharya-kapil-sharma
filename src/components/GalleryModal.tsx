"use client";
import { X, Calendar, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteData";
import SafeImage from "@/components/SafeImage";

export interface GalleryItem {
  id: number;
  category: string;
  image: string;
  title: { hi: string; en: string };
  location: { hi: string; en: string };
  detail: { hi: string; en: string };
}

export default function GalleryModal({
  item,
  onClose,
}: {
  item: GalleryItem | null;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#FFF8E7] gold-border shadow-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-[#5D1013] transition"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <SafeImage
          src={item.image}
          alt={item.title[lang]}
          fallbackLabel={item.title[lang]}
          className="h-60 sm:h-80 w-full object-cover bg-black"
        />

        <div className="p-5 sm:p-6">
          <h3 className="text-xl sm:text-2xl font-bold text-[#5D1013]">
            {item.title[lang]}
          </h3>
          <div className="mt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-[#7a4b2a]">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4 text-[#C59B27]" />
              {item.location[lang]}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-[#C59B27]" />
              {lang === "hi" ? "वैदिक अनुष्ठान" : "Vedic Anushthan"}
            </span>
          </div>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3a2216]">
            {item.detail[lang]}
          </p>

          <a
            href={`tel:+91${siteConfig.phone}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#5D1013] px-5 py-2.5 text-sm font-semibold text-[#F3C653] hover:bg-[#380205] transition"
          >
            <Phone className="h-4 w-4" />
            {lang === "hi" ? `कॉल करें: ${siteConfig.phone}` : `Call Now: ${siteConfig.phone}`}
          </a>
        </div>
      </div>
    </div>
  );
}
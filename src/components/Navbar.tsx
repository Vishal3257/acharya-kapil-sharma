"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteData";
import SafeImage from "@/components/SafeImage";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();

  const navLinks = [
    { href: "/", label: lang === "hi" ? "होम" : "Home" },
    { href: "/about", label: lang === "hi" ? "पंडित" : "Pandit" },
    { href: "/puja-havan", label: lang === "hi" ? "पूजा हवन" : "Pooja Havan" },
    { href: "/gallery", label: lang === "hi" ? "गैलरी" : "Gallery" },
    { href: "/testimonials", label: lang === "hi" ? "अनुभव" : "Testimonial" },
    { href: "/contact", label: lang === "hi" ? "संपर्क" : "Contact" },
  ];

  const mantraText =
    lang === "hi"
      ? "ॐ ह्ल्रीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्ल्रीं ॐ स्वाहा  •  || जय माँ पीताम्बरा बगलामुखी, नलखेड़ा ||"
      : "Om Hreem Baglamukhi Sarvadushtanam Vacham Mukham Padam Stambhaya Jihvam Keelaya Buddhim Vinashaya Hreem Om Swaha  •  || Jai Maa Baglamukhi, Nalkheda ||";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip shadow-xl">
      {/* Top Strip: Continuous Mantra + Hindi/EN Toggle on Top */}
      <div className="bg-[#240103] text-[#F3C653] border-b border-[#C59B27]/50">
        <div className="mx-auto max-w-7xl px-2.5 sm:px-4 py-1.5 flex items-center justify-between gap-2 text-[11px] sm:text-xs min-w-0">
          <div className="min-w-0 flex-1 overflow-hidden whitespace-nowrap">
            <div className="inline-flex w-max animate-marquee font-semibold tracking-wide">
              <span className="mx-5 shrink-0">{mantraText}</span>
              <span className="mx-5 shrink-0" aria-hidden="true">
                {mantraText}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1 text-[#f5e7cb]">
              <MapPin className="h-3 w-3 text-[#F3C653]" />
              {lang === "hi" ? "नलखेड़ा, म.प्र." : "Nalkheda, MP"}
            </span>
            <button
              type="button"
              onClick={toggleLang}
              className="rounded-full border border-[#F3C653] bg-[#5D1013] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-[#F3C653] hover:bg-[#F3C653] hover:text-[#380205] transition whitespace-nowrap"
            >
              {lang === "hi" ? "EN" : "हिंदी"}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-[#380205]/95 backdrop-blur-md text-[#FFF8E7] border-b-2 border-[#C59B27]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-4 py-2 min-w-0">
          <Link href="/" className="flex items-center gap-2 min-w-0 shrink-0 group">
            <span className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border-2 border-[#F3C653] bg-[#5D1013] shadow-md group-hover:scale-105 transition shrink-0">
              <SafeImage
                src="/images/logo.png"
                alt={siteConfig.name[lang]}
                fallbackLabel="ॐ"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex flex-col leading-tight min-w-0">
              <span className="text-xs sm:text-sm font-extrabold text-[#F3C653] tracking-wide truncate">
                {siteConfig.name[lang]}
              </span>
              <span className="text-[10px] text-[#e8d9bd] truncate">
                {lang === "hi" ? "नलखेड़ा" : "Nalkheda"}
              </span>
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 text-xs xl:text-sm font-semibold">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 transition whitespace-nowrap ${
                    active
                      ? "bg-[#F3C653] text-[#380205] font-extrabold shadow"
                      : "text-[#FFF8E7] hover:bg-white/10 hover:text-[#F3C653]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Call Icon */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={`tel:+91${siteConfig.phone}`}
              aria-label="Call Now"
              title={lang === "hi" ? "कॉल करें" : "Call Now"}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3C653] text-[#380205] hover:bg-white transition shadow"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Call Icon + Menu */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <a
              href={`tel:+91${siteConfig.phone}`}
              aria-label="Call Now"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3C653] text-[#380205]"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-1 text-[#F3C653]"
              aria-label="Toggle Menu"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="lg:hidden bg-[#5D1013] border-t border-[#C59B27]/50 px-4 py-4 space-y-2">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-[#F3C653] text-[#380205] font-extrabold"
                      : "text-[#FFF8E7] hover:bg-white/10 hover:text-[#F3C653]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleLang}
                className="rounded-full border border-[#F3C653] px-3.5 py-1.5 text-xs font-extrabold text-[#F3C653]"
              >
                {lang === "hi" ? "Switch to EN" : "हिंदी में बदलें"}
              </button>
              <a
                href={`tel:+91${siteConfig.phone}`}
                aria-label="Call Now"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F3C653] text-[#380205]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
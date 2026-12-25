"use client";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteData";
import SafeImage from "@/components/SafeImage";

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="relative z-10 w-full max-w-full overflow-x-clip bg-[#380205] text-[#FFF8E7] mt-6">
      <div className="w-full overflow-hidden leading-none bg-[#FFF8E7] border-t border-[#C59B27]/40">
        <svg
          viewBox="0 0 1440 64"
          className="block w-full h-5 sm:h-8"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,24 C240,60 480,-8 720,28 C960,64 1200,4 1440,32 L1440,64 L0,64 Z"
            fill="#C59B27"
          />
          <path
            d="M0,32 C240,64 480,2 720,36 C960,64 1200,12 1440,40 L1440,64 L0,64 Z"
            fill="#380205"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
        {/* Brand */}
        <div className="space-y-2.5 min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="h-10 w-10 rounded-full overflow-hidden border-2 border-[#F3C653] bg-[#5D1013] shrink-0">
              <SafeImage
                src="/images/logo.png"
                alt={siteConfig.name[lang]}
                fallbackLabel="ॐ"
                className="h-full w-full object-cover"
              />
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-[#F3C653] leading-tight truncate">
                {siteConfig.name[lang]}
              </h3>
              <p className="text-[11px] text-[#e8d9bd]">
                {lang === "hi" ? "वैदिक हवन एवं पूजा" : "Vedic Havan & Puja"}
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#e8d9bd] flex items-start gap-2">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#F3C653]" />
            <span>{siteConfig.temple[lang]}</span>
          </p>
        </div>

        {/* Quick Links */}
        <div className="min-w-0">
          <h4 className="font-bold text-sm text-[#F3C653] mb-2.5">
            {lang === "hi" ? "त्वरित लिंक" : "Quick Links"}
          </h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#e8d9bd]">
            <li><Link href="/" className="hover:text-[#F3C653] transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-[#F3C653] transition">Pandit</Link></li>
            <li><Link href="/puja-havan" className="hover:text-[#F3C653] transition">Pooja Havan</Link></li>
            <li><Link href="/gallery" className="hover:text-[#F3C653] transition">Gallery</Link></li>
            <li><Link href="/testimonials" className="hover:text-[#F3C653] transition">Testimonial</Link></li>
            <li><Link href="/contact" className="hover:text-[#F3C653] transition">Contact</Link></li>
          </ul>
        </div>

        {/* Social Media (Globe icon removed) */}
        <div className="min-w-0">
          <h4 className="font-bold text-sm text-[#F3C653] mb-2.5">
            {lang === "hi" ? "सोशल मीडिया" : "Follow Us"}
          </h4>
          <div className="flex items-center gap-3 flex-wrap">
            <a
              href={siteConfig.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF0000] text-white hover:scale-110 transition shadow"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.4 3.6-6.4 3.6Z" />
              </svg>
            </a>

            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white hover:scale-110 transition shadow"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white hover:scale-110 transition shadow"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Contact */}
        <div className="min-w-0">
          <h4 className="font-bold text-sm text-[#F3C653] mb-2.5">
            {lang === "hi" ? "संपर्क करें" : "Contact Us"}
          </h4>
          <div className="space-y-2 text-xs sm:text-sm text-[#e8d9bd]">
            <a
              href={`tel:+91${siteConfig.phone}`}
              aria-label="Call Now"
              className="inline-flex items-center gap-2 hover:text-[#F3C653] transition"
            >
              <span className="rounded-full bg-[#F3C653]/20 p-1.5 text-[#F3C653]">
                <Phone className="h-3.5 w-3.5" />
              </span>
              {lang === "hi" ? "सीधा कॉल करें" : "Direct Call"}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 hover:text-[#F3C653] transition break-all"
            >
              <span className="rounded-full bg-[#F3C653]/20 p-1.5 text-[#F3C653]">
                <Mail className="h-3.5 w-3.5" />
              </span>
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright — pb-20 on mobile so sticky bar never covers Prism Infotech Solution */}
      <div className="border-t border-[#C59B27]/35 pt-3.5 pb-20 lg:pb-5 px-4 text-center text-xs sm:text-sm text-[#e8d9bd]">
        <p>© 2026 {siteConfig.name[lang]}. All Rights Reserved.</p>
        <p className="mt-1.5">
          Designed by{" "}
          <a
            href="https://prisminfotechsolution.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#F3C653]/15 border border-[#F3C653]/50 px-3 py-0.5 font-bold text-[#F3C653] hover:bg-[#F3C653] hover:text-[#380205] transition"
          >
            Prism Infotech Solution
          </a>
        </p>
      </div>
    </footer>
  );
}
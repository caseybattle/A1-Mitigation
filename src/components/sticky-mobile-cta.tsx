"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import type { SiteContent } from "@/lib/site-content";

interface StickyMobileCtaProps {
  content: SiteContent;
}

export function StickyMobileCta({ content }: StickyMobileCtaProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > window.innerHeight * 0.9);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      data-polish="sticky-mobile-cta"
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-[#d9aa3f]/40 bg-[#070707]/94 p-3 shadow-2xl shadow-black/40 backdrop-blur transition duration-300 md:hidden ${
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <a
        href={content.phoneHref}
        className="mx-auto flex min-h-14 max-w-md items-center justify-center gap-3 rounded-md bg-[#b41219] px-5 py-3 text-center text-base font-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
      >
        <Phone aria-hidden="true" className="size-5" />
        {content.primaryCta}
      </a>
    </div>
  );
}

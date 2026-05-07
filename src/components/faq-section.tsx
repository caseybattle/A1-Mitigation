import { CircleHelp, Phone } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

interface FaqSectionProps {
  content: SiteContent;
}

export function FaqSection({ content }: FaqSectionProps) {
  return (
    <section id="faq" className="bg-white px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#b8872a]">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[#111] sm:text-5xl">
            Quick answers before you call.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#3c3529]">
            These answers cover the common first questions. For active water,
            fire, smoke, or mold damage, calling is still the fastest path.
          </p>
          <a
            href={content.phoneHref}
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-[#b41219] px-5 py-3 text-base font-black text-white shadow-lg shadow-black/15 transition hover:bg-[#941117] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8872a]"
          >
            <Phone aria-hidden="true" className="size-5" />
            {content.phoneDisplay}
          </a>
        </div>

        <div className="grid gap-3">
          {content.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-md border border-[#e3d5b3] bg-[#fffaf0] p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-start gap-4 text-left font-black text-[#111] marker:hidden">
                <CircleHelp
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-[#b8872a]"
                />
                <span className="flex-1">{faq.question}</span>
                <span className="text-[#b8872a] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 pl-9 text-sm leading-6 text-[#4b453c]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

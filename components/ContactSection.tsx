"use client";

import type { CSSProperties } from "react";

const iconProps = {
  className: "h-5 w-5",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

const reveal = (delay = 0) => ({
  style: { "--hb-y": "12px", animationDelay: `${delay}s` } as CSSProperties,
});

export default function ContactSection() {
  return (
    <section id="contact" className="bg-paper text-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
        <div
          className="hb-reveal"
          style={{ "--hb-y": "12px" } as CSSProperties}
        >
          <h2 className="max-w-3xl font-serif text-4xl font-normal leading-[1.08] tracking-tight md:text-5xl lg:text-[3.5rem]">
            Contact Us
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Have questions? We&apos;re here to help you start your journey to
            Japan.
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          {/* Contact info — three ruled columns */}
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {/* Address */}
            <div
              {...reveal(0)}
              className="hb-reveal border-t border-navy/30 pt-6"
            >
              <div className="mb-4 flex items-center gap-3 text-navy">
                <svg {...iconProps}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <h3 className="eyebrow font-sans">ADDRESS</h3>
              </div>
              <p className="text-base leading-relaxed text-ink">
                No.104,Kandy Road, Yakkala, Sri Lanka
              </p>
            </div>

            {/* Phone */}
            <div
              {...reveal(0.05)}
              className="hb-reveal border-t border-navy/30 pt-6"
            >
              <div className="mb-4 flex items-center gap-3 text-navy">
                <svg {...iconProps}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <h3 className="eyebrow font-sans">PHONE</h3>
              </div>
              <div className="space-y-1 text-base text-ink">
                <p>
                  <a
                    href="tel:+94332320332"
                    className="transition-colors hover:text-navy hover:underline"
                  >
                    033 2320332
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+94741095696"
                    className="transition-colors hover:text-navy hover:underline"
                  >
                    074 1095696
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div
              {...reveal(0.1)}
              className="hb-reveal border-t border-navy/30 pt-6"
            >
              <div className="mb-4 flex items-center gap-3 text-navy">
                <svg {...iconProps}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <h3 className="eyebrow font-sans">EMAIL</h3>
              </div>
              <div className="space-y-1 break-all text-base text-ink">
                <p>
                  <a
                    href="mailto:info@hayabusaint.com"
                    className="transition-colors hover:text-navy hover:underline"
                  >
                    info@hayabusaint.com
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:hayabusaofficeworks@gmail.com"
                    className="transition-colors hover:text-navy hover:underline"
                  >
                    hayabusaofficeworks@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Message CTA */}
          <div
            {...reveal(0.1)}
            className="hb-reveal mt-16 grid gap-8 border-t border-stone pt-12 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-8">
              <h3 className="font-serif text-2xl text-navy md:text-3xl">
                Send us a Message
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                Have any questions? Fill out our contact form and we&apos;ll get
                back to you as soon as possible.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <a href="/contact" className="btn btn-primary px-8 py-3.5">
                Go to Contact Form →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

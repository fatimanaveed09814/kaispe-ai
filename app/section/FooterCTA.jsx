import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn, ensureFullStop } from "@/lib/utils";

export default function FooterCTA({
    whiteTitle,
    greyTitle,
    description,
    href,
    label,
    secondary,
    className,
  }) {
    return (
      <section className={cn("pt-24 lg:pt-32 pb-24 lg:pb-32", className)}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-3xl bg-foreground text-background px-8 py-16 lg:px-20 lg:py-24">
            <div
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{
                backgroundImage: "url('/footer-cta-image.png')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "calc(100% + 3.5rem) calc(50% - 1.75rem)",
                backgroundSize: "auto 155%",
              }}
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 z-[2] pointer-events-none bg-[size:24px_24px]"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl lg:text-5xl font-display tracking-tight leading-[1.2] text-balance text-white font-semibold">
                {greyTitle ? whiteTitle : ensureFullStop(whiteTitle)}{" "}
                <span className="text-[#FFFFFF40]">{ensureFullStop(greyTitle)}</span>
              </h2>
              <p className="mt-8 text-lg text-background/70 leading-relaxed">{description}</p>
              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <Link
                  href={href}
                  className="group inline-flex items-center justify-center gap-2 bg-white text-[#1D1D1D] hover:bg-white/80 rounded-full h-14 px-8"
                >
                  {label}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                {secondary && (
                  <Link
                    href={secondary.href}
                    className="inline-flex items-center justify-center rounded-full h-14 px-8 border border-[#FFFFFF] hover:bg-[#FFFFFF40]/10 text-white"
                  >
                    {secondary.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
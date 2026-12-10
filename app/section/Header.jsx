"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import siteData from "../data.json";
import { cn } from "@/lib/utils";
import { useLenis } from "@/components/SmoothScroll";

const mainNav = siteData.header;

/** Pixels scrolled over which the header eases from full width to compact. */
const HEADER_SCROLL_RANGE = 100;

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function mix(from, to, t) {
  return from + (to - from) * t;
}

function scrollProgress(scrollY, reducedMotion) {
  if (reducedMotion) return scrollY > 20 ? 1 : 0;
  return clamp01(scrollY / HEADER_SCROLL_RANGE);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [progress, setProgress] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      setProgress(scrollProgress(scrollY, reducedMotionQuery.matches));
    };

    update();

    if (lenis) {
      lenis.on("scroll", update);
      return () => lenis.off("scroll", update);
    }

    window.addEventListener("scroll", update, { passive: true });
    reducedMotionQuery.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      reducedMotionQuery.removeEventListener("change", update);
    };
  }, [lenis]);

  const t = isMobileMenuOpen ? 1 : progress;

  const headerInset = mix(0, 16, t);
  const navMaxWidth = mix(1400, 1200, t);
  const barHeight = mix(80, 56, t);
  const logoHeight = mix(36, 28, t);
  const headerBgOpacity = mix(1, 0, t);
  const navBgOpacity = mix(0, 0.85, t);
  const navBlur = mix(0, 24, t);
  const navRadius = mix(0, 16, t);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isChildActive = (href) =>
    pathname === href || (href.length > 1 && pathname.startsWith(`${href}/`));

  const isNavItemActive = (item) => {
    if (item.children?.length) {
      return item.children.some((child) => isChildActive(child.href));
    }
    return item.href ? isChildActive(item.href) : false;
  };

  const navTriggerClassName = (active) =>
    cn(
      "text-sm transition-colors inline-flex items-center gap-1 py-2 bg-transparent border-0 p-0 font-inherit cursor-default",
      active ? "text-foreground" : "text-foreground/70 hover:text-foreground",
    );

  return (
    <header
      className="fixed z-50"
      style={{
        top: headerInset,
        left: headerInset,
        right: headerInset,
        backgroundColor: `rgba(245, 245, 242, ${headerBgOpacity})`,
      }}
    >
      <nav
        aria-label="Main"
        className="mx-auto"
        style={{
          maxWidth: navMaxWidth,
          borderRadius: navRadius,
          backgroundColor: `rgba(245, 245, 242, ${navBgOpacity})`,
          backdropFilter: navBlur > 0 ? `blur(${navBlur}px)` : undefined,
          WebkitBackdropFilter: navBlur > 0 ? `blur(${navBlur}px)` : undefined,
          border: t > 0 ? `1px solid rgba(0, 0, 0, ${mix(0, 0.1, t)})` : "1px solid transparent",
          boxShadow:
            t > 0
              ? `0 10px 15px -3px rgba(0, 0, 0, ${mix(0, 0.08, t)}), 0 4px 6px -4px rgba(0, 0, 0, ${mix(0, 0.06, t)})`
              : undefined,
        }}
      >
        <div
          className="flex items-center justify-between px-6 lg:px-8"
          style={{ height: barHeight }}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label="KAISPE.ai home">
            <Image
              src="/logo.png"
              alt="KAISPE.ai"
              width={439}
              height={101}
              priority
              className="h-auto w-auto"
              style={{ height: logoHeight }}
            />
          </Link>

          <ul className="hidden md:flex items-center gap-10">
            {mainNav.map((item) => {
              const active = isNavItemActive(item);

              return (
              <li key={item.name} className="relative group">
                {item.children ? (
                  <button
                    type="button"
                    className={navTriggerClassName(active)}
                    aria-haspopup="true"
                    aria-expanded="false"
                  >
                    {item.name}
                    <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" aria-hidden="true" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={navTriggerClassName(active)}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                )}
                {item.children && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 pointer-events-none translate-y-1 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 transition-all duration-200">
                    <ul data-lenis-prevent className="w-[24rem] max-w-[calc(100vw-2rem)] rounded-2xl border border-[#D0D0D0] bg-[#F5F5F2] p-2 shadow-xl">
                      {item.children.map((child, index) => {
                        const childActive = isChildActive(child.href);

                        return (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="group/link flex items-center gap-3.5 rounded-xl px-3 py-3.5 transition-colors hover:bg-background/50 focus-visible:bg-background/50"
                            >
                              <span
                                className={cn(
                                  "flex size-11 shrink-0 items-center justify-center rounded-xl border font-mono text-xs transition-colors",
                                  childActive
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-foreground/20 text-foreground group-hover/link:border-foreground group-hover/link:bg-foreground group-hover/link:text-background",
                                )}
                              >
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-base font-display font-semibold tracking-tight text-foreground">
                                  {child.name}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                                    {child.description}
                                  </span>
                                )}
                              </span>
                              <ArrowRight
                                className="size-4 shrink-0 text-foreground/60 transition-transform group-hover/link:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/solutions/try-an-agent"
              className="text-foreground/70 hover:text-foreground transition-colors"
              style={{ fontSize: mix(14, 12, t) }}
            >
              Try an Agent
            </Link>
            <Link
              href="/contact-us"
              className="inline-flex items-center bg-foreground hover:bg-foreground/90 text-background rounded-full transition-colors"
              style={{
                height: mix(36, 32, t),
                paddingLeft: mix(24, 16, t),
                paddingRight: mix(24, 16, t),
                fontSize: mix(14, 12, t),
              }}
            >
              Contact us
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 relative z-50"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        data-lenis-prevent
        className={cn(
          "md:hidden fixed inset-0 bg-background z-40 overflow-y-auto transition-opacity duration-300",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        <div className="flex flex-col min-h-full px-8 pt-28 pb-8 gap-8">
          {mainNav.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <p className="text-4xl font-display">{item.name}</p>
              ) : (
                <Link href={item.href} className="text-4xl font-display">
                  {item.name}
                </Link>
              )}
              {item.children && (
                <ul className="mt-3 flex flex-col gap-2 pl-1">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href} className="text-muted-foreground hover:text-foreground">
                        {child.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div className="mt-auto flex gap-4 pt-8 border-t border-foreground/10">
            <Link
              href="/solutions/try-an-agent"
              className="flex-1 inline-flex items-center justify-center rounded-full h-14 border border-foreground/20"
            >
              Try an Agent
            </Link>
            <Link
              href="/contact-us"
              className="flex-1 inline-flex items-center justify-center rounded-full h-14 bg-foreground text-background"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
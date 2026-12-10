"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  Suspense,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const LenisContext = createContext(null);

export function useLenis() {
  return useContext(LenisContext);
}

function scrollWindowToTop(lenis) {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  }
}

function LenisRouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []);

  useLayoutEffect(() => {
    scrollWindowToTop(lenis);

    const { hash } = window.location;
    if (!hash) return;

    const scrollToHash = () => {
      if (lenis) {
        lenis.scrollTo(hash);
      } else {
        document.querySelector(hash)?.scrollIntoView();
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToHash);
    });
  }, [pathname, lenis]);

  // After paint / late layout, override browser scroll restoration (e.g. returning to /solutions/try-an-agent).
  useEffect(() => {
    if (window.location.hash) return;
    scrollWindowToTop(lenis);
    const t = window.setTimeout(() => scrollWindowToTop(lenis), 0);
    return () => window.clearTimeout(t);
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null);
  const rafIdRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const destroyLenis = () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
        setLenis(null);
      }
    };

    const startLenis = () => {
      if (lenisRef.current || reducedMotionQuery.matches) return;

      const instance = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
      });

      lenisRef.current = instance;
      setLenis(instance);

      const onRaf = (time) => {
        instance.raf(time);
        rafIdRef.current = requestAnimationFrame(onRaf);
      };
      rafIdRef.current = requestAnimationFrame(onRaf);
    };

    const onReducedMotionChange = () => {
      if (reducedMotionQuery.matches) {
        destroyLenis();
      } else {
        startLenis();
      }
    };

    startLenis();
    reducedMotionQuery.addEventListener("change", onReducedMotionChange);

    return () => {
      reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
      destroyLenis();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <Suspense fallback={null}>
        <LenisRouteSync />
      </Suspense>
      {children}
    </LenisContext.Provider>
  );
}
"use client";

import {
  createContext,
  useContext,
  useEffect,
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

function LenisRouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    lenis.reset();
    const { hash } = window.location;
    if (hash) {
      lenis.scrollTo(hash);
    }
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
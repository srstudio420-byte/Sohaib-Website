"use client";

import { useEffect, useRef } from "react";

/** Silent looping video that only downloads and plays while it is on screen. */
export default function LoopVideo({ src, poster, label, className }: { src: string; poster?: string; label?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.getAttribute("src")) v.src = src;
        v.play().catch(() => {});
        return;
      }
      v.pause();
      // Still downloading: drop it, or it holds up the videos that are on screen.
      if (v.networkState === HTMLMediaElement.NETWORK_LOADING) {
        v.removeAttribute("src");
        v.load();
      }
    });
    io.observe(v);
    return () => {
      io.disconnect();
      v.removeAttribute("src");
    };
  }, [src]);

  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}

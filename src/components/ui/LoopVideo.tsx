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
      // Not fully downloaded: drop it. Even a paused one keeps its connection and
      // holds up the videos that are on screen.
      const got = v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0;
      if (v.getAttribute("src") && !(got >= v.duration - 0.1)) {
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

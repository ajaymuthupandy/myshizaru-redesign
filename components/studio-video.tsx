"use client";

import { useEffect, useRef, useState } from "react";

// The original "Welcome at Shizaru" studio walkthrough. Autoplays muted only when the
// visitor has not asked for reduced motion; otherwise it shows the poster with controls.
export function StudioVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(query.matches);
      const video = ref.current;
      if (!video) return;
      if (query.matches) video.pause();
      else video.play().catch(() => {});
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src="/media/welcome-at-shizaru.mp4"
      poster="/media/studio-poster.webp"
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label="Walkthrough of the Shizaru hot studio on Nusa Lembongan"
    />
  );
}

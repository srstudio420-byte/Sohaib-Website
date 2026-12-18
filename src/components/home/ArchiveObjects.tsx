"use client";

import { useId } from "react";
import type { ArchiveObject } from "@/data/archive";

/**
 * Built-in glossy "3D-style" icons for the Visual Archive sections.
 * Pure SVG in the theme colours. Each one is replaced automatically as soon as
 * you set `objectImage` (a transparent PNG render) in src/data/archive.ts.
 */

/** Shared metal / glass gradients, prefixed with a unique id per icon. */
function Metal({ p }: { p: string }) {
  return (
    <>
      <linearGradient id={`${p}-chrome`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fdf6ee" />
        <stop offset="0.35" stopColor="#b9b3aa" />
        <stop offset="0.55" stopColor="#6f6a64" />
        <stop offset="0.8" stopColor="#d9d3ca" />
        <stop offset="1" stopColor="#8b857d" />
      </linearGradient>
      <linearGradient id={`${p}-dark`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a4a48" />
        <stop offset="0.5" stopColor="#182725" />
        <stop offset="1" stopColor="#070f0e" />
      </linearGradient>
      <radialGradient id={`${p}-glass`} cx="38%" cy="32%" r="70%">
        <stop offset="0" stopColor="#f5dabf" />
        <stop offset="0.25" stopColor="#2f7a72" />
        <stop offset="0.7" stopColor="#0f3d3a" />
        <stop offset="1" stopColor="#03100f" />
      </radialGradient>
      <linearGradient id={`${p}-shine`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </>
  );
}

function FolderIcon({ p }: { p: string }) {
  return (
    <svg viewBox="0 0 120 92" className="h-full w-full drop-shadow-[0_18px_22px_rgba(108,21,30,0.3)]" aria-hidden>
      <defs>
        <Metal p={p} />
        <linearGradient id={`${p}-back`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a1d29" />
          <stop offset="1" stopColor="#4a0e14" />
        </linearGradient>
        <linearGradient id={`${p}-front`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a52a37" />
          <stop offset="0.6" stopColor="#c9606a" />
          <stop offset="1" stopColor="#f5dabf" />
        </linearGradient>
      </defs>
      <path d="M8 10c0-4 3-7 7-7h26c3 0 5 1 7 3l6 6h50c4 0 7 3 7 7v58c0 4-3 7-7 7H15c-4 0-7-3-7-7z" fill={`url(#${p}-back)`} />
      <rect x="18" y="14" width="80" height="40" rx="4" fill="#fdf6ee" transform="rotate(-4 58 34)" />
      <rect x="24" y="18" width="76" height="40" rx="4" fill="#f5dabf" transform="rotate(3 62 38)" />
      <path d="M4 32c0-4 3-7 7-7h98c4 0 7 3 7 7l-4 46c0 4-3 7-7 7H15c-4 0-7-3-7-7z" fill={`url(#${p}-front)`} />
      <path d="M8 30h104c2 0 3 1 3 3l-1 8H6l-1-8c0-2 1-3 3-3z" fill={`url(#${p}-shine)`} />
    </svg>
  );
}

/** Compact cinema camera (box body, top handle, big lens), side view. */
function CinemaCameraIcon({ p }: { p: string }) {
  return (
    <svg viewBox="0 0 140 110" className="h-full w-full drop-shadow-[0_20px_22px_rgba(15,61,58,0.35)]" aria-hidden>
      <defs><Metal p={p} /></defs>
      {/* top handle */}
      <rect x="30" y="12" width="52" height="9" rx="4.5" fill={`url(#${p}-dark)`} />
      <rect x="34" y="18" width="6" height="14" rx="2" fill={`url(#${p}-dark)`} />
      <rect x="72" y="18" width="6" height="14" rx="2" fill={`url(#${p}-dark)`} />
      {/* body */}
      <rect x="14" y="30" width="78" height="60" rx="9" fill={`url(#${p}-dark)`} />
      <rect x="14" y="30" width="78" height="20" rx="9" fill={`url(#${p}-shine)`} opacity="0.5" />
      {/* side vents */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={24 + i * 9} y="62" width="5" height="18" rx="2.5" fill="#05100f" opacity="0.8" />
      ))}
      <circle cx="80" cy="40" r="3" fill="#a52a37" />
      {/* lens barrel */}
      <rect x="90" y="36" width="34" height="48" rx="6" fill={`url(#${p}-chrome)`} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={95 + i * 7} y="36" width="2.5" height="48" fill="#4a4640" opacity="0.5" />
      ))}
      <ellipse cx="124" cy="60" rx="7" ry="24" fill={`url(#${p}-chrome)`} />
      <ellipse cx="125" cy="60" rx="5" ry="19" fill={`url(#${p}-glass)`} />
      <ellipse cx="123.5" cy="52" rx="1.6" ry="5" fill="#fff" opacity="0.7" />
    </svg>
  );
}

/** Mirrorless stills camera, front view. */
function CameraIcon({ p }: { p: string }) {
  return (
    <svg viewBox="0 0 130 100" className="h-full w-full drop-shadow-[0_20px_22px_rgba(15,61,58,0.35)]" aria-hidden>
      <defs><Metal p={p} /></defs>
      {/* viewfinder hump */}
      <path d="M46 26l8-14h30l8 14z" fill={`url(#${p}-dark)`} />
      <rect x="96" y="18" width="14" height="8" rx="3" fill="#6c151e" />
      {/* body */}
      <rect x="6" y="26" width="118" height="62" rx="11" fill={`url(#${p}-dark)`} />
      <rect x="6" y="26" width="118" height="18" rx="11" fill={`url(#${p}-shine)`} opacity="0.45" />
      {/* grip */}
      <rect x="6" y="26" width="26" height="62" rx="11" fill="#071211" />
      <rect x="10" y="34" width="4" height="46" rx="2" fill="#fff" opacity="0.08" />
      {/* lens */}
      <circle cx="72" cy="58" r="31" fill={`url(#${p}-chrome)`} />
      <circle cx="72" cy="58" r="25" fill="#0a1514" />
      <circle cx="72" cy="58" r="19" fill={`url(#${p}-glass)`} />
      <circle cx="72" cy="58" r="8" fill="#020807" opacity="0.7" />
      <ellipse cx="64" cy="49" rx="5" ry="3" fill="#fff" opacity="0.55" transform="rotate(-30 64 49)" />
    </svg>
  );
}

/** Twisted glossy loops, the classic motion-design shape. */
function MotionIcon({ p }: { p: string }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_20px_24px_rgba(108,21,30,0.35)]" aria-hidden>
      <defs>
        <linearGradient id={`${p}-loop`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5dabf" />
          <stop offset="0.35" stopColor="#a52a37" />
          <stop offset="0.65" stopColor="#6c151e" />
          <stop offset="1" stopColor="#2f7a72" />
        </linearGradient>
        <linearGradient id={`${p}-loop2`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7a72" />
          <stop offset="0.5" stopColor="#0f3d3a" />
          <stop offset="1" stopColor="#f5dabf" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="60" rx="44" ry="20" fill="none" stroke={`url(#${p}-loop2)`} strokeWidth="13" transform="rotate(60 60 60)" />
      <ellipse cx="60" cy="60" rx="44" ry="20" fill="none" stroke={`url(#${p}-loop)`} strokeWidth="13" transform="rotate(-20 60 60)" />
      <ellipse cx="60" cy="60" rx="44" ry="20" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2.5" transform="rotate(-20 60 57)" />
    </svg>
  );
}

/** Retro metallic studio microphone on a round base. */
function MicIcon({ p }: { p: string }) {
  return (
    <svg viewBox="0 0 100 130" className="h-full w-full drop-shadow-[0_20px_22px_rgba(15,61,58,0.35)]" aria-hidden>
      <defs><Metal p={p} /></defs>
      <ellipse cx="50" cy="116" rx="36" ry="10" fill={`url(#${p}-chrome)`} />
      <ellipse cx="50" cy="113" rx="30" ry="7" fill={`url(#${p}-shine)`} />
      <rect x="45" y="70" width="10" height="44" rx="3" fill={`url(#${p}-chrome)`} />
      <rect x="40" y="70" width="20" height="7" rx="3" fill="#6c151e" />
      <rect x="22" y="6" width="56" height="66" rx="24" fill={`url(#${p}-chrome)`} />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x="27" y={16 + i * 5.6} width="46" height="2.6" rx="1.3" fill="#2a2622" opacity="0.75" />
      ))}
      <rect x="22" y="36" width="56" height="4" fill="#fdf6ee" opacity="0.5" />
      <rect x="30" y="10" width="8" height="54" rx="4" fill="#fff" opacity="0.35" />
    </svg>
  );
}

/** AI chip with a sparkle. */
function AiIcon({ p }: { p: string }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full drop-shadow-[0_20px_22px_rgba(15,61,58,0.35)]" aria-hidden>
      <defs>
        <Metal p={p} />
        <linearGradient id={`${p}-chip`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7a72" />
          <stop offset="0.55" stopColor="#0f3d3a" />
          <stop offset="1" stopColor="#061a18" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} fill={`url(#${p}-chrome)`}>
          <rect x={32 + i * 16} y="10" width="6" height="16" rx="2" />
          <rect x={32 + i * 16} y="94" width="6" height="16" rx="2" />
          <rect x="10" y={32 + i * 16} width="16" height="6" rx="2" />
          <rect x="94" y={32 + i * 16} width="16" height="6" rx="2" />
        </g>
      ))}
      <rect x="22" y="22" width="76" height="76" rx="16" fill={`url(#${p}-chip)`} />
      <rect x="22" y="22" width="76" height="30" rx="16" fill={`url(#${p}-shine)`} opacity="0.4" />
      <rect x="34" y="34" width="52" height="52" rx="10" fill="none" stroke="#f5dabf" strokeOpacity="0.35" strokeWidth="1.5" />
      <text x="60" y="70" textAnchor="middle" fontFamily="var(--font-poppins), sans-serif" fontWeight="700" fontSize="26" fill="#f5dabf">
        AI
      </text>
      <path d="M96 6l3.5 9.5L109 19l-9.5 3.5L96 32l-3.5-9.5L83 19l9.5-3.5z" fill="#a52a37" />
    </svg>
  );
}

const icons: Record<ArchiveObject, (props: { p: string }) => React.ReactElement> = {
  folder: FolderIcon,
  "cinema-camera": CinemaCameraIcon,
  camera: CameraIcon,
  motion: MotionIcon,
  mic: MicIcon,
  ai: AiIcon,
};

/** Natural width / height of each icon, so the wrapper keeps its shape. */
export const objectRatio: Record<ArchiveObject, string> = {
  folder: "120/92",
  "cinema-camera": "140/110",
  camera: "130/100",
  motion: "1/1",
  mic: "100/130",
  ai: "1/1",
};

export default function ArchiveObjectIcon({ type }: { type: ArchiveObject }) {
  const p = "ao" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const Icon = icons[type];
  return <Icon p={p} />;
}

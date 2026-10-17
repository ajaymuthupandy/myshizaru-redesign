import Image from "next/image";
import { practices } from "@/lib/site";

// Decorative motifs drawn from the studio's world: heat, steam, the island's water,
// Bali's frangipani and the monkey from the logo. All inherit `currentColor`.
type MotifProps = { className?: string };

// Heat — a sun disc with alternating long and short rays.
// `small` keeps a fixed on-screen stroke so the icon stays visible at 16–40px.
export function SunBurst({ className = "", small = false }: MotifProps & { small?: boolean }) {
  const fixed = small ? ({ vectorEffect: "non-scaling-stroke" } as const) : {};
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden="true" className={className}>
      <circle cx="100" cy="100" r="34" strokeWidth="1.5" {...fixed} />
      {!small && <circle cx="100" cy="100" r="46" strokeWidth="1" strokeDasharray="2 6" />}
      {Array.from({ length: 24 }, (_, i) => {
        const long = i % 2 === 0;
        return (
          <line
            key={i}
            x1="100"
            y1={long ? 8 : 26}
            x2="100"
            y2="42"
            strokeWidth="1.5"
            strokeLinecap="round"
            transform={`rotate(${i * 15} 100 100)`}
            {...fixed}
          />
        );
      })}
    </svg>
  );
}

// The island — stacked wave lines.
export function Waves({ className = "", rows = 3 }: MotifProps & { rows?: number }) {
  const wave = "M0 10 Q 15 0 30 10 T 60 10 T 90 10 T 120 10 T 150 10 T 180 10 T 210 10 T 240 10";
  return (
    <svg
      viewBox={`0 0 240 ${rows * 16 + 4}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: rows }, (_, i) => (
        <path key={i} d={wave} transform={`translate(0 ${i * 16})`} />
      ))}
    </svg>
  );
}

// The heat in the room — three rising wisps. `still` drops the drift for use as an icon.
export function Steam({ className = "", still = false }: MotifProps & { still?: boolean }) {
  const drift = still ? "" : "steam";
  return (
    <svg
      viewBox="0 0 120 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path className={drift} d="M30 190 C 10 160, 50 140, 30 110 S 50 60, 30 30" />
      <path className={still ? "" : "steam [animation-delay:-1.4s]"} d="M60 190 C 40 150, 80 130, 60 95 S 80 45, 60 10" />
      <path className={still ? "" : "steam [animation-delay:-2.8s]"} d="M90 190 C 70 160, 110 140, 90 110 S 110 60, 90 30" />
    </svg>
  );
}

// Bali's frangipani — five overlapping petals.
export function Frangipani({ className = "" }: MotifProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={className}>
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          d="M50 50 C 38 38, 36 14, 50 6 C 64 14, 62 38, 50 50 Z"
          transform={`rotate(${i * 72 + 12} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="5" fill="currentColor" />
    </svg>
  );
}

// A slowly turning stamp with the logo monkey in the middle.
export function MonkeyStamp({
  className = "",
  tone = "sand",
  id = `stamp-ring-${tone}`,
}: MotifProps & { tone?: "sand" | "ink"; id?: string }) {
  const text = "Hot Yoga · Hot Pilates · Nusa Lembongan · ";
  return (
    <div className={`relative aspect-square ${className}`}>
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className={`spin-slow absolute inset-0 size-full ${tone === "sand" ? "text-sand" : "text-ink"}`}
      >
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-brand text-[15px] font-medium tracking-[0.32em] uppercase">
          {/* Spread the words evenly round the full ring (2πr ≈ 490) so the ends never collide. */}
          <textPath href={`#${id}`} textLength="488" lengthAdjust="spacingAndGlyphs">
            {text}
          </textPath>
        </text>
      </svg>
      <Image
        src="/brand/monkey.png"
        alt=""
        width={200}
        height={200}
        className={`absolute inset-[27%] size-[46%] ${tone === "ink" ? "brightness-[0.15]" : ""}`}
      />
    </div>
  );
}

// A band of the studio's practices running across the page.
export function PracticeMarquee() {
  const items = [...practices, ...practices];
  return (
    <div className="overflow-hidden border-y border-ink bg-sand py-4 text-ink md:py-5" aria-hidden="true">
      <ul className="marquee flex w-max items-center">
        {items.map((practice, i) => (
          <li key={i} className="flex items-center gap-8 pr-8 md:gap-12 md:pr-12">
            <span className="font-brand text-sm font-medium tracking-[0.25em] whitespace-nowrap uppercase md:text-base">
              {practice}
            </span>
            <SunBurst small className="size-6 shrink-0 md:size-7" />
          </li>
        ))}
      </ul>
    </div>
  );
}

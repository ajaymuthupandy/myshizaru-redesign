import Image from "next/image";
import type { ReactNode } from "react";
import { monkeys } from "@/lib/site";

// What each of the three wise monkeys shuts out, drawn as a small struck-through glyph.
const senses: Record<string, ReactNode> = {
  Mizaru: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  Kikazaru: <path d="M8 18.5c1.6 1.3 4.2 1 5-1 .7-1.8 1.7-2.4 2.9-3.6A5.5 5.5 0 1 0 7 9.5M10 10a2 2 0 1 1 3 1.7" />,
  Iwazaru: (
    <>
      <path d="M3.5 12c2.5-3 5.5-4 8.5-2.5 3-1.5 6-.5 8.5 2.5-2.5 3.5-5.5 5-8.5 5s-6-1.5-8.5-5z" />
      <path d="M3.5 12h17" />
    </>
  ),
};

// The four monkeys — three dimmed, Shizaru lit up to complete the set.
export function FourMonkeys({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-ink text-shell ${className}`}>
      <ol aria-label="The four monkeys" className="wrap grid grid-cols-2 lg:grid-cols-4">
        {monkeys.map((monkey, i) => {
          const isShizaru = monkey.name === "Shizaru";
          return (
            <li
              key={monkey.name}
              className={`flex flex-col items-center px-4 py-10 text-center md:py-14 ${
                i % 2 === 1 ? "border-l border-shell/10" : ""
              } ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-shell/10 lg:border-t-0" : ""}`}
            >
              <span className="relative">
                <Image
                  src="/brand/monkey.png"
                  alt=""
                  width={120}
                  height={120}
                  className={`size-16 md:size-20 ${isShizaru ? "" : "opacity-25 grayscale"}`}
                />
                {senses[monkey.name] && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 -bottom-1 grid size-9 place-items-center rounded-full border border-shell/25 bg-ink text-shell/70"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-5"
                    >
                      {senses[monkey.name]}
                      <path d="M4 4l16 16" />
                    </svg>
                  </span>
                )}
              </span>
              <p className={`mt-5 font-brand text-lg md:text-2xl ${isShizaru ? "font-semibold text-sand" : "font-light"}`}>
                {monkey.meaning}
              </p>
              <p className="mt-1 font-brand text-xs tracking-[0.3em] text-shell/60 uppercase">{monkey.name}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

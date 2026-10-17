import Link from "next/link";
import type { ComponentProps } from "react";

type Tone = "sand" | "ink" | "outline-shell" | "outline-ink";

const tones: Record<Tone, string> = {
  sand: "bg-sand text-ink hover:bg-shell",
  ink: "bg-ink text-shell hover:bg-sand hover:text-ink",
  "outline-shell": "border border-shell/60 text-shell hover:border-sand hover:text-sand",
  "outline-ink": "border border-ink text-ink hover:bg-ink hover:text-shell",
};

type Props = ComponentProps<"a"> & { href: string; tone?: Tone; external?: boolean };

// Pages on this site navigate client-side; anything else opens as a normal link.
export function ButtonLink({ href, tone = "ink", external, className = "", children, ...rest }: Props) {
  const classes = `group inline-flex min-h-12 items-center gap-3 rounded-full px-6 font-brand text-[0.8rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${tones[tone]} ${className}`;
  const content = (
    <>
      {children}
      <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );

  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a
      {...rest}
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={classes}
    >
      {content}
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

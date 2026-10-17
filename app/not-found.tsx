import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { MonkeyStamp, Waves } from "@/components/motifs";
import { links, navigation } from "@/lib/site";

export default function NotFound() {
  return (
    <main id="main" className="relative isolate overflow-hidden bg-ink text-shell">
      <Waves rows={6} className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full text-sand/10" />
      <div className="wrap grid min-h-[80svh] items-center gap-12 pt-32 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="font-brand text-sm font-medium tracking-[0.3em] text-sand uppercase">Error 404</p>
          <h1 className="mt-5 font-brand text-[2.6rem] leading-[1] font-light tracking-tight text-balance md:text-[4.6rem]">
            This page drifted <span className="font-semibold text-sand">out to sea.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-shell/80">
            The link may be old or mistyped. Everything at Shizaru is still here — pick up from one of these.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={links.home} tone="sand">
              Back to home
            </ButtonLink>
            <ButtonLink href={links.schedule} external tone="outline-shell">
              Class schedule
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-1 border-t border-shell/15 pt-6">
            {navigation
              .filter((item) => item.href !== links.home)
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1.5 font-brand text-xs font-medium tracking-[0.2em] text-shell/80 uppercase transition-colors hover:text-sand"
                  >
                    {item.short}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
          <MonkeyStamp className="w-52" />
        </div>
      </div>
    </main>
  );
}

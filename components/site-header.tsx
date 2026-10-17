"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeLink } from "./home-link";
import { useEffect, useRef, useState } from "react";
import { contact, links, navigation } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // The header slides away while scrolling down and returns on the first scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setTucked(y > 120 && y > lastY);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the menu is open: lock scroll, make the page behind inert, close on Escape.
  useEffect(() => {
    const background = document.querySelectorAll<HTMLElement>("[data-page-content]");
    if (!open) {
      background.forEach((el) => (el.inert = false));
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    background.forEach((el) => (el.inert = true));
    panelRef.current?.querySelector("a")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      background.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Every page opens on a dark photo or band, so the bar stays clear until scrolled.
  const solid = scrolled || open;

  return (
    <header
      onFocusCapture={() => setTucked(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-soft ${
        tucked && !open ? "-translate-y-full" : ""
      }`}
    >
      <div
        className={`transition-colors duration-500 ${
          solid ? "bg-ink/95 backdrop-blur-md" : "bg-gradient-to-b from-ink/60 to-transparent"
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-4 md:h-20">
          {/* Monkey mark with the name set in live type, matching the footer, so it stays legible. */}
          <HomeLink
            aria-label="Shizaru home"
            onClick={() => setOpen(false)}
            className="flex shrink-0 items-center gap-2.5 md:gap-3"
          >
            <Image src="/brand/monkey.png" alt="" width={120} height={120} preload className="size-9 md:size-11" />
            <span>
              <span className="block font-brand text-base leading-none font-light tracking-[0.2em] text-sand md:text-xl md:tracking-[0.3em]">
                Shizaru
              </span>
              <span className="mt-1.5 hidden font-brand text-[0.65rem] tracking-[0.22em] whitespace-nowrap text-shell/75 uppercase md:block">
                Hot Yoga · Hot Pilates
              </span>
            </span>
          </HomeLink>

          {/* Desktop: the pages stay visible; the menu button takes over below xl. */}
          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-7">
              {navigation
                .filter((item) => item.href !== links.home)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="font-brand text-[0.72rem] font-medium tracking-[0.16em] whitespace-nowrap text-shell/85 uppercase transition-colors hover:text-sand aria-[current=page]:text-sand"
                    >
                      {item.short}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <a
              href={links.schedule}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-sand px-3.5 font-brand text-[0.72rem] font-medium tracking-[0.12em] whitespace-nowrap text-ink uppercase transition-colors hover:bg-shell md:px-5 md:tracking-[0.16em]"
            >
              Class schedule
            </a>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-shell/30 xl:hidden text-shell transition-colors hover:border-sand hover:text-sand"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-5 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="site-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100svh-4rem)] overflow-y-auto bg-ink text-shell md:h-[calc(100svh-5rem)]"
      >
        <div className="wrap grid gap-10 py-8 md:grid-cols-12 md:py-14">
          <nav aria-label="Main" className="md:col-span-8">
            <ul className="divide-y divide-shell/10 border-y border-shell/10">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="group flex items-baseline justify-between gap-4 py-3 font-brand text-2xl font-medium tracking-tight transition-colors hover:text-sand aria-[current=page]:text-sand md:py-4 md:text-4xl"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="text-base text-sand opacity-0 transition-opacity group-hover:opacity-100 group-aria-[current=page]:opacity-100"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-5 text-shell/80 md:col-span-4 md:pt-2">
            <p className="font-brand text-2xl font-light tracking-[0.35em] text-sand">Shizaru</p>
            <address className="not-italic leading-relaxed">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="space-y-1">
              <a className="block hover:text-sand" href={links.email}>
                {contact.email}
              </a>
              <a className="block hover:text-sand" href={links.phone}>
                {contact.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

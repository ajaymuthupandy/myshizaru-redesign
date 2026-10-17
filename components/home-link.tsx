"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

// Logo link: stays on this site. On the homepage it glides back to the top instead of reloading.
export function HomeLink({ onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();
  return (
    <Link
      {...rest}
      href="/"
      onClick={(event) => {
        onClick?.(event);
        if (pathname === "/") {
          event.preventDefault();
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }
      }}
    />
  );
}

"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { links } from "@/lib/site";

export function WhatsAppButton() {
  // Step aside once the footer is on screen; it carries the WhatsApp number itself.
  const [footerVisible, setFooterVisible] = useState(false);
  const pathname = usePathname();
  // The contact page already offers WhatsApp in its hero and details.
  const hidden = footerVisible || pathname === links.contact;

  useEffect(() => {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed right-4 bottom-4 z-40 block size-12 rounded-xl shadow-lg ring-1 shadow-ink/30 ring-shell/40 transition-[translate,opacity] duration-300 hover:-translate-y-0.5 ${
        hidden ? "pointer-events-none translate-y-4 opacity-0" : ""
      }`}
    >
      <Image src="/brand/whatsapp.png" alt="WhatsApp us" width={48} height={48} className="size-12 rounded-xl" />
    </a>
  );
}

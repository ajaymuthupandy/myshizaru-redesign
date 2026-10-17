import Image from "next/image";
import Link from "next/link";
import { HomeLink } from "./home-link";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TikTokIcon } from "./icons";
import { contact, links, navigation } from "@/lib/site";

// Every page except Home, which the logo already links to.
const explore = navigation.filter((item) => item.href !== links.home);

const socials = [
  { label: "Instagram", href: links.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: links.facebook, Icon: FacebookIcon },
  { label: "TikTok", href: links.tiktok, Icon: TikTokIcon },
];

// Site footer on a dark ground.
export function Closing() {
  return (
    <footer data-site-footer className="bg-ink text-shell">
      {/* Brand and three labelled columns in one compact row. */}
      <div className="wrap grid gap-8 pt-10 pb-8 sm:grid-cols-2 lg:grid-cols-[minmax(14rem,1.1fr)_1.3fr_1fr_1fr] lg:gap-10 lg:pt-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <HomeLink aria-label="Shizaru home" className="inline-flex items-center gap-4">
            <Image src="/brand/monkey.png" alt="" width={120} height={120} className="size-12" />
            <span>
              <span className="block font-brand text-xl leading-none font-light tracking-[0.3em] text-sand">
                Shizaru
              </span>
              <span className="mt-1.5 block font-brand text-[0.68rem] tracking-[0.22em] whitespace-nowrap text-shell/65 uppercase">
                Hot Yoga · Hot Pilates
              </span>
            </span>
          </HomeLink>
          <p className="mt-4 max-w-[17rem] leading-relaxed text-shell/80">
            The original and only hot yoga studio on Nusa Lembongan, Bali.
          </p>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-10 place-items-center rounded-full border border-sand/50 text-sand transition-colors hover:bg-sand hover:text-ink"
                >
                  <Icon className="size-4" />
                  <span className="sr-only">Shizaru on {label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-footer-contact>
          <FooterLabel>Visit</FooterLabel>
          <a
            href={links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex gap-3 text-[0.95rem] text-shell/80 transition-colors hover:text-sand"
          >
            <PinIcon className="mt-0.5 size-5 shrink-0 text-sand" />
            <address className="leading-relaxed not-italic">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </a>
        </div>

        <div data-footer-contact>
          <FooterLabel>Talk to us</FooterLabel>
          <ul className="mt-3 space-y-1 text-[0.95rem] text-shell/80">
            <li>
              <a href={links.email} className="flex min-h-10 items-center gap-3 transition-colors hover:text-sand">
                <MailIcon className="size-5 shrink-0 text-sand" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center gap-3 transition-colors hover:text-sand"
              >
                <PhoneIcon className="size-5 shrink-0 text-sand" />
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <FooterLabel>Explore</FooterLabel>
          <ul className="mt-3 grid gap-x-6 text-[0.95rem] text-shell/80 sm:grid-cols-2 lg:grid-cols-1">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 transition-colors hover:text-sand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>

      {/* Sign-off: copyright and credit. */}
      <div className="wrap">
        <div className="flex flex-col gap-1.5 border-t border-shell/10 py-4 font-brand text-xs tracking-[0.04em] text-shell/60 md:flex-row md:justify-between">
          <p>© 2026 My Shizaru. All rights reserved.</p>
          <p>
            Designed by{" "}
            <a
              href={links.designer}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-sand transition-colors hover:text-shell"
            >
              www.tsidigitalsolution.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-brand text-xs font-semibold tracking-[0.3em] text-sand uppercase">{children}</h2>
  );
}

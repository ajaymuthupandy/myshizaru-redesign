import type { Metadata } from "next";
import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, TikTokIcon } from "@/components/icons";
import { Frangipani, MonkeyStamp, Waves } from "@/components/motifs";
import { PageHero } from "@/components/page-hero";
import { contact, links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Shizaru Nusa Lembongan",
  description:
    "Contact Shizaru - Hot Yoga & Pilates - Experience transformative Hot Yoga, Bikram Yoga, and Inferno Hot Pilates at Shizaru on Nusa Lembongan",
  alternates: { canonical: "/contact-shizaru" },
};

const socials = [
  { label: "Instagram", handle: "@myshizaru", href: links.instagram, Icon: InstagramIcon },
  { label: "Facebook", handle: "myshizaru", href: links.facebook, Icon: FacebookIcon },
  { label: "TikTok", handle: "@myshizaru", href: links.tiktok, Icon: TikTokIcon },
];

const mapSrc =
  "https://maps.google.com/maps?q=Jl.%20Jungutbatu%2C%20Lembongan%20Island%2C%20Kec.%20Nusa%20Penida%2C%20Kabupaten%20Klungkung%2C%20Bali%2080235%2C%20Indonesia&t=m&z=13&output=embed&iwloc=near";

function Detail({
  Icon,
  label,
  href,
  external,
  children,
}: {
  Icon: ComponentType<{ className?: string }>;
  label: string;
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex h-full gap-5 border-t border-shell/15 pt-6 transition-colors hover:text-sand"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full border border-sand/50 text-sand transition-colors group-hover:bg-sand group-hover:text-ink">
          <Icon className="size-5" />
        </span>
        <span>
          <span className="block font-brand text-[0.7rem] font-medium tracking-[0.25em] text-sand uppercase">
            {label}
          </span>
          <span className="mt-1 block leading-relaxed">{children}</span>
        </span>
      </a>
    </li>
  );
}

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        title={
          <>
            Contact Shizaru <span className="font-semibold text-sand">or follow us</span>
          </>
        }
        intro="Bookings, questions or just saying hello — we’re on the island in Jungutbatu, Nusa Lembongan."
        image="/media/nusa-lembongan-harbour.webp"
        alt="Boats moored off Jungutbatu, Nusa Lembongan, with Mount Agung across the strait"
        focus="50% 45%"
        compact
      >
        <ButtonLink href={links.whatsapp} tone="sand" external>
          WhatsApp us
        </ButtonLink>
        <ButtonLink href="#message" tone="outline-shell">
          Send a message
        </ButtonLink>
      </PageHero>

      {/* The form, with the studio wall framed in the arch used across the site. */}
      <section id="message" aria-labelledby="message-heading" className="scroll-mt-6 py-10 md:py-14">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              id="message-heading"
              className="font-brand text-3xl leading-[1.1] font-light tracking-tight md:text-4xl"
            >
              Send us a <span className="font-semibold">message</span>
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-ink/80">
              Tell us which class, retreat or event you&rsquo;re interested in and we&rsquo;ll get back to you soon.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[50%_50%_0_0/35%_35%_0_0]">
              <Image
                src="/media/studio-wall.webp"
                alt="The Shizaru monkey painted on the studio wall in Nusa Lembongan"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
            <Frangipani className="absolute -bottom-6 -left-6 size-20 text-sand-deep md:size-24" />
            <div className="pointer-events-none absolute -top-6 right-0 w-24 md:w-28 lg:-right-4">
              <MonkeyStamp tone="ink" />
            </div>
          </div>
        </div>
      </section>

      {/* Where to find us, in the dark band the other pages use. */}
      <section aria-labelledby="details-heading" className="relative overflow-hidden bg-ink py-10 text-shell md:py-14">
        <Waves rows={6} className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-sand/10" />
        <div className="wrap relative">
          <h2 id="details-heading" className="font-brand text-3xl font-light tracking-tight md:text-5xl">
            Find us <span className="font-semibold text-sand">on the island</span>
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            <Detail Icon={PinIcon} label="Visit" href={links.maps} external>
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Detail>
            <Detail Icon={MailIcon} label="Email" href={links.email}>
              {contact.email}
            </Detail>
            <Detail Icon={PhoneIcon} label="WhatsApp" href={links.whatsapp} external>
              {contact.phone}
            </Detail>
          </ul>

          <p className="mt-10 font-brand text-xs tracking-[0.3em] text-sand uppercase">Follow us on social media</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {socials.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-shell/25 px-4 py-2.5 text-sm transition-colors hover:border-sand hover:text-sand"
                >
                  <Icon className="size-4" />
                  {handle}
                  <span className="sr-only">on {label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Map, toned down to sit in the two-colour palette until it's touched. */}
      <section aria-label="Map" className="relative">
        <iframe
          title="Shizaru on the map, Jungutbatu, Nusa Lembongan"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[340px] w-full border-0 grayscale-[0.85] sepia-[0.35] transition-[filter] duration-500 hover:grayscale-0 hover:sepia-0 md:h-[420px]"
        />
        <a
          href={links.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 flex items-center gap-3 rounded-full bg-ink py-2 pr-5 pl-2 text-sm text-shell shadow-lg transition-colors hover:bg-sand hover:text-ink md:right-8"
        >
          <Image src="/brand/monkey.png" alt="" width={40} height={40} className="size-9" />
          Open in Google Maps
        </a>
      </section>
    </main>
  );
}

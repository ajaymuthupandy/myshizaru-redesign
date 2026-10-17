"use client";

import type { FormEvent } from "react";
import { Arrow } from "./button-link";
import { contact, links } from "@/lib/site";

// There is no mail server behind this site, so the form hands the message to WhatsApp
// or the visitor's email app, already written, and they press send there.
type Channel = "whatsapp" | "email";

// Inputs and the select share one height so their underlines line up side by side.
const field =
  "mt-1 block w-full rounded-none border-0 border-b border-ink/30 bg-transparent px-0 py-2 text-base text-ink placeholder:text-ink/40 focus:border-ink focus:ring-0 focus:outline-none";
const control = `${field} h-11`;
const label = "font-brand text-[0.75rem] font-medium tracking-[0.22em] uppercase";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel: Channel = submitter?.value === "email" ? "email" : "whatsapp";
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = `${get("first")} ${get("last")}`.trim();
    const subject = get("subject");
    const lines = [`Hi Shizaru, this is ${name} (${get("email")}).`, `Subject: ${subject}`, "", get("message")];
    const text = lines.join("\n").trim();

    const url =
      channel === "whatsapp"
        ? `${links.whatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${contact.email}?subject=${encodeURIComponent(`${subject} — ${name}`)}&body=${encodeURIComponent(text)}`;
    if (channel === "whatsapp") window.open(url, "_blank", "noopener");
    else window.location.href = url;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-x-7 gap-y-5 sm:grid-cols-2">
      <label className="block">
        <span className={label}>First name *</span>
        <input name="first" required autoComplete="given-name" className={control} />
      </label>
      <label className="block">
        <span className={label}>Last name *</span>
        <input name="last" required autoComplete="family-name" className={control} />
      </label>
      <label className="block">
        <span className={label}>Email *</span>
        <input name="email" type="email" required autoComplete="email" className={control} />
      </label>
      <label className="block">
        <span className={label}>Subject *</span>
        <select name="subject" required defaultValue="Booking/Reservation" className={`${control} cursor-pointer`}>
          <option value="Booking/Reservation">Booking/Reservation</option>
          <option value="Information">Information</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className={label}>Comment or message</span>
        <textarea name="message" rows={3} className={`${field} resize-y`} />
      </label>

      <div className="mt-1 flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          value="whatsapp"
          className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-6 font-brand text-[0.8rem] font-medium tracking-[0.18em] text-shell uppercase transition-colors hover:bg-sand hover:text-ink"
        >
          Send on WhatsApp
          <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
        <button
          type="submit"
          value="email"
          className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-ink px-6 font-brand text-[0.8rem] font-medium tracking-[0.18em] text-ink uppercase transition-colors hover:bg-ink hover:text-shell"
        >
          Send by email
          <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
      <p className="-mt-2 text-sm text-ink/60 sm:col-span-2">
        Your message opens ready to send in WhatsApp or your email app.
      </p>
    </form>
  );
}

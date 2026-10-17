import type { Metadata, Viewport } from "next";
import { Arimo, Montserrat } from "next/font/google";
import { Closing } from "@/components/closing";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import "./globals.css";

// Two typefaces: Arimo for reading, Montserrat to match the logo wordmark.
const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const description =
  "Hot Yoga & Pilates Nusa Lembongan - Experience transformative Hot Yoga, Bikram Yoga, and Inferno Hot Pilates at Shizaru on Nusa Lembongan";

export const metadata: Metadata = {
  metadataBase: new URL("https://myshizaru.com"),
  title: {
    default: "Hot Yoga & Pilates Nusa Lembongan - Shizaru",
    template: "%s - Shizaru",
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://myshizaru.com/",
    siteName: "Shizaru",
    title: "Hot Yoga & Pilates Nusa Lembongan - Shizaru",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#141414",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${arimo.variable} ${montserrat.variable} antialiased`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-sand focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        {/* Everything behind the menu; made inert while the menu is open. */}
        <div data-page-content>
          {children}
          <Closing />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}

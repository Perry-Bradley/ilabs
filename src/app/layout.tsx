import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { FinalCTA } from "@/components/final-cta";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Invollv Labs — From zero to builder. Cameroon's digital academy.",
  description:
    "Invollv Labs is where Cameroonians learn to design, build, and ship digital products that compete on the global stage. In-person, lifetime mentorship.",
  metadataBase: new URL("https://labs.invollv.com"),
  openGraph: {
    title: "Invollv Labs",
    description:
      "From zero to builder. The structured, affordable, Cameroonian academy for design, no-code and digital skills.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScroll>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <FinalCTA />
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { OptionalAnalytics } from "@/components/analytics/OptionalAnalytics";
import { Lora, Raleway } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

const description =
  "Linaw adapts a message to the reader's detail, wording, and delivery, then checks that critical meaning is still intact.";

export const metadata: Metadata = {
  metadataBase: new URL("https://linawai.tech"),
  title: {
    default: "Linaw AI",
    template: "%s · Linaw AI",
  },
  description,
  icons: {
    icon: "/linaw-logo-transparent.png",
    shortcut: "/linaw-logo-transparent.png",
    apple: "/linaw-logo-transparent.png",
  },
  openGraph: {
    type: "website",
    siteName: "Linaw AI",
    title: "Linaw AI",
    description,
    images: [
      {
        url: "/linaw-logo-transparent.png",
        width: 512,
        height: 512,
        alt: "Linaw AI logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Linaw AI",
    description,
    images: ["/linaw-logo-transparent.png"],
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
      className={cn(lora.variable, raleway.variable, "font-sans")}
    >
      <body className="font-ui antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <div id="main-content">{children}</div>
        <Analytics />
        <OptionalAnalytics />
        {process.env.VERCEL_ENV === "production" && (
          <Script
            defer
            src="https://analytics.marksiazon.dev/script.js"
            data-website-id="ac13150b-9e11-48cd-b715-df209b77297e"
            data-domains="linawai.tech,www.linawai.tech"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://formadesk.example"),
  title: {
    default: "FormaDesk — Make room for better work",
    template: "%s — FormaDesk",
  },
  description:
    "Meet FormaDesk Pro: a thoughtfully engineered standing desk in solid walnut and precision-finished aluminum. Made for the way you work.",
  openGraph: {
    title: "FormaDesk — Make room for better work",
    description:
      "A more considered workspace starts with FormaDesk Pro. Solid wood, quiet movement, and details that just make sense.",
    url: "https://formadesk.example",
    siteName: "FormaDesk",
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Warm modern workspace with natural materials",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FormaDesk — Make room for better work",
    description: "A more considered workspace starts here.",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

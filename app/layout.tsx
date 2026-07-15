import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://synop.app"),
  title: "Synop — Personal inventory, without the clutter",
  description: "Organize your belongings, track what you lend, and bring everything home.",
  icons: { icon: "/synop-icon.png", shortcut: "/synop-icon.png" },
  openGraph: {
    title: "Synop — Find it. Track it. Bring it back.",
    description: "A private, offline-first inventory companion for the things you keep, lend, and take outside.",
    type: "website",
    images: [{ url: "/og.png", width: 1732, height: 909, alt: "Synop — Everything you own, exactly where it belongs" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

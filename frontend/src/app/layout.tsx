import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GetMyServ — Request a Quote across the UAE",
  description:
    "Post a local service request and compare quotes from trusted pros for home, cars, moving, tech, events, and pet services across Dubai, Abu Dhabi, Sharjah, and the UAE.",
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-dvh bg-[var(--surface-canvas)] text-[var(--ink-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}

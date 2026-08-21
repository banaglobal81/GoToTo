import type { Metadata } from "next";
import { Chakra_Petch, IBM_Plex_Sans_Thai, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plexSansThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-sans-thai",
  subsets: ["latin", "thai"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "GOTOTO — One gram of real gold in every token",
  description:
    "Buy, hold, transfer, and redeem physical gold from as little as 1 gram at partner gold shops.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chakraPetch.variable} ${plexSansThai.variable} ${plexMono.variable}`}
    >
      <body className="font-sans text-base leading-[1.7] text-cream antialiased">
        {children}
      </body>
    </html>
  );
}

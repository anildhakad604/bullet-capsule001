import type { Metadata, Viewport } from "next";
import { Noto_Serif_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
import { META_PIXEL_ID, META_PIXEL_SCRIPT } from "@/lib/metaPixel";
import "./globals.css";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto",
  subsets: ["devanagari", "latin"],
  weight: ["700", "900"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"], // 800 is the heaviest it comes in
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayurvedic Bullet Capsule",
  description:
    "आयुर्वेदिक बुलेट कैप्सूल – बंगाली हकीम की पारंपरिक विधि वाला खास आयुर्वेदिक कैप्सूल। फ्री डिलीवरी, कैश ऑन डिलीवरी उपलब्ध।",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="hi"
      data-scroll-behavior="smooth"
      className={`${notoSerifDevanagari.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        {/* Meta Pixel Code: in the <head> of every page (this is the only layout). */}
        <script
          id="meta-pixel"
          dangerouslySetInnerHTML={{ __html: META_PIXEL_SCRIPT }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </head>
      <body>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}

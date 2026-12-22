import { Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EnquiryPopup from "@/components/EnquiryPopup";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ATC Cable Pro — ISI Marked Wires, Power Cables & LED Lighting since 1991",
    template: "%s · ATC Cable Pro",
  },
  openGraph: {
    siteName: "ATC Cable Pro",
    locale: "en_IN",
    type: "website",
  },
  verification: {
    google: "aQUepi8ZYL8khDkNTFaSsXWXspfv-LCVlrnGRiZiCuE",
  },
};

export const viewport = {
  themeColor: "#0b1730",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <a href="#main" className="sr-only z-[60] rounded bg-lime-400 px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <EnquiryPopup />
      </body>
    </html>
  );
}

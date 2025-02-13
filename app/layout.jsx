import { Lato } from "next/font/google";
import "./globals.css";
import { Navigation } from "./components/Navigation/Navigation";
import { ThemeModeScript } from "flowbite-react";
import FooterComponent from "./components/Navigation/FooterComponent";

export const metadata = {
  title: {
    default: "Lyra Logistics",
    template: "%s | Lyra Logistics",
  },
  description:
    "Lyra Logistics, - Elevated logistics, a dependable network of carriers.",
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    images: [
      {
        url: "https://lyralogistics.com/opengraph/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Lyra Logistics default image",
      },
    ],
  },
  appleWebApp: {
    title: "Lyra Logistics",
    statusBarStyle: "black-translucent",
  },
  // manifest: "/site.webmanifest",
  metadataBase: new URL("https://lyralogistics.com"),
};

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"], // Includes Regular, Bold, and Black
  variable: "--font-lato", // Use this variable in Tailwind
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <ThemeModeScript />
      </head>
      <body className={lato.variable}>
        <Navigation CTA={{ text: "Get a Quote", link: "/quote" }} />
        <main>{children}</main>
        <FooterComponent />
      </body>
    </html>
  );
}

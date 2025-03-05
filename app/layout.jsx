import { Lato } from "next/font/google";
import "./globals.css";
import { Navigation } from "./components/Navigation/Navigation";
import { ThemeModeScript } from "flowbite-react";
import FooterComponent from "./components/Navigation/FooterComponent";
import ConsentProvider from "./components/Analytics/ConsentProvider";

export const metadata = {
  title: {
    default: "Lyra Logistics",
    template: "%s | Lyra Logistics",
  },
  description:
    "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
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
        <link
          rel="icon"
          type="image/png"
          href="/icons/favicon-48x48.png"
          sizes="48x48"
        />
        <link rel="icon" type="image/svg+xml" href="/icons/favicon.svg" />
        <link rel="shortcut icon" href="/icons/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/icons/apple-touch-icon.png"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={lato.variable}>
        <ConsentProvider ga_id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}>
          <Navigation CTA={{ text: "Get a Quote", link: "/shippers" }} />
          <main>{children}</main>
          <FooterComponent />
        </ConsentProvider>
      </body>
    </html>
  );
}

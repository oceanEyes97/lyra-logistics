// app/components/Footer/FooterComponent.jsx
"use client";

import { Footer, ThemeProvider, createTheme } from "flowbite-react";
import FooterColumns from "./FooterColums";
import FooterBottom from "./FooterBottom";
import FooterLogo from "./FooterLogo";

// only override what's needed from Flowbite's default
const theme = createTheme({
  footer: {
    root: {
      base:
        // solid dark bar, no rounded card, no shadow
        "w-full bg-oxford-blue dark:bg-oxford-blue md:flex md:items-center md:justify-between",
      container: "w-full mx-auto px-4 py-16 md:px-6", // spacing matches your site
      bgDark: "bg-oxford-blue",
    },
    brand: {
      base: "mb-4 flex items-center sm:mb-0",
      img: "mr-3 h-8",
      span: "self-center whitespace-nowrap text-2xl font-semibold text-white",
    },
    title: {
      base: "mb-6 text-sm font-semibold uppercase text-white",
    },
    groupLink: {
      base: "flex flex-wrap text-sm text-white",
      col: "flex-col space-y-4",
      link: {
        base: "me-4 last:mr-0 md:mr-6",
        href: "hover:underline",
      },
    },
    icon: {
      base: "text-blue-gray hover:text-orange-web",
      size: "h-5 w-5",
    },
    divider: {
      base: "my-10 w-full border-blue-gray/30",
    },
    copyright: {
      base: "text-sm text-white sm:text-center",
      href: "ml-1 hover:underline",
      span: "ml-1",
    },
  },
});

export default function FooterComponent() {
  return (
    <ThemeProvider theme={theme}>
      <Footer container>
        {/* top section */}
        <div className="mx-auto w-full max-w-[--breakpoint-xl]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[auto,1fr,1fr]">
            <div className="flex justify-center lg:justify-start lg:pl-40">
              <FooterLogo />
            </div>
            <FooterColumns />
          </div>

          <FooterBottom />
        </div>
      </Footer>
    </ThemeProvider>
  );
}

"use client";

import {
  DarkThemeToggle,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
  ThemeProvider,
  createTheme,
} from "flowbite-react";
import Image from "next/image";
import MotionDiv from "../Animations/MotionDiv";
import ClientNavigationLinks from "./ClientNavigationLinks";
import ButtonCTA from "../CTA/ButtonCTA";
import HideOnScroll from "./HideOnScroll";

export function Navigation({ CTA }) {
  // Flowbite v4 theme — mirrors your v3 look
  const theme = createTheme({
    navbar: {
      root: {
        base: "w-full py-2 shadow-lg transition-all duration-300 bg-white dark:bg-oxford-blue",
      },
      toggle: {
        base: "md:hidden inline-flex h-8 w-14 items-center justify-center rounded-lg p-2 hover:bg-oxford-blue/10 dark:hover:bg-orange-web/10 focus:outline-none focus:ring-2 focus:ring-orange-web",
        icon: "h-6 w-6 text-orange-web",
      },
      link: {
        base:
          // base color + hover for both themes
          "block py-2 px-4 md:p-0 font-lato text-lg transition-colors duration-300 text-blue-gray hover:text-orange-web! dark:text-blue-gray dark:hover:text-orange-web!",
        active: {
          on: "text-orange-web! md:text-orange-web! dark:text-orange-web!",
          // keep 'off' empty to avoid default gray/white overrides
          off: "text-blue-gray dark:text-blue-gray",
        },
        disabled: {
          on: "opacity-50 cursor-not-allowed",
          off: "",
        },
      },
    },
  });

  return (
    <HideOnScroll>
      <ThemeProvider theme={theme}>
        <Navbar fluid className="w-full">
          <div className="mx-auto flex w-full max-w-[--breakpoint-xl] items-center justify-between px-2">
            {/* Brand */}
            <NavbarBrand href="/" className="pl-4 md:pl-0 lg:pl-24">
              <MotionDiv>
                <Image
                  alt="Lyra Logistics Logo"
                  src="/Logos/lyra-logo.webp"
                  width={250}
                  height={125}
                  priority
                  className="h-12 w-auto"
                />
              </MotionDiv>
            </NavbarBrand>

            {/* Mobile: toggle + theme */}
            <div className="flex items-center md:hidden">
              <NavbarToggle className="order-2 ml-2" />
              <MotionDiv>
                <DarkThemeToggle className="hover:bg-oxford-blue dark:hover:bg-orange-web rounded-2xl" />
              </MotionDiv>
            </div>

            {/* Desktop: links + theme + CTA */}
            <div className="hidden items-center md:flex md:space-x-1">
              <ClientNavigationLinks />
              <MotionDiv>
                <DarkThemeToggle className="hover:bg-oxford-blue/10 dark:hover:bg-orange-web/10 rounded-2xl lg:mr-4" />
              </MotionDiv>
              <ButtonCTA CTA={CTA?.text} link={CTA?.link} style="px-1 py-1" />
            </div>
          </div>

          {/* Mobile menu */}
          <NavbarCollapse className="border-dark-yellow bg-dark-purple dark:bg-dark-purple rounded-2xl border py-4 md:hidden">
            <nav aria-label="Main navigation">
              <ClientNavigationLinks CTA={CTA} />
            </nav>
          </NavbarCollapse>
        </Navbar>
      </ThemeProvider>
    </HideOnScroll>
  );
}

export default Navigation;

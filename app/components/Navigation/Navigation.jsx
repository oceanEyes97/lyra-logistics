import {
  DarkThemeToggle,
  Flowbite,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import MotionDiv from "../Animations/MotionDiv";
import ClientNavigationLinks from "./ClientNavigationLinks";
import Image from "next/image";
import ButtonCTA from "../CTA/ButtonCTA";
import HideOnScroll from "./HideOnScroll";

export function Navigation({ CTA }) {
  const customTheme = {
    navbar: {
      root: {
        base: "w-full py-2 bg-white dark:bg-oxfordBlue shadow-lg transition-all duration-300",
      },
      toggle: {
        base: "inline-flex items-center justify-center rounded-lg w-14 h-8 p-2 hover:bg-oxfordBlue focus:ring-2 focus:ring-orangeWeb md:hidden",
        icon: "h-6 w-6 text-orangeWeb",
      },
      link: {
        base: "block font-lato font-normal text-lg text-blueGray py-2 px-4 md:p-0 transition duration-300 hover:text-skyBlue",
        active: {
          on: "text-orangeWeb",
          off: "",
        },
      },
    },
  };

  return (
    <HideOnScroll>
      <Navbar theme={customTheme.navbar} fluid className="w-full px-2">
        <div className="mx-auto flex w-full max-w-screen-xl items-center justify-between px-2">
          {/* LOGO */}
          <NavbarBrand href="/" className="pl-4 md:pl-0 lg:pl-24">
            <MotionDiv>
              <Image
                alt="Lyra Logistics Logo"
                className="h-12 w-auto"
                src={`/Logos/lyra-logo.webp`}
                width={250}
                height={125}
              />
            </MotionDiv>
          </NavbarBrand>

          {/* MOBILE MENU TOGGLE WITH DARK THEME TOGGLE (Only Visible on Mobile) */}
          <div className="flex flex-row items-center md:hidden">
            <NavbarToggle className="order-2" />
            <Flowbite>
              <MotionDiv>
                <DarkThemeToggle className="mr-2 rounded-2xl hover:bg-oxfordBlue dark:hover:bg-orangeWeb" />
              </MotionDiv>
            </Flowbite>
          </div>

          {/* NAVIGATION LINKS + CTA BUTTON + DARK THEME TOGGLE */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            <ClientNavigationLinks />
            <Flowbite>
              <MotionDiv>
                <DarkThemeToggle className="rounded-2xl hover:bg-oxfordBlue dark:hover:bg-orangeWeb lg:mr-4" />
              </MotionDiv>
            </Flowbite>
            <ButtonCTA CTA={CTA.text} link={CTA.link} style={`px-1 py-1`} />
          </div>
        </div>

        {/* MOBILE COLLAPSIBLE MENU */}
        <NavbarCollapse className="md:hidden">
          <nav aria-label="Main navigation">
            <ClientNavigationLinks CTA={CTA} />
          </nav>
        </NavbarCollapse>
      </Navbar>
    </HideOnScroll>
  );
}

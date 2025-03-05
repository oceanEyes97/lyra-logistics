import { Footer } from "flowbite-react";
import FooterColumns from "./FooterColums";
import FooterBottom from "./FooterBottom";
import FooterLogo from "./FooterLogo";

const customFooterTheme = {
  root: {
    base: "w-full bg-oxfordBlue transition-all duration-300",
  },
  container: {
    base: "w-full max-w-6xl mx-auto px-4 md:px-6 py-16",
  },
};

export default function FooterComponent() {
  return (
    <Footer theme={customFooterTheme} container>
      <section className="mx-auto grid w-full grid-cols-1 items-center">
        <section className="mx-auto mb-12 pt-8 lg:ml-10 xl:ml-48">
          {/* Logo Section */}
          <FooterLogo />
        </section>

        {/* Main Content Section */}
        <FooterColumns />
      </section>
      {/* Bottom Section */}
      <FooterBottom />
    </Footer>
  );
}

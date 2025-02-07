import Link from "next/link";
import { Footer } from "flowbite-react";
import MotionDiv from "../Animations/MotionDiv";
import FooterColumns from "./FooterColums";
import FooterBottom from "./FooterBottom";
import Image from "next/image";

const FooterComponent = () => {
  const customFooterTheme = {
    root: {
      base: "w-full relative bg-black shadow-lg",
      container: "w-full p-6",
    },
    divider: {
      base: "my-6 w-full sm:mx-auto lg:my-8",
    },
  };

  return (
    <section>
      <Footer theme={customFooterTheme} container>
        <div className="w-full">
          {/* Footer Main Grid */}
          <div className="grid w-full grid-cols-1 gap-y-6 md:grid-cols-[1fr_2fr] md:gap-y-0 lg:grid-cols-[1fr_3fr]">
            <div className="order-2 mt-6 flex justify-center md:order-none md:justify-start">
              <Link href="/">
                <MotionDiv>
                  <Image
                    alt="Peoria Logo"
                    className="h-24 w-44"
                    src={`/Logos/footer-logo.webp`}
                    width={500}
                    height={250}
                  />
                </MotionDiv>
              </Link>
            </div>

            <FooterColumns />
          </div>
          {/* Footer Bottom Section */}
          <FooterBottom />
        </div>
      </Footer>
    </section>
  );
};

export default FooterComponent;

import Link from "next/link";
import { BiLogoInstagram } from "react-icons/bi";
import { TiSocialLinkedin } from "react-icons/ti";
import MotionDiv from "../Animations/MotionDiv";
import { FooterCopyright } from "flowbite-react";

export default function FooterBottom() {
  return (
    <section className="mt-12 w-full pt-8">
      <section className="grid grid-cols-1 justify-items-center gap-4 font-lato md:mx-auto md:max-w-6xl md:grid-cols-4">
        <section>
          <Link
            href="/privacy-policy"
            className="text-sm text-white hover:text-orangeWeb"
          >
            <MotionDiv>Privacy Policy</MotionDiv>
          </Link>
        </section>
        <section>
          <FooterCopyright
            className="text-white hover:text-orangeWeb dark:text-white dark:hover:text-orangeWeb"
            href="/"
            by="Lyra Logistics™"
            year={2024}
          />
        </section>
        <section>
          <Link
            href="/terms-of-service"
            className="text-sm text-white hover:text-orangeWeb"
          >
            <MotionDiv>Terms and Conditions</MotionDiv>
          </Link>
        </section>

        <section className="flex items-center gap-4">
          <Link
            href="https://www.instagram.com/lyra.logistics"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="instagram social icon"
            className="text-white hover:text-orangeWeb"
          >
            <MotionDiv>
              <BiLogoInstagram className="text-blueGray" size={30} />
            </MotionDiv>
          </Link>
          <Link
            href="https://www.linkedin.com/company/lyra-logistics-inc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="linkedin social icon"
            className="text-white hover:text-orangeWeb"
          >
            <MotionDiv>
              <TiSocialLinkedin
                className="rounded-[4px] border-2 border-blueGray text-blueGray"
                size={25}
              />
            </MotionDiv>
          </Link>
        </section>
      </section>
    </section>
  );
}

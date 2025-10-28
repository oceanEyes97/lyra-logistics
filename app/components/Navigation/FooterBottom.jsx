import Link from "next/link";
import { BiLogoInstagram } from "react-icons/bi";
import { TiSocialLinkedin } from "react-icons/ti";
import MotionDiv from "../Animations/MotionDiv";
import { FooterCopyright } from "flowbite-react";

export default function FooterBottom() {
  return (
    <section className="mt-12 w-full pt-8">
      <section className="font-lato grid grid-cols-1 justify-items-center gap-4 md:mx-auto md:max-w-6xl md:grid-cols-4">
        <section>
          <Link
            href="/privacy-policy"
            className="hover:text-orange-web text-base text-white"
          >
            <MotionDiv>Privacy Policy</MotionDiv>
          </Link>
        </section>
        <section>
          <FooterCopyright
            className="hover:text-orange-web dark:hover:text-orange-web text-white dark:text-white"
            href="/"
            by="Lyra Logistics™"
            year={2024}
          />
        </section>
        <section>
          <Link
            href="/terms-of-service"
            className="hover:text-orange-web text-base text-white"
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
            className="hover:text-orange-web text-white"
          >
            <MotionDiv>
              <BiLogoInstagram className="text-blue-gray" size={30} />
            </MotionDiv>
          </Link>
          <Link
            href="https://www.linkedin.com/company/lyra-logistics-inc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="linkedin social icon"
            className="hover:text-orange-web text-white"
          >
            <MotionDiv>
              <TiSocialLinkedin
                className="border-blue-gray text-blue-gray rounded-sm border-2"
                size={25}
              />
            </MotionDiv>
          </Link>
        </section>
      </section>
    </section>
  );
}

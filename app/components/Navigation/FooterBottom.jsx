import Link from "next/link";
import { FooterCopyright, FooterDivider, FooterIcon } from "flowbite-react";
import { RiInstagramFill, RiFacebookFill, RiMailFill } from "react-icons/ri";
import MotionDiv from "../Animations/MotionDiv";

export default function FooterBottom() {
  return (
    <>
      {/* Divider */}
      <FooterDivider className="h-[2px] rounded-sm border-none bg-pantoneOrange" />

      {/* Bottom Section */}
      <div className="flex flex-row items-center justify-between md:flex-row">
        {/* Copyright */}
        <FooterCopyright
          className="pr-8 font-merriweather text-sm font-light text-pantoneOrange hover:text-white"
          href="https://peoriatruck.com"
          by="Peoria Truck-Trailer Repair ™"
          year={2025}
        />

        {/* Legal Links (Only on Tablet & Larger Screens) */}
        <ul className="hidden space-x-6 text-base md:flex">
          <li>
            <Link
              href={"/privacy-policy"}
              className="font-merriweather text-sm font-normal text-pantoneOrange hover:text-white"
            >
              <MotionDiv>{"Privacy Policy"}</MotionDiv>
            </Link>
          </li>
          <li>
            <Link
              href={"/terms-of-service"}
              className="font-merriweather text-sm font-normal text-pantoneOrange hover:text-white"
            >
              <MotionDiv>{"Terms of Service"}</MotionDiv>
            </Link>
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex space-x-3">
          <FooterIcon
            target="_blank"
            ariaLabel="Peoria Instagram"
            href="https://www.instagram.com/peoriatruck/"
            icon={RiInstagramFill}
            className="text-pantoneOrange hover:text-white"
          />
          <FooterIcon
            target="_blank"
            ariaLabel="Peoria Facebook"
            href="https://www.facebook.com/profile.php?id=61559101894053&mibextid=ZbWKwL"
            icon={RiFacebookFill}
            className="text-pantoneOrange hover:text-white"
          />
          <FooterIcon
            target="_blank"
            ariaLabel="Peoria Mail"
            href="mailto:info@peoriatruck.com"
            icon={RiMailFill}
            className="text-pantoneOrange hover:text-white"
          />
        </div>
      </div>
    </>
  );
}

"use client";
import Link from "next/link";
import { FooterTitle } from "flowbite-react";
import MotionDiv from "../Animations/MotionDiv";

export default function FooterColumns() {
  return (
    <section className="grid grid-cols-3 gap-8 md:place-items-center">
      {/* About Section */}
      <section>
        <FooterTitle
          className="font-merriweather font-bold normal-case text-pantoneOrange"
          title="Peoria"
        />
        <ul className="text-base">
          {[
            {
              title: "Home",
              href: "/",
            },
            {
              title: "About",
              href: "/about",
            },

            {
              title: "Contact",
              href: "/contact",
            },
          ].map((item, index) => (
            <li key={index} className="my-2">
              <Link
                href={item.href}
                className="text-white hover:text-pantoneOrange"
                aria-label={item.title}
              >
                <MotionDiv>{item.title}</MotionDiv>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Servies Section */}
      <section>
        <FooterTitle
          className="font-merriweather font-bold normal-case text-pantoneOrange"
          title="Services"
        />
        <ul className="text-base">
          {[
            {
              title: "Truck Repair",
              href: "/services#truck-repair",
            },
            {
              title: "Trailer Repair",
              href: "/services#trailer-repair",
            },
            {
              title: "Additional services",
              href: "/services#additional-services",
            },
          ].map((item, index) => (
            <li key={index} className="my-2">
              <Link
                href={item.href}
                className="text-white hover:text-pantoneOrange"
                aria-label={item.title}
              >
                <MotionDiv>{item.title}</MotionDiv>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Legal Section */}
      <section className="md:hidden">
        <FooterTitle
          className="font-merriweather font-bold normal-case text-pantoneOrange"
          title={`Legal`}
        />
        <ul className="text-base">
          {[
            {
              title: "Privacy Policy",
              href: "/en/privacy-policy",
            },
            {
              title: "Terms of Service",
              href: "/en/terms-of-service",
            },
          ].map((item, index) => (
            <li key={index} className="my-2">
              <Link
                href={item.href}
                className="text-white hover:text-pantoneOrange"
                aria-label={item.title}
              >
                <MotionDiv>{item.title}</MotionDiv>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}

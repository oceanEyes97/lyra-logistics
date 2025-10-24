"use client";

import { NavbarLink } from "flowbite-react";
import { usePathname } from "next/navigation";
import MotionDiv from "../Animations/MotionDiv";
import ButtonCTA from "../CTA/ButtonCTA";

export default function ClientNavigationLinks({ CTA = null }) {
  const pathname = usePathname();
  const Pages = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Shippers", href: "/shippers" },
    { title: "Carriers", href: "/carriers" },
    { title: "Insights", href: "/insights" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <ul className="flex list-none flex-col md:flex-row md:space-x-8 lg:mr-12">
      {Pages.map((p) => (
        <NavbarLink key={p.title} href={p.href} active={pathname === p.href}>
          <MotionDiv>{p.title}</MotionDiv>
        </NavbarLink>
      ))}

      {CTA && (
        <li className="mx-auto mt-4 max-w-36 md:hidden">
          <ButtonCTA CTA={CTA.text} link={CTA.link} style="px-0 py-0" />
        </li>
      )}
    </ul>
  );
}

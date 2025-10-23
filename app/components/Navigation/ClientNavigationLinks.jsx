import { NavbarLink } from "flowbite-react";
import MotionDiv from "../Animations/MotionDiv";
import ButtonCTA from "../CTA/ButtonCTA";

export default function ClientNavigationLinks({ CTA = null }) {
  const Pages = [
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { title: "Shippers", href: "/shippers" },
    { title: "Carriers", href: "/carriers" },
    { title: "Insights", href: "/insights" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <div>
      <ul className="flex list-none flex-col md:flex-row md:space-x-6 lg:mr-12">
        {Pages.map((Page) => (
          <NavbarLink
            key={Page.title}
            className="text-center font-lato text-base text-blueGray hover:text-orangeWeb active:text-orangeWeb"
            href={Page.href}
          >
            <MotionDiv>{Page.title}</MotionDiv>
          </NavbarLink>
        ))}
        {CTA && (
          <ButtonCTA
            CTA={CTA.text}
            link={CTA.link}
            style={`px-0 py-0 mt-4 mx-auto max-w-36 md:hidden`}
          />
        )}
      </ul>
    </div>
  );
}

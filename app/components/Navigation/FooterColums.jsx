import Link from "next/link";
import MotionDiv from "../Animations/MotionDiv";

const navigationLinks = [
  { title: "Home", href: "/" },
  { title: "About us", href: "/about" },
  { title: "Services", href: "/services" },
  { title: "Shippers", href: "/shippers" },
  { title: "Carriers", href: "/carriers" },
  { title: "Contact us", href: "/contact" },
  { title: "Get a Quote", href: "/shippers" },
];

export default function FooterColumns() {
  return (
    <section className="font-lato mx-auto grid w-full max-w-5xl grid-cols-1 justify-items-center gap-12 md:grid-cols-2 md:px-10">
      {/* Contact Section */}
      <section className="text-center md:text-left">
        <h3 className="mb-6 text-base text-white">Contact us!</h3>
        <section className="space-y-4 text-base text-white">
          <section>
            <Link
              href="tel:+12248032959"
              className="text-orange-web hover:text-blue-gray"
            >
              <MotionDiv>+1 224-803-2959</MotionDiv>
            </Link>
          </section>
          <section>
            <Link
              href="mailto:partnerships@lyralogistics.com"
              className="text-orange-web hover:text-blue-gray"
            >
              <MotionDiv>partnerships@lyralogistics.com</MotionDiv>
            </Link>
          </section>
          <section>
            <p>345 E Wacker Drive</p>
            <p>Chicago, Illinois 60601</p>
          </section>
        </section>
      </section>

      {/* Navigation Links */}
      <section>
        <section className="grid grid-cols-1 gap-4 text-center text-base md:text-left">
          {navigationLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="hover:text-orange-web text-white transition-colors"
            >
              {link.title}
            </Link>
          ))}
        </section>
      </section>
    </section>
  );
}

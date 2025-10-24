import Marquee from "react-fast-marquee";
import Image from "next/image";
import Link from "next/link";

const InfiniteScrollLogos = ({ logos, reverse = false }) => {
  return (
    <Marquee
      speed={75}
      gradient={false}
      className="mx-auto mb-6 mt-4 max-w-(--breakpoint-lg) overflow-y-hidden"
      direction={reverse ? "right" : "left"} // Set direction based on the reverse prop
    >
      <section className="flex gap-10">
        {logos.map((logo, idx) => (
          <Link key={idx} href={logo.href}>
            <Image
              title={logo.alt}
              src={logo.src}
              alt={logo.alt}
              width={150}
              height={150}
              className="mx-4 rounded-3xl md:mx-16"
            />
          </Link>
        ))}
      </section>
    </Marquee>
  );
};

export default InfiniteScrollLogos;

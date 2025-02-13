import Image from "next/image";
import AnimatedHeading from "../Animations/AnimatedHeading";
import ButtonCTAInverse from "../CTA/ButtonCTAInverse";

export default function ServicesCard({ service }) {
  return (
    <div className="grid h-full grid-rows-[auto,1fr,auto] items-center justify-items-center gap-4 rounded-lg p-6 text-center font-lato dark:bg-oxfordBlue">
      {/* Service Icon */}
      <Image
        src={service.icon}
        alt={`${service.title} Icon`}
        width={50}
        height={50}
        className="h-12 w-12"
      />

      {/* Service Title */}
      <h3 className="text-h4 text-blueGray">
        <AnimatedHeading>{service.title}</AnimatedHeading>
      </h3>

      {/* Service Description (1fr row makes all equal height) */}
      <p className="text-base font-bold text-oxfordBlue dark:text-white">
        {service.description}
      </p>
    </div>
  );
}

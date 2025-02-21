import Image from "next/image";
import { RiDoubleQuotesL } from "react-icons/ri";
import AnimatedHeading from "../Animations/AnimatedHeading";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="relative mx-auto grid min-h-96 max-w-xs grid-cols-1 items-center rounded-2xl bg-white p-8 font-lato shadow-xl">
      {/* Quote Icon */}
      <div className="flex">
        <RiDoubleQuotesL className="h-10 w-10 text-oxfordBlue" />
      </div>

      {/* Testimonial Text */}
      <div className="mb-8 mt-6 flex-1">
        <p className="relative text-left text-base text-blueGray">
          {testimonial.quote}
        </p>
      </div>

      {/* Profile Section */}
      <div className="flex w-full items-center gap-4">
        <Image
          src={testimonial.icon || "/placeholder.svg"}
          alt={`${testimonial.name}'s profile picture`}
          width={48}
          height={48}
          className="rounded-full object-cover"
        />
        <div className="flex flex-col items-start">
          <h3 className="text-h5 font-bold text-oxfordBlue">
            <AnimatedHeading>{testimonial.name}</AnimatedHeading>
          </h3>
          <p className="text-base text-blueGray">{testimonial.profession}</p>
        </div>
      </div>
    </div>
  );
}

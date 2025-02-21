import AnimatedHeading from "../Animations/AnimatedHeading";
import TestimonialCarousel from "./TestimonialCarousel";

export default function TestimonialSection({ h2 }) {
  const testimonials = [
    {
      name: "Atlas Freight",
      quote:
        "At the executive level, there's no room for error. Lyra Logistics has consistently demonstrated their ability to meet our high standards.",
      profession: "Profession",
      icon: "/Testimonials/test-1.webp",
    },
    {
      name: "Blue Sky Transport",
      quote:
        "A seamless supply chain is imperative when you're at the top. Lyra Logistics has consistently provided the solutions we need to keep us there.",
      profession: "Profession",
      icon: "/Testimonials/test-2.webp",
    },
    {
      name: "Bolt Transport",
      quote:
        "When you're at the helm of a thriving enterprise, you need partners who share your dedication and vision. Lyra delivers every time.",
      profession: "Profession",
      icon: "/Testimonials/test-3.webp",
    },
    {
      name: "Redline Express",
      quote:
        "In the upper echelons of business, we rely on partners who understand the importance of timeliness and accuracy. Lyra Logistics has been instrumental to our business.",
      profession: "Profession",
      icon: "/Testimonials/test-4.webp",
    },
  ];

  return (
    <section className="bg-orangeWeb py-16">
      <AnimatedHeading>
        <h2 className="text-center font-lato text-h3 text-oxfordBlue md:text-h2">
          {h2}
        </h2>
      </AnimatedHeading>

      <TestimonialCarousel testimonials={testimonials} />
    </section>
  );
}

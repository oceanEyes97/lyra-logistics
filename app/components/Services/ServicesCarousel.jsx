import ServicesCarouselClient from "./ServicesCarouselClient";
import ButtonCTAInverse from "../CTA/ButtonCTAInverse";

export default function ServicesCarousel({ services }) {
  return (
    <section>
      {/* Carousel Wrapper */}
      <ServicesCarouselClient services={services} />

      {/* Learn More Button */}
      <section className="mx-auto mt-4 flex justify-center">
        <ButtonCTAInverse
          CTA={`Learn More`}
          link={`/services`}
          style={`dark:bg-orangeWeb`}
        />
      </section>
    </section>
  );
}

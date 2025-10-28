import ServicesCarouselClient from "./ServicesCarouselClient";
import ButtonCTAInverse from "../CTA/ButtonCTAInverse";

export default function ServicesCarousel({ services }) {
  return (
    <section>
      {/* Carousel Wrapper */}
      <ServicesCarouselClient services={services} />

      {/* Services Button */}
      <section className="mx-auto mt-4 flex justify-center">
        <ButtonCTAInverse
          CTA={`Our Services`}
          link={`/services`}
          style={`dark:bg-orange-web`}
        />
      </section>
    </section>
  );
}

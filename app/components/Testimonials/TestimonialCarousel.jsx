import TestimonialCarouselClient from "./TestimonialCarouselClient";

export default function TestimonialCarousel({ testimonials }) {
  return (
    <section>
      {/* Carousel Wrapper */}
      <TestimonialCarouselClient testimonials={testimonials} />
    </section>
  );
}

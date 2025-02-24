import { Suspense } from "react";
import ContactFormAndMap from "../components/Forms/ContactFormAndMap";
import ContactHero from "../components/Hero/ContactHero";
import LoadingSpiner from "../components/LoadingSpiner";

export default function Contact() {
  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section>
        <ContactHero h1="Contact Us" />
        <ContactFormAndMap />
      </section>
    </Suspense>
  );
}

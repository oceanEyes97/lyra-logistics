import { Suspense } from "react";
import ResponsiveImage from "./ResponsiveImage"; // Import the new ResponsiveImage component
import LoadingSpiner from "../LoadingSpiner";
import DelayedFadeIn from "../Animations/DelayedFadeIn ";
import ButtonCTAInverse from "../CTA/ButtonCTAInverse";
import FadeInText from "../Animations/FadeInText";

export default function ServicesHero({ h1, p }) {
  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section className="relative h-screen max-h-[30rem]">
        {/* Use ResponsiveImage to dynamically load mobile or desktop images */}
        <ResponsiveImage
          mobileSrc="/Backgrounds/services-hero-mobile.webp"
          desktopSrc="/Backgrounds/services-hero-desktop.webp"
          alt="Services Hero Image"
          blur={`blur-[6px]`}
        />
        {/* Hero Text */}
        <section className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center md:px-0 md:pt-0 lg:pt-20">
          <DelayedFadeIn
            text={h1}
            tag="h1"
            delay={0.2}
            className="mb-8 max-w-2xl font-lato text-3xl font-black text-orangeWeb md:indent-1 md:text-4xl lg:text-6xl"
          />
          <FadeInText
            text={p}
            tag="p"
            className="mt-5 max-w-md font-lato text-base text-white md:indent-1 md:text-lg"
          />
          <section className="mt-8 grid grid-cols-1 gap-4">
            <section>
              <ButtonCTAInverse link={`/carriers`} CTA={`Learn More`} />
            </section>
          </section>
        </section>
      </section>
    </Suspense>
  );
}

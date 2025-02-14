import { Suspense } from "react";
import ResponsiveImage from "./ResponsiveImage"; // Import the new ResponsiveImage component
import LoadingSpiner from "../LoadingSpiner";
import ButtonCTA from "../CTA/ButtonCTA";
import ButtonCTAInverse from "../CTA/ButtonCTAInverse";
import DelayedFadeIn from "../Animations/DelayedFadeIn ";
import FadeInText from "../Animations/FadeInText";

export default function HeroComponent({ h1, h2 }) {
  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section className="relative h-screen">
        {/* Use ResponsiveImage to dynamically load mobile or desktop images */}
        <ResponsiveImage
          mobileSrc="/Backgrounds/hero-image-mobile.webp"
          desktopSrc="/Backgrounds/hero-image-desktop.webp"
          alt="Hero Image"
          blur={`blur-[7px] md:blur-md`}
        />
        {/* Hero Text */}
        <section className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center text-oxfordBlue md:px-0 md:pt-0">
          <DelayedFadeIn
            text={h1}
            tag="h1"
            delay={0.2}
            className="mb-8 max-w-2xl font-lato text-3xl font-black md:indent-1 md:text-5xl lg:text-6xl"
          />
          <FadeInText
            text={h2}
            tag="h2"
            className="mt-5 max-w-2xl font-lato text-xl font-black md:indent-1 md:text-2xl"
          />
          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            <section>
              <ButtonCTAInverse link={`/carriers`} CTA={`Ship With Us`} />
            </section>
            <section>
              <ButtonCTA link={`/shippers`} CTA={`Haul For Us`} />
            </section>
          </section>
        </section>
      </section>
    </Suspense>
  );
}

import { Suspense } from "react";
import ResponsiveImage from "./ResponsiveImage"; // Import the new ResponsiveImage component
import LoadingSpiner from "../LoadingSpiner";
import DelayedFadeIn from "../Animations/DelayedFadeIn ";

export default function ContactHero({ h1 }) {
  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section className="relative h-screen max-h-[30rem]">
        {/* Use ResponsiveImage to dynamically load mobile or desktop images */}
        <ResponsiveImage
          mobileSrc="/Backgrounds/contact-hero-mobile.webp"
          desktopSrc="/Backgrounds/contact-hero-desktop.webp"
          alt="Contact Hero Image"
          blur={`blur-[6px]`}
        />
        {/* Hero Text */}
        <section className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center text-oxfordBlue md:px-0 md:pt-0">
          <DelayedFadeIn
            text={h1}
            tag="h1"
            delay={0.2}
            className="mb-8 max-w-2xl font-lato text-3xl font-black md:indent-1 md:text-5xl lg:text-6xl"
          />
        </section>
      </section>
    </Suspense>
  );
}

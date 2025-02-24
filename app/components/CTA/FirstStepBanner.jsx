import { Suspense } from "react";
import LoadingSpiner from "../LoadingSpiner";
import ButtonCTAInverse from "./ButtonCTAInverse";
import DelayedFadeIn from "../Animations/DelayedFadeIn ";
import FadeInText from "../Animations/FadeInText";
import ResponsiveBackground from "../Responsive/ResponsiveBackground";
import ResponsiveImage from "../Hero/ResponsiveImage";

export default function FirstStepBanner({ h2 }) {
  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section className="relative h-screen max-h-[25rem]">
        {/* Use ResponsiveImage to dynamically load mobile or desktop images */}
        <ResponsiveImage
          mobileSrc="/Backgrounds/first-step-mobile.webp"
          desktopSrc="/Backgrounds/first-step-desktop.webp"
          alt="First Step Image"
        />
        {/* Hero Text */}
        <section className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center text-oxfordBlue">
          <section className="flex w-full max-w-7xl flex-col items-center justify-center rounded-lg bg-white/60 px-8 py-12">
            <DelayedFadeIn
              text={h2}
              tag="h2"
              delay={0.2}
              className="mb-8 max-w-7xl font-lato text-3xl font-black md:indent-1 md:text-5xl"
            />
            <ButtonCTAInverse link={`/carriers`} CTA={`Ship With Us`} />
          </section>
        </section>
      </section>
    </Suspense>
  );
}

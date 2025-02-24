import { Suspense } from "react";
import LoadingSpiner from "../LoadingSpiner";
import ButtonCTAInverse from "./ButtonCTAInverse";
import DelayedFadeIn from "../Animations/DelayedFadeIn ";
import ResponsiveImage from "../Hero/ResponsiveImage";
import ButtonCTA from "./ButtonCTA";

export default function PartnerUpBanner({ h2 }) {
  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section className="relative h-screen max-h-[25rem]">
        {/* Use ResponsiveImage to dynamically load mobile or desktop images */}
        <ResponsiveImage
          mobileSrc="/Backgrounds/partner-up-mobile.webp"
          desktopSrc="/Backgrounds/partner-up-desktop.webp"
          alt="Partner up Image"
        />
        {/* Hero Text */}
        <section className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center text-white">
          <section className="flex w-full max-w-7xl flex-col items-center justify-center rounded-lg bg-black/60 px-8 py-12">
            <DelayedFadeIn
              text={h2}
              tag="h2"
              delay={0.2}
              className="mb-8 max-w-7xl font-lato text-3xl font-black md:indent-1 md:text-5xl"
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
      </section>
    </Suspense>
  );
}

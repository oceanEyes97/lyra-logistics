import ResponsiveImage from "./ResponsiveImage"; // Import the new ResponsiveImage component
import DelayedFadeIn from "../Animations/DelayedFadeIn ";

export default function InsightsHero({ h1 }) {
  return (
    <section className="relative h-screen max-h-104 xl:max-h-120">
      {/* Use ResponsiveImage to dynamically load mobile or desktop images */}
      <ResponsiveImage
        mobileSrc="/Backgrounds/Insights-hero-mobile.webp"
        desktopSrc="/Backgrounds/Insights-hero-desktop.webp"
        alt="Insights Hero Image"
        blur={`blur-[6px]`}
      />
      {/* Hero Text */}
      <section className="text-orange-web relative z-20 flex h-full flex-col items-center justify-center px-4 text-center md:px-0 md:pt-0">
        <DelayedFadeIn
          text={h1}
          tag="h1"
          delay={0.2}
          className="font-lato mb-8 max-w-2xl text-3xl font-black md:indent-1 md:text-5xl lg:text-6xl"
        />
      </section>
    </section>
  );
}

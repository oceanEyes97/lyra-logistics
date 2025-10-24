import AnimatedHeading from "../Animations/AnimatedHeading";
import ResponsiveBackground from "../Responsive/ResponsiveBackground";
export default function TiaCertification({ h2, p }) {
  return (
    <section className="grid grid-cols-1 gap-4 transition-all duration-300 dark:bg-oxford-blue">
      <section className="px-4 py-12 text-center xl:px-72 xl:py-28">
        <h2 className="font-lato text-h2 text-orange-web">
          <AnimatedHeading>{h2}</AnimatedHeading>
        </h2>
        <p className="font-lato text-base font-bold text-oxford-blue dark:text-white">
          {p}
        </p>
      </section>
      <section>
        <ResponsiveBackground
          mobileSrc="/Backgrounds/tia-mobile-background.webp"
          desktopSrc="/Backgrounds/tia-desktop-background.webp"
          alt="TIA Certification"
          width={1920}
          height={600}
        />
      </section>
    </section>
  );
}

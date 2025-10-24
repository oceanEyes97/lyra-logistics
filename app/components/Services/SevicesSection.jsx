import AnimatedHeading from "../Animations/AnimatedHeading";
import ServicesCarousel from "./ServicesCarousel";

export default function ServicesSection({ h2 }) {
  const services = [
    {
      title: "FTL",
      description:
        "Dependable and cost-effective process to transport large goods shipments.",
      icon: "/icons/ftl.svg",
    },
    {
      title: "LTL",
      description: "The best choice if you're shipping a smaller load.",
      icon: "/icons/ltl.svg",
    },
    {
      title: "Intermodal",
      description:
        "Discover an effective way to transport goods and commodities over long distances nationwide.",
      icon: "/icons/intermodal.svg",
    },
    {
      title: "Specialized",
      description:
        "Services tailored to meet the specific demands and requirements of your business.",
      icon: "/icons/specialized.svg",
    },
  ];

  return (
    <section className="py-16 dark:bg-oxford-blue">
      <AnimatedHeading>
        <h2 className="text-center font-lato text-h2 text-orange-web">{h2}</h2>
      </AnimatedHeading>

      <ServicesCarousel services={services} />
    </section>
  );
}

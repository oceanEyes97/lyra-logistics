import BannerCTA from "./components/CTA/BannerCTA";
import ContactFormSection from "./components/Forms/ContactFormSection";
import HeroComponent from "./components/Hero/HeroComponent";
import ImpactSection from "./components/Impact/ImpactSection";
import TiaCertification from "./components/Intro/TiaCertification";
import ServicesSection from "./components/Services/SevicesSection";

export default function Home() {
  return (
    <section>
      <HeroComponent
        h1={`Boost your Cargo, Simplify your Shipping`}
        h2={`Elevated logistics, a dependable network of carriers.`}
      />
      <TiaCertification
        h2={`Discover the difference`}
        p={`Experience trusted transportation solutions supported by a 200+ truck asset fleet and an exclusive network of over 2,000 additional carriers. Elevated in-house maintenance and skilled mechanics to maintain high standards across all operations. Guaranteed consistent capacity and dependable performance for logistics across the USA.`}
      />
      <ServicesSection h2={`Services`} />
      <BannerCTA
        h2={`Searching for nationwide transportation solutions`}
        text={"Get a Quote"}
        link={"/contact"}
      />
      <ImpactSection
        h2={`Our Impact`}
        p={`Smarter and reliable delivery makes a difference. 
See our impact in numbers.`}
      />
      <ContactFormSection h3={`Contact Us`} />
    </section>
  );
}

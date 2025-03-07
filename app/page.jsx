import BannerCTA from "./components/CTA/BannerCTA";
import ContactFormSection from "./components/Forms/ContactFormSection";
import HeroComponent from "./components/Hero/HeroComponent";
import ImpactSection from "./components/Impact/ImpactSection";
import TiaCertification from "./components/Intro/TiaCertification";
import ServicesSection from "./components/Services/SevicesSection";

export async function generateMetadata() {
  const publishDate = new Date("2024-11-15T00:00:00.000Z");

  return {
    title: {
      absolute: "Home | Lyra Logistics",
    },
    description:
      "Lyra Logistics, - Elevated logistics, a dependable network of carriers.",
    alternates: {
      canonical: "https://lyralogistics.com",
    },
    openGraph: {
      title: "Lyra Logistics",
      description:
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers.",
      url: "https://lyralogistics.com",
      siteName: "Lyra Logistics",
      locale: "en_US",
      type: "website",
      publishedTime: publishDate.toISOString(),
      images: [
        {
          url: "https://lyralogistics.com/opengraph/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Lyra Logistics",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Lyra Logistics",
      description:
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers.",
      images: [
        {
          url: "https://lyralogistics.com/opengraph/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "Lyra Logistics",
        },
      ],
    },
    other: {
      "og:type": "website",
      "og:site_name": "Lyra Logistics",
      "og:locale": "en_US",
      "og:updated_time": new Date().toISOString(),
      "dc.date": publishDate.toISOString().split("T")[0],
      "dc.date.issued": publishDate.toISOString().split("T")[0],
      "dc.date.created": publishDate.toISOString().split("T")[0],
    },
    authors: [{ name: "Lyra Logistics" }],
    publisher: "Lyra Logistics",
    robots: { index: true, follow: true },
    metadataBase: new URL("https://lyralogistics.com/"),
  };
}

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
        link={"/shippers"}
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

import FirstStepBanner from "../components/CTA/FirstStepBanner";
import PartnerUpBanner from "../components/CTA/PartnerUpBanner";
import ServicesHero from "../components/Hero/ServicesHero";
import ImpactSection from "../components/Impact/ImpactSection";
import Principles from "../components/Principles/Principles";

export async function generateMetadata() {
  const publishDate = new Date("2024-11-15T00:00:00.000Z");

  return {
    title: {
      absolute: "Services | Lyra Logistics",
    },
    description:
      "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
    alternates: {
      canonical: "https://lyralogistics.com/services",
    },
    openGraph: {
      title: "Lyra Logistics",
      description:
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
      url: "https://lyralogistics.com/services",
      siteName: "Lyra Logistics",
      locale: "en_US",
      type: "website",
      publishedTime: publishDate.toISOString(),
      images: [
        {
          url: "https://lyralogistics.com/opengraph/services.png",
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
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
      images: [
        {
          url: "https://lyralogistics.com/opengraph/services.png",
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

export default function Services() {
  const principles = [
    {
      title: "Full Truckload",
      description: `Full truckload services provide a dependable and cost-effective process to transport 
large goods shipments.

When you need to move a large amount of product, our truckload carriers have the experience and expertise to handle your load safely and efficiently.

We offer specialized state-of-the-art equipment suited to your needs and requirements, Long-Haul or Short-Haul, regardless of the distance.`,
      image: "/Backgrounds/service-1.webp",
      bullets: ["Dry Van", "Reefer ", "Flatbed", "Power Only"],
    },
    {
      title: "Less than a Truckload",
      description: `If you're shipping a smaller load, less-than-truckload (LTL) services are typically more convenient than FTL loads. In addition, they offer flexibility, improve transit times, generate less waste, and impact on the environment.

LTL shipping is a viable option for businesses that ship smaller shipments or have irregular shipping patterns.

We provide a strategic nationwide transportation management system that will generate savings for your business.
`,
      image: "/Backgrounds/service-2.webp",
    },
    {
      title: "Intermodal",
      description: `Intermodal freight is an effective way to transport goods and commodities over long distances.

This method involves using more than one mode of transportation - such as rail, ship, and truck - to move materials and products from one location to the next. Intermodal transportation is the future of shipping, and it can provide many benefits for your business.`,
      image: "/Backgrounds/service-3.webp",
    },
    {
      title: "Specialized",
      description: `Whether it's transporting oversized or unusual items, shipments that require licensing, moving fragile goods, or handling other types of freight, we have a solution tailored to your preferences.

We can accommodate your special requirements, such as length, width, weight, or time restrictions, by providing a range of different trailers for your shipments, including:`,
      image: "/Backgrounds/service-4.webp",
      bullets: [
        "Specialized",
        "Expedited ",
        "Power Only",
        "Over-Size and Dimensional",
      ],
    },
  ];
  return (
    <section>
      <ServicesHero
        h1={`Services`}
        p={`Full - Dependable and cost-effective process 
to transport large goods shipments.`}
      />
      <Principles principles={principles} />
      <FirstStepBanner h2={`Let's take the first step together`} />
      <ImpactSection
        h2={`Our Impact`}
        p={`Smarter and reliable delivery makes a difference. 
  See our impact in numbers.`}
      />
      <PartnerUpBanner h2={`Let's Partner Up`} />
    </section>
  );
}

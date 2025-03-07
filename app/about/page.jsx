import AboutHero from "../components/Hero/AboutHero";
import MissionVisionGoal from "../components/Impact/MissionVisionGoal";
import AboutUsStats from "../components/Intro/AboutUsStats";
import Principles from "../components/Principles/Principles";
import TestimonialSection from "../components/Testimonials/TestimonialSection";

export async function generateMetadata() {
  const publishDate = new Date("2024-11-15T00:00:00.000Z");

  return {
    title: {
      absolute: "About | Lyra Logistics",
    },
    description:
      "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
    alternates: {
      canonical: "https://lyralogistics.com/about",
    },
    openGraph: {
      title: "Lyra Logistics",
      description:
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
      url: "https://lyralogistics.com/about",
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
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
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
    metadataBase: new URL("https://lyralogistics.com"),
  };
}

export default function About() {
  const principles = [
    {
      title: "Keep Elevating",
      description: `Challenge yourself to grow. 
  Explore innovative ways to seize opportunities. 
  Share your insights and embrace learning from others, ensuring we all stay ahead in a dynamic world.`,
      image: "/Backgrounds/principle-one.webp",
    },
    {
      title: "Trust First",
      description: `Be transparent, truthful, and committed to keeping your promises, so we can build trust and depend on one another when it matters most.`,
      image: "/Backgrounds/principle-two.webp",
    },
    {
      title: "Quality",
      description:
        "This industry is not just about moving freight—it's about ensuring peace of mind for clients, creating lasting partnerships, and consistently exceeding expectations.",
      image: "/Backgrounds/principle-three.webp",
    },
    {
      title: "Integrity and Beyond",
      description:
        "Speak with clarity and act with unwavering integrity. Be reliable by honoring your commitments and fostering an environment where trust thrives.",
      image: "/Backgrounds/principle-four.webp",
    },
  ];

  return (
    <section>
      <AboutHero h1={`About us`} />
      <AboutUsStats />
      <MissionVisionGoal />
      <Principles principles={principles} h2={`The Lyra Way`} />
      <TestimonialSection h2={`Testimonials`} />
    </section>
  );
}

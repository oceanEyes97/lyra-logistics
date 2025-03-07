import CarriersForm from "../components/Forms/CarriersForm";

export async function generateMetadata() {
  const publishDate = new Date("2024-11-15T00:00:00.000Z");

  return {
    title: {
      absolute: "Carriers | Lyra Logistics",
    },
    description:
      "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
    alternates: {
      canonical: "https://lyralogistics.com/carriers",
    },
    openGraph: {
      title: "Lyra Logistics",
      description:
        "Lyra Logistics, - Elevated logistics, a dependable network of carriers. Want to know more? Contact us today!",
      url: "https://lyralogistics.com/carriers",
      siteName: "Lyra Logistics",
      locale: "en_US",
      type: "website",
      publishedTime: publishDate.toISOString(),
      images: [
        {
          url: "https://lyralogistics.com/opengraph/carriers.png",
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
          url: "https://lyralogistics.com/opengraph/carriers.png",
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

export default function Carriers() {
  return (
    <section>
      <CarriersForm />
    </section>
  );
}

import ImpactCarousel from "./ImpactCarousel";
import ImpactCard from "./ImpactCard";
import AnimatedHeading from "../Animations/AnimatedHeading";

const impactData = [
  { value: "95.6", description: "OTD percentage,\nLess than 1% Givebacks." },
  { value: "25,000", description: "Shipments managed yearly" },
  {
    value: "11,700,000+",
    description: "Lbs of Plastic packaging hauled yearly",
  },
  { value: "22,500,000+", description: "Lbs of Steel hauled yearly" },
  { value: "800,000", description: "Bottles of Wine hauled yearly" },
  { value: "175,000,000", description: "Magazines hauled yearly" },
];

export default function ImpactSection({ h2, p }) {
  return (
    <section className="py-16 dark:bg-oxfordBlue">
      <div className="text-center">
        <AnimatedHeading>
          <h2 className="whitespace-pre-wrap text-center font-lato text-h3 font-black text-orangeWeb xl:text-h2">
            {h2.split("\n").map((hedding, idx) => (
              <span key={idx}>
                {hedding}
                <br />
              </span>
            ))}
          </h2>
        </AnimatedHeading>
        <p className="mt-4 whitespace-pre-wrap text-center font-lato text-base font-bold text-oxfordBlue dark:text-white">
          {p.split("\n").map((paragraph, idx) => (
            <span key={idx}>
              {paragraph}
              <br />
            </span>
          ))}
        </p>
      </div>

      <div className="mt-12 hidden grid-cols-1 gap-12 text-center sm:grid-cols-2 lg:grid lg:grid-cols-3">
        {impactData.map((item, index) => (
          <ImpactCard
            key={index}
            value={item.value}
            description={item.description}
          />
        ))}
      </div>

      <div className="mt-12 lg:hidden">
        <ImpactCarousel impactData={impactData} />
      </div>
    </section>
  );
}

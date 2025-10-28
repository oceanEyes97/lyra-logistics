import AnimatedCounter from "../Animations/AnimatedCounter";
import AnimatedHeading from "../Animations/AnimatedHeading";

const data = [
  [
    { value: "2000", label: "Carriers" },
    { value: "200+", label: "Asset fleet" },
  ],
  [
    { value: "3", label: "Continents" },
    { value: "145+", label: "Clients" },
  ],
  [
    { value: "300+", label: "Team members" },
    { value: "4", label: "States" },
  ],
];

export default function AboutUsStats() {
  return (
    <section className="mx-auto px-6 py-12 transition-all duration-300 dark:bg-oxford-blue md:px-12 md:py-20 lg:px-20 lg:py-28 xl:px-40">
      {/* Main Grid Container */}
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Left Side - Text Section */}
        <div className="space-y-6 font-lato">
          <h2 className="text-h2 font-black text-orange-web sm:text-4xl">
            <AnimatedHeading>Who are we?</AnimatedHeading>
          </h2>
          <p className="text-base text-oxford-blue dark:text-white">
            Lyra Logistics is a freight brokerage company specializing in
            providing tailored logistics solutions. We connect shippers with a
            reliable network of carriers, utilizing advanced tracking systems
            for shipment transparency, and optimizing supply chain operations
            for efficiency.
          </p>
          <p className="text-lg font-bold text-oxford-blue dark:text-white">
            Our focus is on building strong partnerships, ensuring that clients
            receive personalized services suited to their unique transportation
            needs.
          </p>
        </div>

        {/* Right Side - Statistics Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-12">
          {data.flat().map((item, index) => {
            // Define background colors based on index positions
            const bgColor =
              index === 0
                ? "bg-oxford-blue dark:bg-white"
                : index === 5
                  ? "bg-blue-gray"
                  : "bg-orange-web";

            // Define column spans based on index and screen size
            const colSpan =
              index < 3
                ? "col-span-1 md:col-span-4" // First three boxes take full width on mobile
                : "col-span-0 md:col-span-4"; // Last three boxes take half width on mobile

            // Override specific column spans for desktop
            const finalColSpan =
              index === 1
                ? "col-span-1 md:col-span-5"
                : // Asset fleet is wider on desktop
                  index === 2
                  ? "col-span-1 md:col-span-3"
                  : // Continents is narrower on desktop
                    colSpan;

            return (
              <div
                key={index}
                className={`flex items-center justify-center rounded-lg p-4 ${bgColor} ${finalColSpan}`}
              >
                <div className="text-center">
                  <AnimatedCounter
                    value={item.value}
                    style={`${index === 0 ? "text-orange-web dark:text-oxford-blue" : "text-oxford-blue"} font-black text-h3 md:text-h2 xl:text-h1`}
                  />
                  <p
                    className={`mt-2 text-sm font-bold ${index === 0 ? "text-white dark:text-oxford-blue" : "text-white"}`}
                  >
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

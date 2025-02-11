import { Carousel } from "flowbite-react";
import ImpactCard from "./ImpactCard";

const customTheme = {
  root: {
    base: "relative h-full w-full",
    leftControl: "hidden",
    rightControl: "hidden",
  },
  indicators: {
    base: "h-4 w-4 rounded-full lg:hidden",
    active: { off: "bg-gray-300 hover:bg-gray-500", on: "bg-orangeWeb" },
    wrapper: "absolute -bottom-9 left-1/2 flex -translate-x-1/2 space-x-3",
  },
  scrollContainer: {
    base: "flex h-full snap-mandatory overflow-y-hidden overflow-x-scroll scroll-smooth",
    snap: "snap-x",
  },
};

export default function ImpactCarousel({ impactData }) {
  return (
    <div className="h-[300px]">
      <Carousel theme={customTheme} slide={false}>
        {impactData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center space-y-4 text-center"
          >
            <ImpactCard value={item.value} description={item.description} />
          </div>
        ))}
      </Carousel>
    </div>
  );
}

import { PrinciplesClient } from "./PrinciplesClient";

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

export default function Principles() {
  return (
    <section className="w-full px-6 py-16 transition-colors duration-300 dark:bg-oxfordBlue lg:px-20">
      <PrinciplesClient principles={principles} />
    </section>
  );
}

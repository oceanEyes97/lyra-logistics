import { PrinciplesClient } from "./PrinciplesClient";

export default function Principles({ principles, h2 }) {
  return (
    <section className="w-full px-6 py-16 transition-colors duration-300 dark:bg-oxford-blue lg:px-20">
      <PrinciplesClient principles={principles} h2={h2} />
    </section>
  );
}

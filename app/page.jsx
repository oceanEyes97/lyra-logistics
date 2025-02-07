import HeroComponent from "./components/Hero/HeroComponent";

export default function Home() {
  return (
    <section>
      <HeroComponent
        h1={`Boost your Cargo, Simplify your Shipping`}
        h2={`Elevated logistics, a dependable network of carriers.`}
      />
    </section>
  );
}

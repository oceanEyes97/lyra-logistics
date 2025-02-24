import { Suspense } from "react";
import AboutHero from "../components/Hero/AboutHero";
import MissionVisionGoal from "../components/Impact/MissionVisionGoal";
import AboutUsStats from "../components/Intro/AboutUsStats";
import Principles from "../components/Principles/Principles";
import TestimonialSection from "../components/Testimonials/TestimonialSection";
import LoadingSpiner from "../components/LoadingSpiner";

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
    <Suspense fallback={<LoadingSpiner />}>
      <section>
        <AboutHero h1={`About us`} />
        <AboutUsStats />
        <MissionVisionGoal />
        <Principles principles={principles} h2={`The Lyra Way`} />
        <TestimonialSection h2={`Testimonials`} />
      </section>
    </Suspense>
  );
}

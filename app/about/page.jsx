import AboutHero from "../components/Hero/AboutHero";
import MissionVisionGoal from "../components/Impact/MissionVisionGoal";
import AboutUsStats from "../components/Intro/AboutUsStats";

export default function About() {
  return (
    <section>
      <AboutHero h1={`About us`} />
      <AboutUsStats />
      <MissionVisionGoal />
    </section>
  );
}

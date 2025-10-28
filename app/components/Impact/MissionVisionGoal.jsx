import { MissionVisionGoalClient } from "./MissionVisionGoalClient";

const sections = [
  {
    title: "Vision",
    text: "We want to be the ultimate choice for dependable and efficient logistics solutions. We redefine logistics daily with speed and reliability.",
  },
  {
    title: "Mission",
    text: "Simplifying freight by connecting businesses to the right carriers at the right time, every time.",
  },
  {
    title: "Goal",
    text: "Deliver smarter and use hybrid coverage to make a difference in transportation.",
  },
];

export default function MissionVisionGoal() {
  return (
    <section className="relative overflow-hidden py-16 font-lato transition-all duration-300 dark:bg-oxford-blue">
      <MissionVisionGoalClient sections={sections} />
    </section>
  );
}

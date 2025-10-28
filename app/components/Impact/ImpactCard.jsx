import AnimatedCounter from "../Animations/AnimatedCounter";

export default function ImpactCard({ value, description }) {
  return (
    <div className="text-center">
      <AnimatedCounter
        value={value}
        style={`text-oxford-blue dark:text-orange-web font-bold text-h3 xl:text-h2`}
      />
      <p className="break mt-2 whitespace-pre-wrap text-wrap font-lato text-base text-blue-gray">
        {description.split("\n").map((description, idx) => (
          <span key={idx}>
            {description}
            <br />
          </span>
        ))}
      </p>
    </div>
  );
}

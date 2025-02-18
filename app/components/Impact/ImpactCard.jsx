import AnimatedCounter from "../Animations/AnimatedCounter";

export default function ImpactCard({ value, description }) {
  return (
    <div className="text-center">
      <AnimatedCounter value={value} />
      <p className="break mt-2 whitespace-pre-wrap text-wrap font-lato text-base text-blueGray">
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

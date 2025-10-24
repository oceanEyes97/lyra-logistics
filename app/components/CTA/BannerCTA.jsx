import AnimatedHeading from "../Animations/AnimatedHeading";
import ButtonCTA from "./ButtonCTA";

export default function BannerCTA({ h2, link, text, bStyle, blank = false }) {
  return (
    <section className="flex justify-center bg-orange-web py-10 transition-all duration-300">
      <section
        className={`flex w-full max-w-5xl flex-col items-center justify-evenly gap-6 px-8 py-4 md:gap-4 lg:min-h-24 lg:gap-6 ${bStyle} md:flex-row`}
      >
        <AnimatedHeading>
          <h2 className="whitespace-pre-wrap text-center font-lato text-h4 font-black text-white md:text-left xl:text-h3">
            {h2.split("\n").map((hedding, idx) => (
              <span key={idx}>
                {hedding}
                <br />
              </span>
            ))}
          </h2>
        </AnimatedHeading>

        <ButtonCTA
          CTA={text}
          link={link}
          blank={blank}
          style={`bg-transparent border font-black border-white hover:bg-oxford-blue dark:hover:bg-blue-gray`}
        />
      </section>
    </section>
  );
}

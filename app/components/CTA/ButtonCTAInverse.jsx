import MotionDiv from "../Animations/MotionDiv";
import { Button } from "flowbite-react";
import { MdArrowForward } from "react-icons/md";

const ButtonCTAInverse = ({ CTA, link, style }) => {
  return (
    <section>
      <Button
        href={link}
        className={`group max-w-52 items-center rounded-lg bg-orange-web font-lato text-bold text-white transition-all duration-300 hover:bg-oxford-blue dark:bg-oxford-blue dark:hover:bg-blue-gray md:flex ${style}`}
      >
        <MotionDiv>
          <span className="flex flex-row">
            <span className="ml-3">{CTA}</span>
            <MdArrowForward className="ml-1 mt-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </span>
        </MotionDiv>
      </Button>
    </section>
  );
};

export default ButtonCTAInverse;

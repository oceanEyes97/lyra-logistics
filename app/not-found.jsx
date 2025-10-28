"use client";
import { useRouter } from "next/navigation";
import { Button } from "flowbite-react";
import MotionDiv from "./components/Animations/MotionDiv";
import { MdArrowForward } from "react-icons/md";

function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="bg-not-found h-screen w-full bg-cover bg-center font-lato">
      <div className="flex h-full w-full items-center justify-center backdrop-brightness-50">
        <div className="rounded-lg border border-orange-web bg-black/50 p-4 text-center md:p-8">
          <div className="flex flex-col items-center md:flex-row md:items-center">
            <h2 className="text-5xl uppercase text-orange-web xl:text-7xl 2xl:text-7xl">
              404
            </h2>
            <div className="md mx-4 my-2 h-px w-1/2 bg-blue-gray md:h-24 md:w-px"></div>
            <p className="text-3xl text-orange-web">Looks Like You Got Lost!</p>
          </div>
          <div className="mt-4 flex justify-center md:mt-6">
            <Button
              onClick={() => router.back()}
              as="span"
              className="group max-w-52 cursor-pointer items-center rounded-lg bg-orange-web text-bold text-white transition-all duration-300 hover:bg-oxford-blue dark:bg-oxford-blue dark:hover:bg-blue-gray md:flex"
            >
              <MotionDiv>
                <span className="flex flex-row">
                  <span className="ml-3">Go Back</span>
                  <MdArrowForward className="ml-1 mt-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </MotionDiv>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;

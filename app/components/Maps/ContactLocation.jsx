import Link from "next/link";
import AnimatedImage from "../Animations/AnimatedImage";
import MotionDiv from "../Animations/MotionDiv";
import GoogleMapComponent from "./GoogleMap";

const ContactLocation = ({ location }) => {
  return (
    <section className="grid grid-cols-1 pb-10 font-lato">
      <section className="mx-auto flex flex-col justify-center">
        <AnimatedImage>
          {/* Google Maps Container (Lazy Loaded) */}
          <GoogleMapComponent location={location} />
        </AnimatedImage>

        <section className="mt-4 flex flex-col space-y-1 text-left text-oxford-blue dark:text-orange-web">
          <h3 className="text-h5">{location.address}</h3>
          <p className="text-base">{location.workingHours}</p>
          <Link
            className="text-base hover:text-blue-gray"
            href={`tel:${location.phoneNumber}`}
          >
            <MotionDiv>{location.phoneNumber}</MotionDiv>
          </Link>
          <Link
            className="text-base hover:text-blue-gray"
            href={`mailto:${location.email}`}
          >
            <MotionDiv>{location.email}</MotionDiv>
          </Link>
        </section>
      </section>
    </section>
  );
};

export default ContactLocation;

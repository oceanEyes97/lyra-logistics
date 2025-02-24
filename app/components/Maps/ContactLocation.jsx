"use client";
import Link from "next/link";
import AnimatedImage from "../Animations/AnimatedImage";
import { useEffect, useRef } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import MotionDiv from "../Animations/MotionDiv";

const ContactLocation = ({ location }) => {
  const mapRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return; // Prevents execution on the server

    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
      console.error("Google Maps API Key is missing.");
      return;
    }

    const loader = new Loader({
      apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
      version: "weekly",
      libraries: ["marker"], // ✅ Ensure Advanced Marker Library is loaded
    });

    loader
      .load()
      .then(() => {
        if (!mapRef.current) return; // Prevents running on unmounted component

        const map = new google.maps.Map(mapRef.current, {
          center: location.coords,
          zoom: 17,
          mapId: "YOUR_MAP_ID", // Optional, replace with your Map ID
        });

        const customIcon = {
          url: "/icons/google-pin.webp",
          scaledSize: new google.maps.Size(30, 30),
        };

        // ✅ Create a DOM Node for the AdvancedMarkerElement
        const markerElement = document.createElement("div");
        markerElement.style.width = "30px";
        markerElement.style.height = "30px";

        const img = document.createElement("img");
        img.src = customIcon.url;
        img.style.width = "100%";
        img.style.height = "100%";

        markerElement.appendChild(img); // Append image to marker element

        if (google.maps.marker?.AdvancedMarkerElement) {
          console.log("Using AdvancedMarkerElement ✅");
          new google.maps.marker.AdvancedMarkerElement({
            map,
            position: location.coords,
            title: location.city,
            content: markerElement, // ✅ Now using a real DOM Node
          });
        } else {
          console.warn(
            "google.maps.marker is not available, falling back to standard Marker ❌.",
          );
          new google.maps.Marker({
            map,
            position: location.coords,
            title: location.city,
            icon: customIcon,
          });
        }
      })
      .catch((error) => {
        console.error("Google Maps failed to load:", error);
      });
  }, [location]);

  return (
    <section className="grid grid-cols-1 pb-10 font-lato">
      <section className="mx-auto flex flex-col justify-center">
        <AnimatedImage>
          {/* Google Maps Container */}
          <section
            ref={mapRef}
            className="aspect-[1.5] w-screen max-w-80 rounded-lg md:aspect-square md:max-w-2xl lg:aspect-[1.1] lg:max-w-md xl:max-w-lg"
          />
        </AnimatedImage>

        <section className="mt-4 flex flex-col space-y-1 text-left text-oxfordBlue dark:text-orangeWeb">
          <h3 className="text-h5">{location.address}</h3>
          <p className="text-base">{location.workingHours}</p>
          <Link
            className="text-base hover:text-blueGray"
            href={`tel:${location.phoneNumber}`}
          >
            <MotionDiv>{location.phoneNumber}</MotionDiv>
          </Link>
          <Link
            className="text-base hover:text-blueGray"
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

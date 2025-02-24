"use client";
import { Suspense } from "react";
import ContactLocation from "../Maps/ContactLocation";
import ContactForm from "./ContactForm";
import LoadingSpiner from "../LoadingSpiner";

export default function ContactFormAndMap() {
  const location = {
    coords: { lat: 41.889437, lng: -87.618562 },
    address: "345 E Wacker Drive Chicago, Illinois 60601",
    city: "Chicago", // Add this line
    workingHours: `Working Hours: 8AM-5PM`,
    phoneNumber: `+1 224-803-2959`,
    email: "partnership@lyralogistics.com",
  };

  return (
    <Suspense fallback={<LoadingSpiner />}>
      <section className="bg-orangeWeb transition-all duration-500 dark:bg-oxfordBlue">
        <section className="grid grid-cols-1 md:px-5 lg:grid-cols-2 lg:px-10 xl:px-28">
          <ContactForm />
          <ContactLocation location={location} />
        </section>
      </section>
    </Suspense>
  );
}

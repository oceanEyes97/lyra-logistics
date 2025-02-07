"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function ResponsiveImage({ mobileSrc, desktopSrc, alt }) {
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size on client-side
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // Initial check
    handleResize();

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="absolute inset-0 h-full w-full">
      <Image
        src={isMobile ? mobileSrc : desktopSrc}
        title={isMobile ? `${alt} mobile` : `${alt} desktop`}
        alt={alt}
        fill={true} // Makes the image fill the container
        priority={true} // Preload for better LCP
        className="object-cover object-right blur-[7px] md:object-center md:blur-md"
      />
    </div>
  );
}

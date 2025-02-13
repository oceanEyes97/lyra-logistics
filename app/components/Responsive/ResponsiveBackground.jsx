"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function ResponsiveBackground({
  mobileSrc,
  desktopSrc,
  alt,
  width,
  height,
  className,
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`relative w-full ${className}`}>
      <Image
        src={isMobile ? mobileSrc : desktopSrc}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 768px) 100vw, 1920px"
        className="h-auto w-full object-cover"
        priority
      />
    </div>
  );
}

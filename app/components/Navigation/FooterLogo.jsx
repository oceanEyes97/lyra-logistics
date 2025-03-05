"use client";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import Link from "next/link";
import MotionDiv from "../Animations/MotionDiv";

export default function FooterLogo() {
  const { ref, inView } = useInView({
    triggerOnce: true, // Load only once when it enters the viewport
    threshold: 0.1, // Triggers when 10% of the image is visible
  });

  return (
    <div ref={ref}>
      {inView && (
        <Link href="/">
          <MotionDiv>
            <Image
              src="/Logos/lyra-logo.webp"
              alt="Lyra Logistics Logo"
              width={120}
              height={60}
              loading="lazy"
              decoding="async"
            />
          </MotionDiv>
        </Link>
      )}
    </div>
  );
}

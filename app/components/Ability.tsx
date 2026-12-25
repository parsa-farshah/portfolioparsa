"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import AbilitySlideSmooth from "./AbilitySlideSmooth";
import myData from "../store";
import { Carattere } from "next/font/google";


gsap.registerPlugin(ScrollTrigger);

const carattere = Carattere({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Ability() {
  const { theme } = myData();
  const container = useRef<HTMLDivElement>(null);
  const slides = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    slides.current = slides.current.slice(0, 4);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "+=4000",
        scrub: 1,
        pin: true,
      },
    });

    slides.current.forEach((slide, i) => {
      tl.fromTo(slide, { y: 800, scale: 0.8 }, { y: 0, scale: 1, duration: 1 });
    });
  }, []);

  return (
    <div ref={container} className="relative py-20">
 
      {[
        {
          text: "Front-End Development",
          src: "/icons/pen.png",
          paragraph:
            "Production-ready interfaces built with Next.js, React and TypeScript. A component-based architecture and strict typing keep the codebase clean and easy to extend as the product grows.",
        },
        {
          text: "API Integration",
          src: "/icons/flash.png",
          paragraph:
            "Reliable data layers with TanStack Query and Zustand — caching, loading, error and empty states handled properly, with type-safe models across the app.",
        },
        {
          text: "Pixel-Perfect UI",
          src: "/icons/diamond.png",
          paragraph:
            "Designs translated into precise, accessible interfaces with Tailwind CSS and a shared design system — consistent spacing, typography and layouts from mobile to large screens.",
        },
        {
          text: "Motion & Interaction",
          src: "/icons/cube.png",
          paragraph:
            "Scroll-driven GSAP animations and micro-interactions that guide attention and add personality, while keeping every page smooth and fast.",
        },
      ].map((item, i) => (
        <AbilitySlideSmooth
          key={i}
          ref={(el: any) => (slides.current[i] = el)}
          src={item.src}
          text={item.text}
          paragraph={item.paragraph}
          z={i}
        />
      ))}
    </div>
  );
}

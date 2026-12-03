import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface AnimatedTextProps {
  title: string;
  containerClass?: string;
}

export default function AnimatedText({
  title,
  containerClass = "",
}: AnimatedTextProps) {
  const titleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const words = titleRef.current?.querySelectorAll(".animated-word");

      if (!words?.length) return;

      gsap.fromTo(
        words,
        {
          opacity: 0,
          x: 10,
          y: 51,
          z: -60,
          rotationY: 60,
          rotationX: -40,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          z: 0,
          rotationY: 0,
          rotationX: 0,
          duration: 10,
          stagger: 0.02,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "100 bottom",
            toggleActions: "play none none reverse",
          },
        },
      );
    },
    { scope: titleRef },
  );

  return (
    <div ref={titleRef} className={`animated-title ${containerClass}`}>
      {title.split("<br />").map((line, idx) => (
        <div
          key={idx}
          className="flex-center max-w-full flex-wrap gap-2 px-10 md:gap-3"
        >
          {line.split(" ").map((word, i) => (
            <span
              key={i}
              className="animated-word"
              dangerouslySetInnerHTML={{ __html: word }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

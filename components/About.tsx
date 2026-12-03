import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import AnimatedText from "../components/AnimatedText";
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });
  return (
    <div id="about-section" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-12 flex flex-col items-center gap-5">
        <div className="font-general text-sm uppercase md:text-[10px]">
          Welcome to zentry
        </div>

        <AnimatedText
          title="Disc<b>o</b>ver the w<b>o</b>rld's <br /> l<b>a</b>rgest sh<b>a</b>red <br /> <b>a</b>dventure"
          containerClass="uppercase text-black text-center text-5xl mt-2 leading-[0.8]"
        />

        <div className="about-subtext">
          <p>The Game Of Games begins-your life, Now An Epic MMORPG</p>
          <p>Zentry unites every player from countless games and actions</p>
        </div>
      </div>

      <div className="relative h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="img/about.webp"
            alt="Background"
            className="absolute top-0 left-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

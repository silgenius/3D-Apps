import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";
import Button from "./Button";

const navBarItems = ["Nexus", "Vault", "Prologue", "About", "Contact"];
function NavBar() {
  const navContainerRef = useRef<HTMLDivElement>(null);
  const audioElementRef = useRef<HTMLAudioElement>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [lastScrollY, setLastScrollY] = useState<number | null>(null);
  const [isNavVisible, setisNavVisible] = useState(true);

  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    if (currentScrollY === 0) {
      setisNavVisible(true);
      navContainerRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > (lastScrollY as number)) {
      setisNavVisible(false);
      navContainerRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < (lastScrollY as number)) {
      setisNavVisible(true);
      navContainerRef.current?.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.2,
    });
  }, [isNavVisible]);

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prev) => {
      if (!prev) audioElementRef.current?.play();
      else audioElementRef.current?.pause();

      return !prev;
    });
  };

  return (
    <header
      ref={navContainerRef}
      className="fixed top-3 max-w-screen z-80 inset-x-0 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <nav className="flex items-center justify-between size-full p-4">
        <div className="flex items-center gap-7">
          <img src="/img/logo.png" alt="logo" className="w-10" />
          <Button
            title={"Products"}
            id="header-product-button"
            rightIcon={<TiLocationArrow size={15} />}
            containerClass="bg-blue-50 md:flex items-center justify-center"
          />
        </div>

        <div className="flex items-center gap-7 h-full">
          <div className="hidden md:block">
            {navBarItems.map((item) => (
              <a
                className="nav-hover-btn"
                href={`#${item.toLocaleLowerCase()}`}
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="ml-10 flex items-center space-x-0.5"
            onClick={toggleAudioIndicator}
          >
            <audio
              className="hidden"
              src="/audio/loop.mp3"
              loop
              ref={audioElementRef}
            />
            {[1, 2, 3, 4].map((bar, idx) => (
              <div
                key={idx}
                className={`indicator-line ${isAudioPlaying ? "active" : ""}`}
                style={{ animationDelay: `${bar * 0.1}s` }}
              />
            ))}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;

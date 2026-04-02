import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Navlinks } from "../Constant/Navlinks";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef(null);
  const navItemRefs = useRef([]);
  const sideContentRef = useRef(null);

  // Reset refs on each render
  navItemRefs.current = [];

  const addToRefs = (el) => {
    if (el && !navItemRefs.current.includes(el)) {
      navItemRefs.current.push(el);
    }
  };

  useEffect(() => {
    if (!isOpen || !overlayRef.current) return;

    const tl = gsap.timeline();

    gsap.set(overlayRef.current, { opacity: 0 });
    gsap.set(navItemRefs.current, { opacity: 0, y: 50, skewY: 5 });
    gsap.set(sideContentRef.current, { opacity: 0, x: 20 });

    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.6,
      ease: "power3.inOut",
    })
      .to(
        navItemRefs.current,
        {
          opacity: 1,
          y: 0,
          skewY: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power4.out",
        },
        "-=0.3"
      )
      .to(
        sideContentRef.current,
        { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" },
        "-=0.4"
      );

    return () => tl.kill();
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 w-full z-[100] px-10 py-6 flex justify-between items-center">
      {/* Logo */}
      <h1
        style={{ fontFamily: "'Space Mono', monospace" }}
        className="text-white text-sm tracking-[0.3em] uppercase"
      >
        Anuj Paudel
      </h1>

      {/* Menu Toggle */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        style={{ fontFamily: "'Space Mono', monospace" }}
        className="z-[110] text-white text-xs tracking-[0.2em] uppercase border border-white/30 px-4 py-2 hover:bg-white/10 transition-all duration-300"
      >
        {isOpen ? "✕ Close" : "Menu"}
      </button>

      {/* Fullscreen Overlay */}
      {isOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 bg-[#0a0a0a]/97 z-[105] flex p-10"
        >
          {/* Left — Nav Links */}
          <div className="flex-1 flex flex-col justify-center pl-4">
            {Navlinks.map((item, index) => (
              <div
                key={item.id}
                ref={addToRefs}
                className="flex items-baseline gap-4 py-3 border-b border-white/[0.08] first:border-t first:border-white/[0.08] group cursor-pointer"
              >
                {/* Number */}
                <span
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[10px] text-white/30 tracking-widest min-w-[28px] group-hover:text-white/60 transition-colors duration-300"
                >
                  0{index + 1}
                </span>

                {/* Link */}
                <a
                  href={item.link}
                  onClick={() => setIsOpen(false)}
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-white text-[clamp(40px,6vw,72px)] font-light leading-none tracking-tight
                             group-hover:text-white/40 group-hover:italic group-hover:pl-2
                             transition-all duration-300"
                >
                  {item.name}
                </a>
              </div>
            ))}
          </div>

          {/* Right — Side Content */}
          <div
            ref={sideContentRef}
            className="w-52 flex flex-col justify-between py-2"
          >
            {/* Socials */}
            <div className="mt-10">
              <p
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="text-[9px] text-white/20 tracking-[0.2em] uppercase mb-3"
              >
                Socials
              </p>
              {[
                { name: "GitHub", url: "https://github.com/AnujPaudel22" },
                { name: "LinkedIn", url: "https://www.linkedin.com/in/anuj-paudel-24932b19b/" },
                
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="block text-[10px] text-white/35 tracking-[0.15em] uppercase mb-2.5 hover:text-white transition-colors duration-200"
                >
                  {s.name} ↗
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span
                  style={{ fontFamily: "'Space Mono', monospace" }}
                  className="text-[10px] text-white/40 tracking-widest"
                >
                  Available for work
                </span>
              </div>
              <p
                style={{ fontFamily: "'Space Mono', monospace" }}
                className="text-[10px] text-white/20 tracking-widest"
              >
                Based in Kathmandu, NP
              </p>
            </div>
          </div>

          {/* Vertical Tag */}
          <div
            style={{ fontFamily: "'Space Mono', monospace", writingMode: "vertical-rl" }}
            className="absolute top-0 right-3 text-[9px] text-white/20 tracking-[0.15em] uppercase py-3 rotate-180"
          >
            Portfolio — 2025
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import AnujImg from "../assets/Images/Anuj.jpg";
import Header from "../Components/Header";

const Home = () => {
  const textRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!imgRef.current || !textRef.current) return;
    const tl = gsap.timeline();

    // Image animation
    tl.fromTo(
      imgRef.current,
      { opacity: 0, scale: 0.7 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power3.out" },
    )

      // Text animation
      .fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 2, ease: "power3.out" },
        "-=0.5",
      );
  }, []);
  return (
    <div>
      <div className="bg-black min-h-screen">
        <div>
          <Header />
          <div className="flex flex-col items-center justify-center h-screen bg-black text-white gap-6">
            <img
              ref={imgRef}
              src={AnujImg}
              alt="Anuj"
              className="w-100 h-100 rounded-full object-cover shadow-lg"
            />
            <div ref={textRef} className="text-center space-y-2">
                <h1  className="text-4xl font-extrabold">
              Hello, I’m Anuj 
            </h1>
            <h2  className="text-2xl text-center tracking-tigh" >
              Front-End Developer
            </h2>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

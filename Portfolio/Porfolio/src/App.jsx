import { useEffect, useRef } from "react";
import Navbar from "./Components/Navbar";
import gsap from "gsap";
import TeckStack from "./features/Technologies";
import Projects from "./features/Projects";

const App = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "#hero-text",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 2,
          ease: "power2.out",
        }
      );

      gsap.fromTo(
        "#hero-p",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 2,
          ease: "power4.out",
          delay: 0.3,
        }
      );

      gsap.fromTo(
        "#hero-btn",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 2,
          ease: "power2.inOut",
          delay: 0.5,
        }
      );
    });

    videoRef.current?.play().catch((error) => {
      console.log(error);
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full overflow-hidden bg-[#0A0A0A] text-white">

      {/* HERO SECTION */}
      <section className="relative flex min-h-screen w-full flex-col overflow-hidden pt-4">

        {/* Background Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          src={`${import.meta.env.BASE_URL}167780-837429027_medium.mp4`}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#0A0A0A]/50" />

        {/* Navbar */}
        <div className="relative z-100 px-3 sm:px-5 md:px-8">
          <Navbar />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-16 sm:px-8">

          <div className="w-full max-w-5xl text-center">

            <h1
              id="hero-text"
              className="font-rethink text-4xl font-bold leading-tight sm:text-5xl md:text-7xl lg:text-8xl"
            >
              Building Digital Experiences that Actually Work
            </h1>

            <p
              id="hero-p"
              className="mx-auto mt-6 max-w-3xl font-rethink text-base font-medium leading-relaxed tracking-wide text-gray-400 sm:text-lg md:text-xl"
            >
              I build modern, responsive web applications with clean
              interfaces and reliable backend systems.
            </p>

            <div
              id="hero-btn"
              className="flex flex-wrap items-center justify-center gap-3 pt-7 sm:gap-5"
            >
              <a
                href="#Projects"
                className="rounded-full border bg-linear-to-b from-[#858484] to-[#242323] px-5 py-3 font-rethink text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 sm:text-base"
              >
                VIEW PROJECTS
              </a>

              <a
                href="#Contact"
                className="rounded-full border bg-linear-to-b from-[#858484] to-[#242323] px-5 py-3 font-rethink text-sm font-semibold text-white shadow-2xl transition-transform hover:scale-105 sm:text-base"
              >
                LET'S CONNECT
              </a>
            </div>

          </div>
        </div>
      </section>


      {/* TECHNOLOGY + ABOUT SECTION */}
      <section
        id="About"
        className="relative min-h-screen w-full bg-[#0A0A0A] px-5 py-10 sm:px-8 md:px-10"
      >

        <TeckStack />

        <div className="pt-12 sm:pt-16">

          <div className="flex min-h-[65vh] flex-col justify-between gap-12">

            {/* Heading */}
            <h1 className="w-full max-w-3xl font-rethink text-4xl font-bold leading-tight text-[#cfcaca] sm:text-5xl md:text-6xl">
              A little about the developer behind the code.
            </h1>

            {/* Description */}
            <p className="w-full max-w-2xl self-end font-rethink text-base font-medium leading-relaxed text-[#837f7f] sm:text-lg md:text-xl">
              I'm Jasbir, a full-stack developer who enjoys turning ideas
              into functional digital experiences.

              I work with React, JavaScript, Node.js and MongoDB to build
              modern web applications with clean interfaces and reliable
              functionality.

              I believe good development is more than writing code — it's
              about solving problems, paying attention to details, and
              creating experiences that feel effortless to use.

              Currently learning, building, and pushing myself to become
              a better developer.
            </p>

          </div>
        </div>
      </section>


      {/* PROJECTS SECTION */}
      <section
        id="Projects"
        className="w-full bg-[#0A0A0A] font-rethink"
      >
        <Projects />
      </section>

    </div>
  );
};

export default App;
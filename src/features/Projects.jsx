import { ArrowUpRight } from "lucide-react";
import Footer from "./Footer";

const projects = [
  {
    number: "01",
    name: "Full-Stack E-commerce",
    category: "FULL-STACK DEVELOPMENT",
    description:
      "A complete shopping platform featuring user authentication, product management, and a dedicated seller dashboard.",
    tech: ["React", "Redux Toolkit", "Node.js", "MongoDB"],
    image: `${import.meta.env.BASE_URL}Shopease.png`,
    live: "frontend-ecom-six.vercel.app",
    github: "https://github.com/Jasbir657/Full-Stack-Ecom.git",
  },
  {
    number: "02",
    name: "Ease-UI",
    category: "WEB APPLICATION",
    description:
      "A Reusable Tool-Tip component to use in the Project in TypeScript",
    tech: ["React", "TypeScript",],
    image: `${import.meta.env.BASE_URL}Tool-Tip.png`,
    live: " https://jasbir657.github.io/Ease-UI/",
    github: "https://github.com/Jasbir657/Ease-UI.git",
  },
  {
    number: "03",
    name: "SkyMart",
    category: "FRONTEND DEVELOPMENT",
    description:
      "A modern shopping interface designed with responsive layouts, product browsing, and smooth navigation.",
    tech: ["React", "Tailwind CSS", "React Router"],
    image: `${import.meta.env.BASE_URL}Skymart sss.png`,
    live: "https://jasbir657.github.io/Skymart-/",
    github: "https://github.com/Jasbir657/Skymart-.git",
  },
];

export default function Projects() {
  return (
    <section className="w-full bg-[#0A0A0A] px-6 py-24 md:px-10">

      {/* Heading */}
      <div className="mb-16 flex flex-col gap-4">
        <p className="font-rethink text-sm tracking-[0.3em] text-[#777]">
          SELECTED WORK / 2026
        </p>

        <h2 className="font-rethink text-4xl font-bold text-[#cfcaca] md:text-6xl">
          Things I've <span className="text-[#777]">built.</span>
        </h2>

        <p className="max-w-xl font-rethink text-lg text-[#837f7f]">
          A collection of projects, experiments, and ideas brought to life
          through code.
        </p>
      </div>

      {/* Projects */}
      <div className="flex flex-col gap-20">

        {projects.map((project) => (
          <div
            key={project.number}
            className="group grid grid-cols-1 gap-8 border-t border-white/10 pt-8 lg:grid-cols-2 lg:gap-14"
          >

            {/* Project Image */}
            <div className="overflow-hidden rounded-2xl bg-[#151515]">
              <img
                src={project.image}
                alt={project.name}
                className="h-full min-h-[250px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Project Details */}
            <div className="flex flex-col justify-center gap-6">

              <div className="flex items-center justify-between">
                <span className="font-rethink text-sm text-[#777]">
                  PROJECT / {project.number}
                </span>

                <span className="font-rethink text-xs tracking-widest text-[#777]">
                  {project.category}
                </span>
              </div>

              <h3 className="font-rethink text-3xl font-semibold text-[#cfcaca] md:text-5xl">
                {project.name}
              </h3>

              <p className="max-w-lg font-rethink text-lg leading-relaxed text-[#837f7f]">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-4 py-2 text-sm text-[#aaa] transition-colors duration-300 hover:border-white/30 hover:text-white"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-6 pt-4">

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#cfcaca] transition-colors hover:text-white"
                >
                  Live Demo
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#837f7f] transition-colors hover:text-white"
                >
                  {/* < size={18} /> */}
                  GitHub
                </a>

              </div>
            </div>

          </div>
        ))}
      </div>
      <Footer/>
    </section>
  );
}
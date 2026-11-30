import { ArrowUpRight, Download } from "lucide-react";

export default function Footer() {
  return (
    <footer id="Connect" className="w-full bg-[#0A0A0A] px-6 pb-8 pt-16 md:px-10">

      <div id="Resume" className="flex flex-col gap-10 border-t border-white/10 pt-8">

        {/* Top */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div>
            <h2 className="font-rethink text-3xl font-bold text-[#cfcaca]">
              Jasbir Singh
            </h2>

            <p className="mt-2 font-rethink text-[#837f7f]">
              Building digital experiences.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-4">

            {/* GitHub */}
            <a
              href="https://github.com/Jasbir657"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[#cfcaca] transition-all duration-300 hover:border-white/30 hover:bg-white/5"
            >
              {/* < size={18} /> */}
              GitHub
              <ArrowUpRight size={16} />
            </a>

            {/* Resume */}
            <a
              href={`${import.meta.env.BASE_URL}Jasbir-Singh-Resume.pdf`}
              download="Jasbir-Singh-Resume.pdf"
              className="flex items-center gap-2 rounded-full bg-[#cfcaca] px-5 py-3 text-[#0A0A0A] transition-all duration-300 hover:bg-white"
            >
              <Download size={18} />
              Download Resume
            </a>

          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-[#666] md:flex-row">

          <p>
            © {new Date().getFullYear()} Jasbir Singh. All rights reserved.
          </p>

          <p className="font-rethink">
            Designed & built with React.
          </p>

        </div>

      </div>
    </footer>
  );
}
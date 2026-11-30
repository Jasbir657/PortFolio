import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative z-50 h-16 w-full rounded-4xl border border-white/5 bg-[#2A2A2B]/90 shadow-xl backdrop-blur-3xl">

      <div className="flex h-full w-full items-center px-4 md:px-6">

        <div className="grid w-full grid-cols-2 items-center md:grid-cols-3">

          {/* Left */}
          <div className="justify-self-start">
            <p className="rounded-4xl border bg-transparent/10 px-4 py-2 font-rethink text-sm uppercase sm:px-5 sm:text-base">
              Jasbir Singh
            </p>
          </div>

          {/* Center - Desktop */}
          <div className="hidden items-center justify-center gap-6 font-rethink md:flex">
            <a href="#About">ABOUT</a>
            <a href="#Projects">PROJECTS</a>
            <a href="#Connect">CONNECT</a>
            <a href="#Resume">RESUME</a>
          </div>

          {/* Right - Empty */}
          <div className="hidden md:block"></div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="justify-self-end md:hidden"
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>

      {/* Mobile Links */}
      {isOpen && (
  <div className="absolute left-0 top-20 z-[999] flex w-full flex-col gap-5 rounded-2xl border border-white/10 bg-[#2A2A2B] p-6 font-rethink shadow-xl md:hidden pointer-events-auto">
    <a href="#About" onClick={() => setIsOpen(false)}>ABOUT</a>
    <a href="#Projects" onClick={() => setIsOpen(false)}>PROJECTS</a>
    <a href="#Connect" onClick={() => setIsOpen(false)}>CONNECT</a>
    <a href="#Resume" onClick={() => setIsOpen(false)}>RESUME</a>
  </div>
)}

    </div>
  );
};

export default Navbar;
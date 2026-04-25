import React from "react";
import { FaGraduationCap } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="w-full border-b border-slate-800 bg-slate-950 px-4 sm:px-6 md:px-10 py-5">
      <div className="flex items-center gap-3">
        <FaGraduationCap className="text-sky-400 text-2xl sm:text-3xl" />

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
          Skoolduo Registration
        </h1>
      </div>
    </div>
  );
};

export default Navbar;

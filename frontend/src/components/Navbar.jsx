import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/40 backdrop-blur-lg border-b border-white/30 shadow-sm z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4 md:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group transition-all duration-300"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg group-hover:scale-110 transition-all duration-300">
            TM
          </div>
          <span className="font-semibold text-xl text-primary-800 group-hover:text-primary-600 transition-all duration-300">
            TripManage
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          {/* Hotels Button */}
          <Link
            to="/hotels"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-400 to-emerald-600 text-white shadow-md hover:opacity-90 hover:scale-105 transition-all duration-300"
          >
            Hotels
          </Link>

          {/* Create Button */}
          <Link
            to="/hotels/create"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md hover:opacity-90 hover:scale-105 transition-all duration-300"
          >
            Create
          </Link>

          {/* Login Button */}
          <Link
            to="/auth"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-md hover:opacity-90 hover:scale-105 transition-all duration-300"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-primary-100 transition-all duration-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white/70 backdrop-blur-xl border-b border-primary-200 animate-slideDown">
          <div className="flex flex-col gap-3 p-4 text-primary-800">

            <Link
              to="/hotels"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-400 to-emerald-600 text-white shadow-md hover:opacity-90 transition-all duration-300"
            >
              Hotels
            </Link>

            <Link
              to="/hotels/create"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md hover:opacity-90 transition-all duration-300"
            >
              Create
            </Link>

            <Link
              to="/auth"
              onClick={() => setOpen(false)}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-md hover:opacity-90 transition-all duration-300"
            >
              Login
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}

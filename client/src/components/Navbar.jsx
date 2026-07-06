import { Link, NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-[#F8F7F5] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <ShieldCheck
            size={38}
            className="text-slate-800"
          />

          <h1 className="text-2xl font-bold text-slate-800">
            AI Password Analyzer
          </h1>
        </Link>

        <div className="flex gap-8 text-lg">

          <NavLink to="/" className="hover:text-blue-600">
            Home
          </NavLink>

          <NavLink to="/analyzer" className="hover:text-blue-600">
            Analyzer
          </NavLink>

          <NavLink to="/generator" className="hover:text-blue-600">
            Generator
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
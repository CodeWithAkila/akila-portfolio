import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar({ dark, setDark }) {
  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 
    bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-gray-700 
    z-50 transition-colors duration-300">

      <h1 className="text-2xl font-bold tracking-wide">Akila</h1>

      <div className="flex items-center space-x-8 text-sm font-medium">

        <Link className="hover:text-purple-500 transition" to="/">Home</Link>
        <Link className="hover:text-purple-500 transition" to="/about">About</Link>
        <Link className="hover:text-purple-500 transition" to="/skills">Skills</Link>
        <Link className="hover:text-purple-500 transition" to="/projects">Projects</Link>
        <Link className="hover:text-purple-500 transition" to="/contact">Contact</Link>

        {/* 🔥 Toggle Switch */}
        <div
          onClick={() => setDark(prev => !prev)}
          className={`w-16 h-8 flex items-center rounded-full p-1 cursor-pointer transition duration-300
          ${dark ? "bg-gray-300" : "bg-blue-600"}`}
        >
          <div
            className={`w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center text-xs
            transform transition duration-300
            ${dark ? "translate-x-8 text-yellow-500" : "translate-x-0 text-gray-600"}`}
          >
            {dark ? <FaMoon /> : <FaSun />}
          </div>
        </div>

      </div>
    </nav>
  );
}
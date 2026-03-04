import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import resumeFile from "../assets/akilam.pdf";

function Home() {
  const navigate = useNavigate();

  // 🔥 Typewriter Text
  const roles = ["Frontend Developer", "AI Enthusiast"];
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, index + 1));
        setIndex(index + 1);

        if (index === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        setText(currentRole.substring(0, index - 1));
        setIndex(index - 1);

        if (index === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [index, isDeleting, roleIndex]);

  return (
    <section className="min-h-[90vh] flex items-center justify-center text-center relative overflow-hidden">
      <div className="max-w-6xl mx-auto w-full px-6 md:px-16">

        {/* 🔥 Framer Motion Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 
          bg-clip-text text-transparent">
            Akila 
          </span>
        </motion.h1>

        {/* 🔥 Typewriter Role */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-8 text-xl text-purple-400 font-medium tracking-wide"
        >
          {text}
          <span className="animate-pulse">|</span>
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-6 text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto"
        >
          I build modern, scalable web applications and integrate AI-powered
          solutions into real-world products.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-10 flex justify-center gap-6 flex-wrap"
        >
          {/* View Projects */}
          <button
            onClick={() => navigate("/projects")}
            className="px-8 py-3 rounded-xl font-semibold text-white
            bg-gradient-to-r from-purple-600 to-indigo-600
            hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
            transition duration-300"
          >
            View Projects
          </button>

          {/* Download Resume */}
          <a
            href={resumeFile}
            download="akilam.pdf"
            className="px-8 py-3 rounded-xl font-semibold
            border border-purple-500 text-purple-400
            hover:bg-purple-500 hover:text-white
            hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]
            transition duration-300"
          >
            Download Resume
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Home;
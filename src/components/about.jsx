import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { useState } from "react";

function About() {
  const [cursorStyle, setCursorStyle] = useState(false);

  return (
    <section
      className={`min-h-screen px-6 py-20 bg-white dark:bg-black transition-all duration-300 ${
        cursorStyle ? "cursor" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto space-y-16 relative">

        {/* Custom Glow Cursor */}
        {cursorStyle && (
          <div className="fixed w-6 h-6 rounded-full bg-purple-600 blur-md pointer-events-none animate-pulse z-50"></div>
        )}

        {/* ===== SUMMARY ===== */}
        <motion.div
          onMouseEnter={() => setCursorStyle(true)}
          onMouseLeave={() => setCursorStyle(false)}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
            <Typewriter
              words={["Summary"]}
              loop={1}
              cursor={false}
              typeSpeed={70}
            />
          </h2>

          <div className="rounded-2xl p-8 border-2 border-purple-600
                          transition-all duration-300
                          hover:shadow-[0_0_25px_rgba(147,51,234,0.6)]">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              I'm Akila, a passionate MERN Stack Developer with strong
              experience in building scalable web applications.
              MCA graduate (2024) with a Diploma in AI & ML.
              I enjoy crafting smooth UI experiences and integrating
              intelligent backend systems.
            </p>
          </div>
        </motion.div>

        {/* ===== EDUCATION ===== */}
        <motion.div
          onMouseEnter={() => setCursorStyle(true)}
          onMouseLeave={() => setCursorStyle(false)}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
            <Typewriter
              words={["Education"]}
              loop={1}
              cursor={false}
              typeSpeed={70}
            />
          </h2>

          <div className="rounded-2xl p-8 border-2 border-purple-600
                          transition-all duration-300
                          hover:shadow-[0_0_25px_rgba(147,51,234,0.6)] space-y-6">

            <div>
              <h3 className="text-xl font-semibold">
                MCA – 2024
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Ayya Nadar Janaki Ammal College
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">
                Diploma in Artificial Intelligence & Machine Learning
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Part-Time Certification Program
              </p>
            </div>

          </div>
        </motion.div>

        {/* ===== EXPERIENCE ===== */}
        <motion.div
          onMouseEnter={() => setCursorStyle(true)}
          onMouseLeave={() => setCursorStyle(true)}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gray-800 dark:text-white">
            <Typewriter
              words={["Experience"]}
              loop={1}
              cursor={false}
              typeSpeed={70}
            />
          </h2>

          <div className="rounded-2xl p-8 border-2 border-purple-600
                          transition-all duration-300
                          hover:shadow-[0_0_25px_rgba(147,51,234,0.6)] space-y-6">

            <div className="flex justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-xl font-semibold">
                  Internship Trainee
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Skillmine Technologies
                </p>
              </div>

              <span className="text-gray-500 text-sm">
                6 Months
              </span>
            </div>

            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Developed responsive UI using React</li>
              <li>Integrated REST APIs</li>
              <li>Built reusable scalable components</li>
              <li>Worked in collaborative team environment</li>
            </ul>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
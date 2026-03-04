import { motion } from "framer-motion";

function Skills() {
  const frontend = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];
  const backend = ["Node.js", "MongoDB"];
  const languages = ["Python", "C"];

  const renderSkills = (title, skills) => (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative group rounded-2xl p-[2px]
      bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600
      bg-[length:200%_200%]
      animate-borderMove"
    >
      <div className="rounded-2xl p-8
        bg-white dark:bg-black
        transition-all duration-300
        group-hover:shadow-[0_0_25px_rgba(147,51,234,0.6)]">

        <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
          {title}
        </h3>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 border border-purple-600
              rounded-xl text-sm text-gray-800 dark:text-gray-200
              transition-all duration-300
              hover:bg-purple-600 hover:text-white
              hover:shadow-[0_0_15px_rgba(147,51,234,0.6)]"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );

  return (
    <section className="min-h-screen py-20 bg-white dark:bg-black transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white"
        >
          My Skills
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {renderSkills("Frontend", frontend)}
          {renderSkills("Backend", backend)}
          {renderSkills("Languages", languages)}
        </div>

      </div>
    </section>
  );
}

export default Skills;
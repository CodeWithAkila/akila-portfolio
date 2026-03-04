import { motion } from "framer-motion";

function ProjectCard({ title, description, tech, github, live }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative group rounded-2xl p-[2px]
      bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600
      bg-[length:200%_200%]
      animate-borderMove"
    >
      <div className="rounded-2xl p-6
        bg-white dark:bg-black
        transition-all duration-300
        group-hover:shadow-[0_0_25px_rgba(147,51,234,0.6)]">

        <h3 className="text-2xl font-semibold mb-3 text-gray-800 dark:text-white">
          {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {description}
        </p>

        <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-6">
          {tech}
        </p>

        <div className="flex gap-3 flex-wrap">

          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 border border-purple-600
              rounded-lg text-purple-600
              hover:bg-purple-600 hover:text-white
              transition-all duration-300"
            >
              GitHub
            </a>
          )}

          {live && (
            <a
              href={live}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 border border-purple-600
              rounded-lg text-purple-600
              hover:bg-purple-600 hover:text-white
              transition-all duration-300"
            >
              Live Demo
            </a>
          )}

        </div>

      </div>
    </motion.div>
  );
}

export default ProjectCard;
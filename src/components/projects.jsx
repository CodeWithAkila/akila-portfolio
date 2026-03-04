import { motion } from "framer-motion";
import ProjectCard from "./projectsCard";

function Projects() {
  const projectList = [
    {
      title: "MERN E-Commerce App",
      description:
        "Full-stack e-commerce application with authentication and payment integration.",
      tech: "React, Node.js, MongoDB",
      github: "https://github.com/yourusername/ecommerce",
      live: "#",
    },
    {
      title: "AI Chat Application",
      description:
        "Chat app integrated with AI responses using API interaction.",
      tech: "React, Python, API",
      github: "https://github.com/yourusername/aichat",
      live: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "Responsive portfolio built using React and Tailwind CSS.",
      tech: "React, Tailwind CSS",
      github: "https://github.com/yourusername/portfolio",
      live: "#",
    },
  ];

  return (
    <section className="min-h-screen py-20 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16 text-gray-800 dark:text-white"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projectList.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
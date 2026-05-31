import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { projectsHighlights } from "@/mocks/home";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-12 md:py-20 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
            Recent Projects
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-gray-700 mt-4 max-w-xl mx-auto">
            A selection of mission-critical AV deployments across Singapore and the region.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {projectsHighlights.map((project, index) => (
            <Link key={project.id} to={`/projects/${project.slug}`}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group p-6 md:p-8 rounded-xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-accent/30 hover:shadow-md transition-all duration-300 cursor-pointer h-full"
              >
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                  className="text-accent text-sm font-semibold tracking-wide uppercase mb-3"
                >
                  {project.location}
                </motion.div>
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {project.description}
                </p>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2 text-sm text-accent font-medium mt-auto"
                >
                  <span>View project details</span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
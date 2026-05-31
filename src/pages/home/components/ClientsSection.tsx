import { motion } from "motion/react";
import { clientLogos } from "@/mocks/home";

export default function ClientsSection() {
  return (
    <section className="py-10 md:py-14 bg-gray-50">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 md:mb-10"
        >
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            Trusted By Leading Organizations
          </h2>
          <p className="text-sm text-gray-500">
            Partners and clients across government, finance, healthcare, and enterprise
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {clientLogos.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.03, transition: { duration: 0.2 } }}
              className="flex flex-col items-center justify-center p-5 md:p-6 rounded-xl bg-white border border-gray-100 hover:border-accent/30 hover:shadow-md transition-shadow duration-300 cursor-default"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.4 } }}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl mb-3"
              >
                {client.initial}
              </motion.div>
              <span className="text-xs md:text-sm font-medium text-gray-700 text-center">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
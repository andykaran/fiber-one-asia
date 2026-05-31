import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { testimonials } from "@/mocks/home";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
            What Our Clients Say
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-gray-500 mt-4 max-w-xl mx-auto">
            Trusted by leading organizations across Singapore and Southeast Asia.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative p-8 md:p-12 rounded-2xl border border-gray-100 bg-gray-50/50"
          >
            <div className="text-accent text-4xl md:text-5xl mb-6">
              <i className="ri-double-quotes-l"></i>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-base md:text-xl text-gray-700 leading-relaxed mb-8">
                  {testimonials[activeIndex].text}
                </p>
                <div className="flex items-center gap-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-base"
                  >
                    {testimonials[activeIndex].name.charAt(0)}
                  </motion.div>
                  <div>
                    <div className="font-bold text-gray-900 text-base">
                      {testimonials[activeIndex].name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonials[activeIndex].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveIndex(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`h-3 rounded-full transition-all cursor-pointer ${
                  index === activeIndex
                    ? "bg-accent w-8"
                    : "bg-gray-300 hover:bg-gray-400 w-3"
                }`}
                aria-label={`View testimonial ${index + 1}`}
              ></motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
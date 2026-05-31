import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { motion } from "motion/react";
import { jobListings, benefits } from "@/mocks/careers";

export default function Careers() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-20 bg-primary relative overflow-hidden" style={{ minHeight: "320px" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
        <div className="relative w-full px-4 md:px-8 lg:px-12 py-16 md:py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Join Our Team</h1>
            <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base">Help us build the future of audio-visual technology across Southeast Asia.</p>
            <div className="w-16 h-1 bg-accent mx-auto mt-6 rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {/* Job Listings */}
            <div className="lg:col-span-2">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl font-bold text-gray-900 mb-8"
              >
                Open Positions
              </motion.h2>
              <div className="space-y-5">
                {jobListings.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                    className="p-5 md:p-6 rounded-xl border border-gray-100 bg-gray-50/50 hover:border-accent/30 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-base md:text-lg font-bold text-gray-900">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{job.department}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent-dark font-medium">{job.type}</span>
                          <span className="text-xs text-gray-500 flex items-center gap-1"><i className="ri-map-pin-line" />{job.location}</span>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-accent whitespace-nowrap">{job.salary}</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{job.description}</p>
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Requirements</p>
                      <ul className="space-y-1">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                            <i className="ri-checkbox-circle-line text-accent flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="px-5 py-2 bg-accent text-white text-sm font-semibold rounded-md hover:bg-accent-light transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply Now
                      </motion.button>
                      <span className="text-xs text-gray-400">Quick apply — no cover letter required</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Benefits Sidebar */}
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl font-bold text-gray-900 mb-8"
              >
                Why Work Here
              </motion.h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    whileHover={{ x: 3 }}
                    className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-accent/20 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <i className="ri-heart-3-line text-accent text-sm" />
                      </div>
                      <h3 className="text-sm font-bold text-gray-800">{benefit.title}</h3>
                    </div>
                    <p className="text-sm text-gray-500 ml-11">{benefit.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
import Navbar from "@/components/feature/Navbar";
import Footer from "@/components/feature/Footer";
import { motion } from "motion/react";
import { teamMembers, companyTimeline, certifications, offices } from "@/mocks/about";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-20 bg-primary relative overflow-hidden"
        style={{ minHeight: "380px" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent" />
        <div className="relative w-full px-4 md:px-8 lg:px-12 py-16 md:py-24 flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">About Fiber One Asia</h1>
            <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base">
              Pioneering AI-powered AV integration across Singapore and Southeast Asia since 2008.
            </p>
            <div className="w-16 h-1 bg-accent mx-auto mt-6 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-12 md:py-20">
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Story</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4">
                Fiber One Asia was founded in 2008 with a clear mission: to transform how organizations communicate through cutting-edge audio-visual technology. Today, we have evolved into a leading AI implements AV solutions provider — bridging proprietary hardware engineering with intelligent software.
              </p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-4">
                Our in-house AI research division, established in 2012, powers our proprietary Chope AI engine — which drives predictive maintenance, intelligent room booking, adaptive content optimization, and environmental automation across every solution we deliver. We don't just install AV systems. We architect intelligent ecosystems that learn, adapt, and improve over time.
              </p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                From custom LED video walls with embedded computer vision, to conference rooms that auto-frame speakers using AI cameras, to command centres with predictive alerting — every solution we ship combines world-class hardware design with proprietary software intelligence. Our "Vision for Tomorrow" motto drives us to push the boundaries of what intelligent AV can achieve.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 text-center">
                <div className="text-3xl font-bold text-accent mb-1">15+</div>
                <div className="text-xs text-gray-500">Years Experience</div>
              </div>
              <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 text-center">
                <div className="text-3xl font-bold text-accent mb-1">500+</div>
                <div className="text-xs text-gray-500">Projects Delivered</div>
              </div>
              <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 text-center">
                <div className="text-3xl font-bold text-accent mb-1">5</div>
                <div className="text-xs text-gray-500">Countries</div>
              </div>
              <div className="p-6 rounded-xl bg-gray-50 border border-gray-100 text-center">
                <div className="text-3xl font-bold text-accent mb-1">80+</div>
                <div className="text-xs text-gray-500">Team Members</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Journey</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>
          <div className="space-y-0">
            {companyTimeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="hidden md:flex items-start gap-6">
                  <div className="w-24 flex-shrink-0 text-right pt-1">
                    <span className="text-lg font-bold text-accent">{item.year}</span>
                  </div>
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-accent mt-2.5" />
                    {index < companyTimeline.length - 1 && <div className="w-px flex-1 bg-accent/30 min-h-[60px]" />}
                  </div>
                  <div className="flex-1 pb-8">
                    <h3 className="text-base font-bold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                <div className="md:hidden relative pb-8">
                  <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-accent" />
                  <div className="absolute left-1.5 top-4 w-px bg-accent/30 bottom-0" />
                  <span className="text-sm font-bold text-accent block mb-1 ml-5">{item.year}</span>
                  <h3 className="text-sm font-bold text-gray-800 mb-1 ml-5">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed ml-5">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-20">
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Leadership Team</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
            <p className="text-sm text-gray-500 mt-4 max-w-xl mx-auto">
              Experienced leaders in AI, engineering, and innovation driving every project.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="p-6 rounded-xl bg-gray-50 border border-gray-100 hover:border-accent/30 hover:shadow-md transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                  {member.initial}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-xs font-semibold text-accent mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Certifications & Accreditations</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                className="p-5 rounded-xl bg-white border border-gray-100 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <i className="ri-shield-check-line text-accent text-lg" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-800">{cert.name}</h3>
                    <p className="text-xs text-gray-500">{cert.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-12 md:py-20">
        <div className="w-full px-4 md:px-8 lg:px-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Our Offices</h2>
            <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
            <p className="text-sm text-gray-500 mt-4 max-w-xl mx-auto">
              Regional presence across Southeast Asia and the United States.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
            {offices.map((office, index) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="p-5 md:p-6 rounded-xl bg-gray-50 border border-gray-100 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-1">
                  <i className="ri-map-pin-line text-accent text-lg" />
                  <h3 className="text-base font-bold text-gray-800">{office.city}</h3>
                </div>
                <p className="text-xs font-semibold text-accent mb-2">{office.name}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">{office.address}</p>
                <div className="space-y-1 mb-3">
                  {office.phones.map((phone, i) => (
                    <p key={i} className="text-sm text-gray-700 font-medium">
                      <i className="ri-phone-line text-accent mr-1.5 text-sm"></i>{phone}
                    </p>
                  ))}
                </div>
                <div className="space-y-1">
                  {office.emails.map((email, i) => (
                    <a key={i} href={`mailto:${email}`} className="block text-sm text-gray-700 hover:text-accent transition-colors">
                      <i className="ri-mail-line text-accent mr-1.5 text-sm"></i>{email}
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
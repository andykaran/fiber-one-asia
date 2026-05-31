import { useInView } from "@/hooks/useInView";
import { coreCompetencies } from "@/mocks/home";

export default function CoreCompetenciesSection() {
  const { ref, isInView } = useInView();

  return (
    <section ref={ref} className="py-12 md:py-20 bg-white">
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-3">
            Core Competencies
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="text-sm md:text-base text-gray-500 mt-4 max-w-xl mx-auto">
            End-to-end capabilities that deliver exceptional AV experiences across every touchpoint.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {coreCompetencies.map((item, index) => (
            <div
              key={item.title}
              className={`flex flex-col items-center text-center p-5 md:p-6 rounded-xl border border-gray-100 bg-white hover:border-accent/30 hover:shadow-md transition-all duration-500 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-primary mb-4 flex-shrink-0">
                <i className={`${item.icon} text-accent text-xl md:text-2xl`}></i>
              </div>
              <h3 className="text-sm md:text-base font-semibold text-gray-800">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import { motion } from "motion/react";
import { FileText, Clock, MessageSquare, Rocket, ArrowRight, ChevronDown } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: FileText,
    title: "Submit Your Idea",
    description: "Fill out our simple form with details about your innovation",
    iconColor: "bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700",
    arrowColor: "text-blue-500 dark:text-blue-400",
  },
  {
    number: 2,
    icon: Clock,
    title: "Initial Review",
    description: "Our team evaluates your submission within 7 business days",
    iconColor: "bg-gradient-to-br from-purple-500 to-fuchsia-600 dark:from-purple-600 dark:to-fuchsia-700",
    arrowColor: "text-purple-500 dark:text-purple-400",
  },
  {
    number: 3,
    icon: MessageSquare,
    title: "Deep Dive",
    description: "For promising ideas, we schedule a detailed discussion",
    iconColor: "bg-gradient-to-br from-teal-500 to-cyan-600 dark:from-teal-600 dark:to-cyan-700",
    arrowColor: "text-teal-500 dark:text-teal-400",
  },
  {
    number: 4,
    icon: Rocket,
    title: "Implementation",
    description: "Selected ideas move to development with our support",
    iconColor: "bg-gradient-to-br from-emerald-500 to-green-600 dark:from-emerald-600 dark:to-green-700",
    arrowColor: "text-emerald-500 dark:text-emerald-400",
  },
];

export function InnovationProcess() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
            Our Innovation Process
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto transition-colors duration-300">
            From idea submission to implementation - here's how it works
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 via-teal-500 to-emerald-500 dark:from-blue-400 dark:via-purple-400 dark:via-teal-400 dark:to-emerald-400 -translate-y-1/2 opacity-30" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center">
                {/* Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="w-full relative z-10"
                >
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl ${step.iconColor} flex items-center justify-center shadow-lg transition-colors duration-300 flex-shrink-0`}>
                        <step.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-lg font-normal text-blue-900 dark:text-white transition-colors duration-300">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

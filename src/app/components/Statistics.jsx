import { motion } from "motion/react";
import { Lightbulb, Check, Award, Rocket } from "lucide-react";

const stats = [
  { icon: Lightbulb, value: "100", label: "Ideas Submitted", color: "bg-gradient-to-br from-amber-500 to-orange-600 dark:from-amber-600 dark:to-orange-700" },
  { icon: Check, value: "10", label: "Ideas Implemented", color: "bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700" },
  { icon: Award, value: "25", label: "Innovators Recognized", color: "bg-gradient-to-br from-purple-500 to-fuchsia-600 dark:from-purple-600 dark:to-fuchsia-700" },
  { icon: Rocket, value: "10", label: "Startups Launched", color: "bg-gradient-to-br from-cyan-500 to-blue-600 dark:from-cyan-600 dark:to-blue-700" },
];

export function Statistics() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="flex justify-center mb-3">
                <div className={`w-16 h-16 rounded-xl ${stat.color} flex items-center justify-center shadow-lg shadow-black/30 transition-colors duration-300`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              >
                <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-gray-200 dark:text-gray-300 transition-colors duration-300">{stat.label}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

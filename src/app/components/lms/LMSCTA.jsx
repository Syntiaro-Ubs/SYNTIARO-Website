import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function LMSCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 bg-gradient-to-br from-slate-900 via-teal-900 to-cyan-900 dark:from-slate-950 dark:via-teal-950 dark:to-cyan-950 relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-white mb-3 font-['Poppins']">
          With SYNTIARO, Innovate Beyond Limits
        </h2>
        <p className="text-base text-gray-200 mb-6 max-w-2xl mx-auto">
          Ready to revolutionize your learning experience? Let's build the future of education together.
        </p>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 bg-white text-teal-600 font-bold rounded-xl shadow-2xl hover:shadow-white/20 transition-all duration-300 flex items-center gap-2 mx-auto group"
        >
          Get In Touch
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.section>
  );
}


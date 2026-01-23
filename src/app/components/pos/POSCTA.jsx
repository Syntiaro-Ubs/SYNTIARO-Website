import { motion } from "motion/react";

export function POSCTA() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-12 bg-white dark:bg-gray-950"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl md:text-4xl font-light text-gray-900 dark:text-white mb-4 font-['Poppins'] pb-3 border-b border-gray-300 dark:border-gray-700 inline-block">
          Ready to Transform Your Business?
        </h3>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join thousands of businesses already using Syntiaro POS to streamline operations and boost sales
        </p>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-3 bg-white dark:bg-gray-800 text-teal-600 dark:text-teal-400 font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-teal-500 hover:bg-teal-50 dark:hover:bg-gray-700"
        >
          Get Started Today
        </motion.button>
      </div>
    </motion.section>
  );
}


import { motion } from "motion/react";
import { CircleCheck } from "lucide-react";

export function POSBenefits() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const benefits = [
    "Streamline your checkout process",
    "Reduce billing errors by 95%",
    "Track inventory in real-time",
    "Generate detailed sales reports",
    "Manage multiple locations effortlessly",
    "Accept all payment methods",
    "Customer loyalty programs",
    "Cloud-based accessibility",
  ];

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="py-12 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 relative overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-10">
        <img
          src="https://images.unsplash.com/photo-1556740758-90de374c12ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzdG9yZSUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzM1MzA2MjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Retail background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-6 font-['Poppins'] font-medium">
              Transform Your Business with Syntiaro
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
              Experience the power of a complete point-of-sale solution that grows with your business. From small retailers to multi-store enterprises, Syntiaro POS delivers the tools you need to succeed.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                    <CircleCheck className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-normal group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                    {benefit}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3MlMjBzeXN0ZW0lMjByZXRhaWx8ZW58MXx8fHwxNzM1MzA2MjY4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="POS System"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 via-transparent to-transparent"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}


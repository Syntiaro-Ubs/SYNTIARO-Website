
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function LMSHero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative pt-24 pb-12 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1568585219057-9206080e6c74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjY3Mzg2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="LMS Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-600/90 via-black/40 to-slate-950/90 dark:from-black/40 dark:via-gray-950/90 dark:to-black/65"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main purple orb with complex animation */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-purple-500/20 dark:bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1.1, 1],
            opacity: [0.3, 0.5, 0.4, 0.3],
            x: [0, -30, 20, 0],
            y: [0, 40, -20, 0],
            rotate: [0, 90, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Main teal orb with complex animation */}
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-teal-500/20 dark:bg-teal-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1.15, 1],
            opacity: [0.2, 0.4, 0.35, 0.2],
            x: [0, 40, -30, 0],
            y: [0, -30, 20, 0],
            rotate: [0, -90, -180, -360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Additional floating particle 1 - cyan */}
        <motion.div
          className="absolute top-40 left-1/4 w-64 h-64 bg-cyan-400/15 dark:bg-cyan-400/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1.2, 1],
            opacity: [0.2, 0.4, 0.3, 0.2],
            x: [0, 60, -40, 0],
            y: [0, -50, 30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Additional floating particle 2 - pink */}
        <motion.div
          className="absolute bottom-32 right-1/3 w-72 h-72 bg-pink-500/15 dark:bg-pink-500/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.25, 1.1, 1],
            opacity: [0.15, 0.35, 0.25, 0.15],
            x: [0, -50, 40, 0],
            y: [0, 50, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Small floating particle 3 - blue */}
        <motion.div
          className="absolute top-1/2 right-1/4 w-48 h-48 bg-blue-400/20 dark:bg-blue-400/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.5, 1.2, 1],
            opacity: [0.25, 0.45, 0.35, 0.25],
            x: [0, -40, 50, 0],
            y: [0, 60, -40, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Ambient glow particle - amber */}
        <motion.div
          className="absolute top-1/3 left-1/2 w-56 h-56 bg-amber-400/10 dark:bg-amber-400/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.6, 1.3, 1],
            opacity: [0.1, 0.3, 0.2, 0.1],
            x: [0, 70, -60, 0],
            y: [0, -40, 50, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-4"
          >
            <h1 className="text-3xl md:text-5xl text-white mb-3 font-['Poppins']" style={{ fontWeight: 100, letterSpacing: '0.02em' }}>
              LMS – Learning Management System
            </h1>
            <p className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-300 font-['Poppins']" style={{ fontWeight: 100, letterSpacing: '0.02em' }}>
              Smart Learning. Scalable Growth. Measurable Outcomes.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto mb-6"
          >
            A powerful cloud-based LMS helping institutions and enterprises deliver modern, data-driven digital learning experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-xl shadow-2xl hover:shadow-teal-500/50 transition-all duration-300 flex items-center gap-2 group"
            >
              Get In Touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}

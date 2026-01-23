import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import heroBackgroundImg from "../../assets/85f003084870f37851384e4c9c60052c5872fe69.png";
import { Button } from "./ui/button";

export function Hero() {
  const scrollToForm = () => {
    const formElement = document.getElementById("innovation-form");
    formElement?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black h-[450px] flex items-center">
      {/* Animated background image overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroBackgroundImg})`,
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/70 via-black/60 to-slate-950/75 dark:from-black/80 dark:via-gray-950/70 dark:to-black/85" />
      </div>

      {/* Animated background elements */}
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="text-white">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-3 text-3xl sm:text-4xl md:text-5xl leading-tight font-['Poppins']"
              style={{ fontWeight: 100, letterSpacing: '0.02em' }}
            >
              Transform Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-purple-400">
                Innovative Ideas
              </span>{" "}
              Into Reality
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-lg text-gray-200 dark:text-gray-300 mb-6 leading-relaxed"
            >
              Join our innovation ecosystem where ideas meet opportunity,
              expertise, and funding
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button
                onClick={scrollToForm}
                size="lg"
                className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 dark:from-teal-600 dark:to-cyan-600 dark:hover:from-teal-700 dark:hover:to-cyan-700 text-white px-6 py-5 shadow-xl shadow-teal-500/30 group border-0"
              >
                Submit Your Idea Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[350px] hidden lg:block"
          >
            {/* Main container with glassmorphism */}
            <div className="relative h-full rounded-2xl overflow-hidden">
            </div>

            {/* Decorative elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 bg-purple-500/30 dark:bg-purple-500/20 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-500/30 dark:bg-teal-500/20 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
